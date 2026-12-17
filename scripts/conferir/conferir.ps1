# Homio Stones — conferência da página (o roteiro do ENTREGA.md, seção 5)
#
# Roda o roteiro de teste sozinho, no Chrome sem janela e em tempo real, e diz
# item por item o que passou, com o que mediu. Um servidor local
# (http://localhost:5599) faz o papel do Live Server, e a página também é
# aberta direto do arquivo. O Opera usa o mesmo motor do Chrome (Chromium):
# o que passa aqui vale para ele. O que fica para o olho no Opera é a
# sensação do movimento.
#
# Confere: carregar e recarregar; a entrada do topo
# (texto, foto de pedra, pilha de chapas) e o mouse inclinando a pilha;
# cabeçalho da Homio virando barra e o anel de leitura; o catálogo único (os fios
# encostando nas caixas, e o desenho sem crescer além do das outras frentes); os
# diferenciais (o "+40" contando do zero e os oito cartões); o problema e a solução (a
# fala palavra por palavra e uma resposta para cada dor); os resultados (o carrossel
# andando, parando com o mouse em cima, e a seta); dúvidas abrindo e fechando; botões
# de agendar e de voltar ao topo; a rolagem até uma seção e a roda interrompendo; que
# o único menu preso na tela é o da Homio; e a ordem das seções. E ainda: janela
# mudando de tamanho (leitura no lugar e colunas), o celular (menu, topo, catálogo,
# diferenciais, problema e solução, resultados e dúvidas), link direto para uma seção,
# "reduzir movimento" e abrir direto do disco.
#
# Uso (PowerShell 7, de qualquer pasta):
#   pwsh scripts/conferir/conferir.ps1
# Sem o PowerShell 7, o mesmo roteiro roda em Node: node scripts/conferir/conferir.cjs
#
# O relatório sai no terminal e em .tmp/conferir/relatorio.txt; as fotos dos
# momentos principais, em .tmp/conferir/. Sai com código 1 se algo falhar.
# O que roda dentro da página está em roteiro.js, nesta pasta: é o roteiro da
# landing de 17/12/2026 (topo, plataforma, diferenciais, depoimento, fecho,
# resultados, dúvidas e agendar).

param([int]$PortaSite = 5599, [int]$PortaChrome = 9334)
$ErrorActionPreference = 'Stop'

$ferramenta = $PSScriptRoot
$raiz = Split-Path (Split-Path $ferramenta)
$saida = Join-Path $raiz '.tmp\conferir'
New-Item -ItemType Directory -Force $saida | Out-Null
$site = "http://localhost:$PortaSite/index.html"
$disco = 'file:///' + ((Join-Path $raiz 'index.html') -replace '\\', '/')
$roteiro = Get-Content (Join-Path $ferramenta 'roteiro.js') -Raw -Encoding utf8

# ── Uma aba do Chrome, controlada pelo protocolo de depuração ──
class Aba {
  [System.Net.WebSockets.ClientWebSocket]$ws
  [int]$id = 0
  [string]$nome

  Aba([string]$endereco, [string]$nome) {
    $this.nome = $nome
    $this.ws = [System.Net.WebSockets.ClientWebSocket]::new()
    $this.ws.ConnectAsync([Uri]$endereco, [Threading.CancellationToken]::None).Wait()
  }

  # Manda um comando e espera a resposta dele (os avisos do meio são ignorados)
  [object] Enviar([string]$metodo, [hashtable]$params) {
    $this.id++
    $msg = @{ id = $this.id; method = $metodo; params = $params } | ConvertTo-Json -Depth 10 -Compress
    $bytes = [Text.Encoding]::UTF8.GetBytes($msg)
    $this.ws.SendAsync([ArraySegment[byte]]::new($bytes), [System.Net.WebSockets.WebSocketMessageType]::Text, $true, [Threading.CancellationToken]::None).Wait()
    while ($true) {
      $buf = [byte[]]::new(65536)
      $ms = [IO.MemoryStream]::new()
      do {
        $r = $this.ws.ReceiveAsync([ArraySegment[byte]]::new($buf), [Threading.CancellationToken]::None).Result
        $ms.Write($buf, 0, $r.Count)
      } while (-not $r.EndOfMessage)
      $obj = [Text.Encoding]::UTF8.GetString($ms.ToArray()) | ConvertFrom-Json
      if ($obj.id -eq $this.id) { return $obj }
    }
    return $null
  }

  # Roda JavaScript na página e devolve o valor (espera as funções que demoram)
  [object] Js([string]$expressao) {
    $r = $this.Enviar('Runtime.evaluate', @{ expression = $expressao; awaitPromise = $true; returnByValue = $true })
    if ($r.result.exceptionDetails) { throw "Erro ao rodar '$expressao' ($($this.nome)): $($r.result.exceptionDetails.exception.description)" }
    return $r.result.result.value
  }

  [void] Preparar([string]$roteiro) {
    $this.Enviar('Page.enable', @{}) | Out-Null
    $this.Enviar('Page.addScriptToEvaluateOnNewDocument', @{ source = $roteiro }) | Out-Null
  }

  [void] Abrir([string]$url) {
    $this.Enviar('Runtime.evaluate', @{ expression = 'window.__saindo = true' }) | Out-Null
    $this.Enviar('Page.navigate', @{ url = $url }) | Out-Null
    $this.EsperarPagina()
  }

  [void] Recarregar() {
    $this.Enviar('Runtime.evaluate', @{ expression = 'window.__saindo = true' }) | Out-Null
    $this.Enviar('Page.reload', @{}) | Out-Null
    $this.EsperarPagina()
  }

  # A página nova carregou quando o roteiro existe e a marca da página velha sumiu
  [void] EsperarPagina() {
    for ($t = 0; $t -lt 100; $t++) {
      Start-Sleep -Milliseconds 150
      $v = $this.Enviar('Runtime.evaluate', @{ expression = '!!(window.__conferir && !window.__saindo && document.readyState === "complete")'; returnByValue = $true })
      if ($v.result.result.value -eq $true) { return }
    }
    throw "A página não carregou ($($this.nome))"
  }

  [void] Tamanho([int]$largura, [int]$altura, [bool]$celular) {
    $this.Enviar('Emulation.setDeviceMetricsOverride', @{ width = $largura; height = $altura; deviceScaleFactor = 1; mobile = $celular }) | Out-Null
    $this.Enviar('Emulation.setTouchEmulationEnabled', @{ enabled = $celular }) | Out-Null
  }

  [void] Reduzir([bool]$sim) {
    $valor = if ($sim) { 'reduce' } else { '' }
    $this.Enviar('Emulation.setEmulatedMedia', @{ features = @(@{ name = 'prefers-reduced-motion'; value = $valor }) }) | Out-Null
  }

  [void] Foto([string]$arquivo) {
    $f = $this.Enviar('Page.captureScreenshot', @{ format = 'png' })
    [IO.File]::WriteAllBytes($arquivo, [Convert]::FromBase64String($f.result.data))
  }
}

# ── Relatório ──
$resultados = [System.Collections.Generic.List[object]]::new()
function Add-Resultado([string]$item, [string]$onde, $r) {
  $ok = [bool]$r.ok
  $resultados.Add([pscustomobject]@{ ok = $ok; item = $item; onde = $onde; detalhe = [string]$r.detalhe })
  $marca = if ($ok) { 'ok    ' } else { 'FALHOU' }
  Write-Host ('{0}  {1,-30} {2,-26} {3}' -f $marca, $item, $onde, $r.detalhe)
}

# ── Servidor local, no papel do Live Server ──
$ouvinte = [System.Net.HttpListener]::new()
$ouvinte.Prefixes.Add("http://localhost:$PortaSite/")
$ouvinte.Start()
$servidor = Start-ThreadJob -ArgumentList $ouvinte, $raiz -ScriptBlock {
  param($ouvinte, $raiz)
  $tipos = @{
    '.html' = 'text/html; charset=utf-8'; '.css' = 'text/css; charset=utf-8'; '.js' = 'text/javascript; charset=utf-8'
    '.png' = 'image/png'; '.webp' = 'image/webp'; '.ttf' = 'font/ttf'; '.svg' = 'image/svg+xml'; '.json' = 'application/json'
  }
  $base = [IO.Path]::GetFullPath($raiz).TrimEnd('\') + '\'
  while ($ouvinte.IsListening) {
    try { $ctx = $ouvinte.GetContext() } catch { break }
    try {
      $caminho = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath.TrimStart('/'))
      if (-not $caminho) { $caminho = 'index.html' }
      $arquivo = [IO.Path]::GetFullPath((Join-Path $base $caminho))
      if ($arquivo.StartsWith($base) -and [IO.File]::Exists($arquivo)) {
        $bytes = [IO.File]::ReadAllBytes($arquivo)
        $tipo = $tipos[[IO.Path]::GetExtension($arquivo).ToLower()]
        $ctx.Response.ContentType = if ($tipo) { $tipo } else { 'application/octet-stream' }
        $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
      } else {
        $ctx.Response.StatusCode = 404
      }
    } catch { } finally { try { $ctx.Response.Close() } catch { } }
  }
}

# ── Chrome sem janela ──
$chrome = @(
  "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
  "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
) | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $chrome) { throw 'Chrome ou Edge não encontrado' }
$perfil = Join-Path $saida 'perfil'
$proc = Start-Process -FilePath $chrome -PassThru -ArgumentList @(
  '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run',
  "--remote-debugging-port=$PortaChrome", "--user-data-dir=`"$perfil`"", '--window-size=1440,900', 'about:blank')

try {
  $alvo = $null
  for ($i = 0; $i -lt 60 -and -not $alvo; $i++) {
    try { $alvo = (Invoke-RestMethod "http://127.0.0.1:$PortaChrome/json") | ForEach-Object { $_ } | Where-Object { $_.type -eq 'page' } | Select-Object -First 1 }
    catch { Start-Sleep -Milliseconds 250 }
  }
  if (-not $alvo) { throw 'O Chrome não abriu a porta de depuração' }
  $a = [Aba]::new($alvo.webSocketDebuggerUrl, 'aba principal')
  $a.Preparar($roteiro)
  $a.Tamanho(1440, 900, $false)
  $a.Reduzir($false)

  # Começo limpo: sem tema guardado nem fundo de visita anterior
  $a.Abrir($site)
  $a.Js('localStorage.clear(); sessionStorage.clear(); true') | Out-Null

  # ── No computador (a página é sempre clara desde 15/12/2026) ──
  foreach ($tema in , 'claro') {
    $onde = "$tema, 1440 px"
    $a.Abrir($site)
    # A ordem importa: o "+40" conta uma vez só por carga, então os Diferenciais
    # vêm antes de quem rola a página inteira (botões, rolagem e menu)
    Add-Resultado 'Abrir pelo servidor' $onde ($a.Js('__conferir.carregou()'))
    Add-Resultado 'Entrada do topo' $onde ($a.Js('__conferir.topo()'))
    $a.Foto((Join-Path $saida "topo-$tema.png"))
    Add-Resultado 'Mouse inclina a pilha' $onde ($a.Js('__conferir.pilha()'))
    Add-Resultado 'Cabeçalho e anel' $onde ($a.Js('__conferir.cabecalho()'))
    $a.Foto((Join-Path $saida "cabecalho-$tema.png"))
    Add-Resultado 'Catálogo único' $onde ($a.Js('__conferir.catalogoUnico()'))
    $a.Foto((Join-Path $saida "catalogo-$tema.png"))
    Add-Resultado 'Diferenciais' $onde ($a.Js('__conferir.diferenciais()'))
    $a.Foto((Join-Path $saida "diferenciais-$tema.png"))
    Add-Resultado 'Problema e solução' $onde ($a.Js('__conferir.depoimento()'))
    $a.Foto((Join-Path $saida "depoimento-$tema.png"))
    Add-Resultado 'Resultados' $onde ($a.Js('__conferir.resultados()'))
    $a.Foto((Join-Path $saida "resultados-$tema.png"))
    Add-Resultado 'Dúvidas abrem e fecham' $onde ($a.Js('__conferir.duvidas()'))
    $a.Foto((Join-Path $saida "duvidas-$tema.png"))
    Add-Resultado 'Botões de agendar e topo' $onde ($a.Js('__conferir.agendar()'))
    $a.Foto((Join-Path $saida "agendar-$tema.png"))
    Add-Resultado 'Rolagem até a seção e roda' $onde ($a.Js('__conferir.rolagem()'))
    Add-Resultado 'Só o menu da Homio' $onde ($a.Js('__conferir.menuSo()'))
    Add-Resultado 'Sem erro de JavaScript' $onde ($a.Js('__conferir.semErros()'))
  }
  $a.Js('localStorage.clear(); true') | Out-Null

  # ── Recarregar no meio da página ──
  $a.Abrir($site)
  $a.Js('__conferir.irPara(1500)') | Out-Null
  $a.Recarregar()
  Add-Resultado 'Recarregar no meio' 'claro, 1440 px' ($a.Js('__conferir.recarregou()'))

  # ── Janela mudando de tamanho, como quem arrasta a borda ──
  function Test-Redimensionar([string]$onde) {
    $a.Tamanho(1440, 900, $false)
    $a.Abrir($site)
    $a.Js('__conferir.prepararLeitura()') | Out-Null
    $marca = $a.Js('__conferir.marcarLeitura()')
    $descendo = @(for ($l = 1440; $l -ge 400; $l -= 40) { $l })
    $subindo = @(for ($l = 440; $l -le 1440; $l += 40) { $l })
    $maior = 0
    $layouts = @{}
    foreach ($l in $descendo + $subindo) {
      $a.Tamanho($l, 900, $false)
      Start-Sleep -Milliseconds 70
      $d = [double]($a.Js('__conferir.desvio()').desvio)
      if ($d -gt $maior) { $maior = $d }
      if ($l -in 1000, 920, 840, 480 -and -not $layouts.ContainsKey($l)) { Start-Sleep -Milliseconds 900; $layouts[$l] = $a.Js('__conferir.layout()') }
    }
    Start-Sleep -Milliseconds 1200
    $final = [double]($a.Js('__conferir.desvio()').desvio)
    # As quebras da página: 960 px (a pilha sai, o carrossel dos resultados com duas
    # fichas por tela), 860 px (a solução embaixo do problema e as dúvidas numa coluna,
    # no modelo de duas colunas) e 520 px (uma ficha por tela)
    $larguras = 1000, 920, 840, 480
    $resultadosPorFileira = ($larguras | ForEach-Object { $layouts[$_].resultados }) -join '/'
    $duvidas = ($larguras | ForEach-Object { $layouts[$_].duvidas }) -join '/'
    $pilha = ($larguras | ForEach-Object { $layouts[$_].pilha }) -join '/'
    $ouvimos = ($larguras | ForEach-Object { $layouts[$_].ouvimos }) -join '/'
    $duvidasEsperado = if ($layouts[1000].duvidasCentro) { '1/1/1/1' } else { '2/2/1/1' }
    $okLayout = $resultadosPorFileira -eq '3/2/2/1' -and $duvidas -eq $duvidasEsperado -and $pilha -eq 'True/False/False/False' -and $ouvimos -eq '2/2/1/1'
    $ok = $marca.ok -and $maior -le 6 -and $final -le 3 -and $okLayout
    Add-Resultado 'Janela mudando de tamanho' $onde @{ ok = $ok; detalhe = "$($marca.detalhe); arrastando de 1440 a 400 px e de volta, a leitura saiu no máximo $maior px do lugar e terminou a $final px; em 1000, 920, 840 e 480 px: fichas dos resultados por tela $resultadosPorFileira, colunas das dúvidas $duvidas, pilha de chapas $pilha, colunas do problema e da solução $ouvimos" }
  }
  Test-Redimensionar 'claro, 1440 → 400 → 1440'

  $a.Enviar('Page.bringToFront', @{}) | Out-Null

  # ── Celular ──
  $a.Tamanho(390, 844, $true)
  $a.Abrir($site)
  Add-Resultado 'Entrada do topo' 'claro, 390 px' ($a.Js('__conferir.topo()'))
  $a.Foto((Join-Path $saida 'celular-topo.png'))
  Add-Resultado 'Catálogo único' 'claro, 390 px' ($a.Js('__conferir.catalogoUnico()'))
  $a.Foto((Join-Path $saida 'celular-catalogo.png'))
  Add-Resultado 'Diferenciais' 'claro, 390 px' ($a.Js('__conferir.diferenciais()'))
  $a.Foto((Join-Path $saida 'celular-diferenciais.png'))
  Add-Resultado 'Problema e solução' 'claro, 390 px' ($a.Js('__conferir.depoimento()'))
  $a.Foto((Join-Path $saida 'celular-depoimento.png'))
  Add-Resultado 'Resultados' 'claro, 390 px' ($a.Js('__conferir.resultados()'))
  Add-Resultado 'Dúvidas abrem e fecham' 'claro, 390 px' ($a.Js('__conferir.duvidas()'))
  Add-Resultado 'Menu no celular' 'claro, 390 px' ($a.Js('__conferir.menuCelular()'))
  $a.Foto((Join-Path $saida 'celular-agendar.png'))
  Add-Resultado 'Sem erro de JavaScript' 'claro, 390 px' ($a.Js('__conferir.semErros()'))
  $a.Tamanho(1440, 900, $false)

  # ── Link direto para uma seção ──
  # (o "?direto" faz o navegador abrir a página de novo; só o # mudaria de lugar na mesma página)
  $a.Abrir("http://localhost:$PortaSite/index.html?direto#diferenciais")
  Add-Resultado 'Link direto para uma seção' '#diferenciais' ($a.Js("__conferir.linkDireto('diferenciais')"))

  # ── Reduzir movimento ──
  $a.Reduzir($true)
  $a.Abrir($site)
  Add-Resultado 'Reduzir movimento' 'claro, 1440 px' ($a.Js('__conferir.reduzido()'))
  Test-Redimensionar 'reduzir movimento'
  $a.Reduzir($false)

  # ── Direto do disco, sem servidor ──
  $a.Abrir($disco)
  Add-Resultado 'Abrir direto do arquivo' 'file://' ($a.Js('__conferir.arquivo()'))
} finally {
  if ($a) { $a.ws.Dispose() }
  Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue
  Get-CimInstance Win32_Process -Filter "Name='$(Split-Path $chrome -Leaf)'" |
    Where-Object { $_.CommandLine -like "*$perfil*" } |
    ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
  $ouvinte.Stop()
  $servidor | Remove-Job -Force -ErrorAction SilentlyContinue
}

# ── Resumo ──
$falhas = @($resultados | Where-Object { -not $_.ok })
$linhas = $resultados | ForEach-Object { '{0}  {1} ({2}): {3}' -f $(if ($_.ok) { 'ok    ' } else { 'FALHOU' }), $_.item, $_.onde, $_.detalhe }
$cabeca = "Conferência da Homio Stones, $(Get-Date -Format 'dd/MM/yyyy HH:mm'), Chrome $((Get-Item $chrome).VersionInfo.ProductVersion)"
Set-Content (Join-Path $saida 'relatorio.txt') (@($cabeca, '') + $linhas) -Encoding utf8
Write-Host ''
Write-Host "$($resultados.Count - $falhas.Count) de $($resultados.Count) itens passaram. Relatório e fotos em $saida"
if ($falhas.Count) { exit 1 }

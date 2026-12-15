# Homio Stones — conferência da página (o roteiro do ENTREGA.md, seção 5)
#
# Roda o roteiro de teste sozinho, no Chrome sem janela e em tempo real, e diz
# item por item o que passou, com o que mediu. Um servidor local
# (http://localhost:5599) faz o papel do Live Server, e a página também é
# aberta direto do arquivo. O Opera usa o mesmo motor do Chrome (Chromium):
# o que passa aqui vale para ele. O que fica para o olho no Opera é a
# sensação do movimento.
#
# Confere, nos temas claro e escuro: carregar e recarregar; a entrada do topo
# (texto, foto de pedra, pilha de chapas) e o mouse inclinando a pilha;
# cabeçalho embaçado sem linha, anel de leitura e aba acesa; números do case
# contando do zero e a tela do catálogo; os resultados (o carrossel andando); dúvidas abrindo
# e fechando; botões de agendar e de voltar ao topo; clique nas abas e a roda
# interrompendo; a cor do cabeçalho sobre cada bloco. E ainda: janela mudando
# de tamanho (leitura no lugar, colunas, menu), troca de tema com memória e
# outra aba, o celular (menu, topo, resultados, case e dúvidas), link direto
# para uma seção, "reduzir movimento" e abrir direto do disco.
#
# Uso (PowerShell 7, de qualquer pasta):
#   pwsh scripts/conferir/conferir.ps1
#
# O relatório sai no terminal e em .tmp/conferir/relatorio.txt; as fotos dos
# momentos principais, em .tmp/conferir/. Sai com código 1 se algo falhar.
# O que roda dentro da página está em roteiro.js, nesta pasta: é o roteiro da
# landing de 14/12/2026 (topo, resultados, case, dúvidas e agendar).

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

  # ── Nos dois temas, no computador ──
  foreach ($tema in 'claro', 'escuro') {
    $onde = "$tema, 1440 px"
    if ($tema -eq 'escuro') { $a.Js("localStorage.setItem('homio-stones:tema', 'escuro'); true") | Out-Null }
    $a.Abrir($site)
    # A ordem importa: os números do case contam uma vez só por carga, então o
    # case vem antes de quem rola a página inteira (botões, abas e cor do cabeçalho)
    Add-Resultado 'Abrir pelo servidor' $onde ($a.Js('__conferir.carregou()'))
    Add-Resultado 'Entrada do topo' $onde ($a.Js('__conferir.topo()'))
    $a.Foto((Join-Path $saida "topo-$tema.png"))
    Add-Resultado 'Mouse inclina a pilha' $onde ($a.Js('__conferir.pilha()'))
    Add-Resultado 'Cabeçalho, anel e aba' $onde ($a.Js('__conferir.cabecalho()'))
    $a.Foto((Join-Path $saida "cabecalho-$tema.png"))
    Add-Resultado 'Números do case e tela' $onde ($a.Js('__conferir.caso()'))
    $a.Foto((Join-Path $saida "case-$tema.png"))
    Add-Resultado 'Resultados' $onde ($a.Js('__conferir.resultados()'))
    $a.Foto((Join-Path $saida "resultados-$tema.png"))
    Add-Resultado 'Dúvidas abrem e fecham' $onde ($a.Js('__conferir.duvidas()'))
    $a.Foto((Join-Path $saida "duvidas-$tema.png"))
    Add-Resultado 'Botões de agendar e topo' $onde ($a.Js('__conferir.agendar()'))
    Add-Resultado 'Clique nas abas e roda' $onde ($a.Js('__conferir.abas()'))
    Add-Resultado 'Cor do cabeçalho' $onde ($a.Js('__conferir.zonas()'))
    $a.Foto((Join-Path $saida "agendar-$tema.png"))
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
      if ($l -in 1000, 920, 840, 480 -and -not $layouts.ContainsKey($l)) { $layouts[$l] = $a.Js('__conferir.layout()') }
    }
    Start-Sleep -Milliseconds 1200
    $final = [double]($a.Js('__conferir.desvio()').desvio)
    # As quebras da página: 960 px (menu em botão, pilha fora, o carrossel dos
    # resultados com duas fichas por tela), 860 px (dúvidas numa coluna) e 520 px
    # (uma ficha por tela)
    $larguras = 1000, 920, 840, 480
    $resultadosPorFileira = ($larguras | ForEach-Object { $layouts[$_].resultados }) -join '/'
    $duvidas = ($larguras | ForEach-Object { $layouts[$_].duvidas }) -join '/'
    $menu = ($larguras | ForEach-Object { $layouts[$_].menuBotao }) -join '/'
    $pilha = ($larguras | ForEach-Object { $layouts[$_].pilha }) -join '/'
    $okLayout = $resultadosPorFileira -eq '3/2/2/1' -and $duvidas -eq '2/2/1/1' -and $menu -eq 'False/True/True/True' -and $pilha -eq 'True/False/False/False'
    $ok = $marca.ok -and $maior -le 6 -and $final -le 3 -and $okLayout
    Add-Resultado 'Janela mudando de tamanho' $onde @{ ok = $ok; detalhe = "$($marca.detalhe); arrastando de 1440 a 400 px e de volta, a leitura saiu no máximo $maior px do lugar e terminou a $final px; em 1000, 920, 840 e 480 px: fichas dos resultados por tela $resultadosPorFileira, colunas das dúvidas $duvidas, menu em botão $menu, pilha de chapas $pilha" }
  }
  Test-Redimensionar 'claro, 1440 → 400 → 1440'

  # ── Tema: troca em círculo, memória e outra aba ──
  $a.Tamanho(1440, 900, $false)
  $a.Abrir($site)
  $t1 = $a.Js('__conferir.alternarTema()')
  $a.Foto((Join-Path $saida 'tema-trocado.png'))
  Add-Resultado 'Trocar o tema' 'claro → escuro' @{ ok = ($t1.depois -eq 'escuro' -and $t1.circulo -and $t1.marcado -eq 'true'); detalhe = "de $($t1.antes) para $($t1.depois); abriu em círculo: $(if ($t1.circulo) { 'sim' } else { 'NÃO' }); escolha guardada: $($t1.guardado)" }
  $a.Recarregar()
  $t2 = $a.Js('__conferir.tema()')
  Add-Resultado 'Tema guardado ao recarregar' 'escuro' @{ ok = ($t2.tema -eq 'escuro' -and $t2.guardado -eq 'escuro'); detalhe = "depois de recarregar: $($t2.tema) (guardado: $($t2.guardado))" }
  $nova = Invoke-RestMethod -Method Put "http://127.0.0.1:$PortaChrome/json/new?about:blank"
  $b = [Aba]::new($nova.webSocketDebuggerUrl, 'segunda aba')
  $b.Preparar($roteiro)
  $b.Tamanho(1440, 900, $false)
  $b.Abrir($site)
  $tb1 = $b.Js('__conferir.tema()')
  $t3 = $a.Js('__conferir.alternarTema()')
  Start-Sleep -Milliseconds 900
  $tb2 = $b.Js('__conferir.tema()')
  Add-Resultado 'Voltar ao tema do sistema' 'escuro → claro' @{ ok = ($t3.depois -eq 'claro' -and -not $t3.guardado); detalhe = "de $($t3.antes) para $($t3.depois); escolha guardada: $(if ($t3.guardado) { $t3.guardado } else { 'nenhuma (segue o navegador)' })" }
  Add-Resultado 'Outra aba troca junto' 'duas abas' @{ ok = ($tb1.tema -eq 'escuro' -and $tb2.tema -eq 'claro'); detalhe = "a outra aba abriu no $($tb1.tema) e, depois da troca na primeira, ficou $($tb2.tema)" }
  $b.ws.Dispose()
  Invoke-RestMethod "http://127.0.0.1:$PortaChrome/json/close/$($nova.id)" | Out-Null
  $a.Enviar('Page.bringToFront', @{}) | Out-Null

  # ── Celular ──
  $a.Tamanho(390, 844, $true)
  $a.Abrir($site)
  Add-Resultado 'Entrada do topo' 'claro, 390 px' ($a.Js('__conferir.topo()'))
  $a.Foto((Join-Path $saida 'celular-topo.png'))
  Add-Resultado 'Números do case e tela' 'claro, 390 px' ($a.Js('__conferir.caso()'))
  $a.Foto((Join-Path $saida 'celular-case.png'))
  Add-Resultado 'Resultados' 'claro, 390 px' ($a.Js('__conferir.resultados()'))
  Add-Resultado 'Dúvidas abrem e fecham' 'claro, 390 px' ($a.Js('__conferir.duvidas()'))
  # No celular o cartão de agendar é mais alto que a tela: a barra passa por cima dele
  Add-Resultado 'Cor do cabeçalho' 'claro, 390 px' ($a.Js('__conferir.zonas()'))
  $a.Foto((Join-Path $saida 'celular-agendar.png'))
  Add-Resultado 'Menu do celular' 'claro, 390 px' ($a.Js('__conferir.menuCelular()'))
  Add-Resultado 'Sem erro de JavaScript' 'claro, 390 px' ($a.Js('__conferir.semErros()'))
  $a.Tamanho(1440, 900, $false)

  # ── Link direto para uma seção ──
  # (o "?direto" faz o navegador abrir a página de novo; só o # mudaria de lugar na mesma página)
  $a.Abrir("http://localhost:$PortaSite/index.html?direto#case")
  Add-Resultado 'Link direto para uma seção' '#case' ($a.Js("__conferir.linkDireto('case')"))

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

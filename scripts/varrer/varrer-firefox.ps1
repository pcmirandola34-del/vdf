# Homio Stones — a varredura de defeitos, no Firefox
#
# O mesmo que o varrer.ps1, em outro motor de navegador. Chrome, Opera e Edge
# são parentes (Chromium); o Firefox não é. O que passa lá e quebra aqui é
# defeito que os outros navegadores escondem. Abre a página em várias larguras
# e nos dois temas, roda a mesma varredura.js desta pasta e lista o que achou:
# transbordo, texto cortado, elemento que não apareceu, contraste, alvo de
# toque, foco do teclado (com Tab de verdade), erros e estrutura.
#
# Diferenças para o varrer.ps1:
#   - a página vem de um servidor local (http://localhost:5598), no papel do
#     Live Server;
#   - o Firefox é controlado pelo WebDriver BiDi, não pelo protocolo do Chrome;
#   - não imita tela de toque: o celular aqui é só a largura;
#   - não confere a marca de foco do teclado, só a ordem do Tab. Sem janela, o
#     Firefox nunca se considera "em foco" (document.hasFocus() é sempre falso,
#     mesmo com focusmanager.testmode e ativando a aba), então :focus-visible
#     não vale para ninguém. A marca é CSS, conferida no Chrome pelo varrer.ps1.
#
# Uso (PowerShell 7, de qualquer pasta; precisa do Firefox instalado):
#   pwsh scripts/varrer/varrer-firefox.ps1                    todas as larguras, dois temas
#   pwsh scripts/varrer/varrer-firefox.ps1 -Larguras 390,1440 -Temas claro
#   pwsh scripts/varrer/varrer-firefox.ps1 -Altura 375        tela baixa (celular deitado)
#   pwsh scripts/varrer/varrer-firefox.ps1 -Fotos             guarda uma foto de cada seção
#   pwsh scripts/varrer/varrer-firefox.ps1 -Js "comandos"     roda os comandos antes de varrer
#   pwsh scripts/varrer/varrer-firefox.ps1 -Perguntar "expressão"
#                                       não varre: só mostra o valor da expressão
#                                       em cada largura e tema (para investigar)
#   pwsh scripts/varrer/varrer-firefox.ps1 -Teclas "Tab,Tab,Enter" -Perguntar "document.activeElement.className"
#                                       aperta as teclas (depois do -Js) e pergunta.
#                                       Teclas: Tab, ShiftTab, Enter, Esc, Espaco
#   pwsh scripts/varrer/varrer-firefox.ps1 -Firefox "C:\caminho\firefox.exe"
#                                       usa este Firefox. Sem isso, procura o da
#                                       instalação comum (Arquivos de Programas)
#                                       e, por último, o da Loja do Windows
#
# O relatório sai no terminal e em .tmp/varrer-firefox/relatorio.txt; as fotos,
# na mesma pasta. Sai com código 1 se achar algo.

param(
  [string]$Larguras = '320,390,520,600,860,900,1024,1440,1920',
  [string]$Temas = 'claro',
  [int]$Altura = 0,
  [switch]$Fotos,
  [string]$Js,
  [string]$Teclas,
  [string]$Perguntar,
  [string]$Firefox,
  [int]$PortaSite = 5598,
  [int]$PortaFirefox = 9336
)
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [Text.Encoding]::UTF8
# Listas separadas por vírgula (com "pwsh -File", uma lista de verdade chega como um texto só)
$listaDeLarguras = @($Larguras -split '[,\s]+' | Where-Object { $_ } | ForEach-Object { [int]$_ })
$listaDeTemas = @($Temas -split '[,\s]+' | Where-Object { $_ })

$ferramenta = $PSScriptRoot
$raiz = Split-Path (Split-Path $ferramenta)
$saida = Join-Path $raiz '.tmp\varrer-firefox'
New-Item -ItemType Directory -Force $saida | Out-Null
$site = "http://localhost:$PortaSite/index.html"
$varredura = Get-Content (Join-Path $ferramenta 'varredura.js') -Raw -Encoding utf8

# O Firefox pedido em -Firefox ou, sem ele, o primeiro que existir
# (atenção: $Firefox e $firefox são a mesma variável para o PowerShell)
if ($Firefox) {
  if (-not (Test-Path -LiteralPath $Firefox)) { throw "Firefox não encontrado em $Firefox" }
} else {
  $Firefox = @(
    "$env:ProgramFiles\Mozilla Firefox\firefox.exe",
    "${env:ProgramFiles(x86)}\Mozilla Firefox\firefox.exe",
    "$env:LOCALAPPDATA\Microsoft\WindowsApps\firefox.exe"
  ) | Where-Object { Test-Path -LiteralPath $_ } | Select-Object -First 1
  if (-not $Firefox) { throw 'Firefox não encontrado. Se ele está em outro lugar, passe -Firefox "C:\caminho\firefox.exe"' }
}

# ── Servidor local (o mesmo do scripts/conferir/conferir.ps1) ──
$ouvinte = [System.Net.HttpListener]::new()
$ouvinte.Prefixes.Add("http://localhost:$PortaSite/")
$ouvinte.Start()
$servidor = Start-ThreadJob -ArgumentList $ouvinte, $raiz -ScriptBlock {
  param($ouvinte, $raiz)
  $tipos = @{
    '.html' = 'text/html; charset=utf-8'; '.css' = 'text/css; charset=utf-8'; '.js' = 'text/javascript; charset=utf-8'
    '.png' = 'image/png'; '.ttf' = 'font/ttf'; '.svg' = 'image/svg+xml'; '.json' = 'application/json'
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

# ── Firefox sem janela, num perfil só desta ferramenta ──
$perfil = Join-Path $saida 'perfil'
New-Item -ItemType Directory -Force $perfil | Out-Null
# Sem tela de boas-vindas, sem procurar atualização e com as animações ligadas
Set-Content (Join-Path $perfil 'user.js') -Encoding utf8 @'
user_pref("browser.shell.checkDefaultBrowser", false);
user_pref("browser.aboutwelcome.enabled", false);
user_pref("browser.startup.homepage_override.mstone", "ignore");
user_pref("datareporting.policy.dataSubmissionEnabled", false);
user_pref("datareporting.healthreport.uploadEnabled", false);
user_pref("toolkit.telemetry.reportingpolicy.firstRun", false);
user_pref("app.update.auto", false);
user_pref("app.update.disabledForTesting", true);
user_pref("extensions.update.enabled", false);
user_pref("ui.prefersReducedMotion", 0);
user_pref("layout.css.prefers-color-scheme.content-override", 1);
'@
$proc = Start-Process -FilePath $firefox -PassThru -ArgumentList @(
  '--headless', '--no-remote', '--profile', "`"$perfil`"", "--remote-debugging-port=$PortaFirefox",
  '--width=1440', '--height=900', 'about:blank')

$linhas = [System.Collections.Generic.List[string]]::new()
$total = 0
try {
  $ws = $null
  for ($i = 0; $i -lt 120 -and -not $ws; $i++) {
    try {
      $tentativa = [System.Net.WebSockets.ClientWebSocket]::new()
      $tentativa.ConnectAsync([Uri]"ws://127.0.0.1:$PortaFirefox/session", [Threading.CancellationToken]::None).Wait()
      $ws = $tentativa
    } catch { Start-Sleep -Milliseconds 250 }
  }
  if (-not $ws) { throw 'O Firefox não abriu a porta de controle' }

  # Manda um comando e espera a resposta dele (os avisos do meio são ignorados)
  $script:id = 0
  function Enviar([string]$metodo, $params) {
    $script:id++
    $msg = @{ id = $script:id; method = $metodo; params = $params } | ConvertTo-Json -Depth 12 -Compress
    $bytes = [Text.Encoding]::UTF8.GetBytes($msg)
    $ws.SendAsync([ArraySegment[byte]]::new($bytes), [System.Net.WebSockets.WebSocketMessageType]::Text, $true, [Threading.CancellationToken]::None).Wait()
    while ($true) {
      $buf = [byte[]]::new(65536); $ms = [IO.MemoryStream]::new()
      do {
        $r = $ws.ReceiveAsync([ArraySegment[byte]]::new($buf), [Threading.CancellationToken]::None).Result
        $ms.Write($buf, 0, $r.Count)
      } while (-not $r.EndOfMessage)
      $obj = [Text.Encoding]::UTF8.GetString($ms.ToArray()) | ConvertFrom-Json -Depth 32
      if ($obj.id -eq $script:id) {
        if ($obj.type -eq 'error') { throw "O Firefox recusou '$metodo': $($obj.error) $($obj.message)" }
        return $obj.result
      }
    }
  }

  Enviar 'session.new' @{ capabilities = @{} } | Out-Null
  $contexto = (Enviar 'browsingContext.getTree' @{}).contexts[0].context

  # O valor de uma expressão. Volta como texto JSON, para não depender do
  # formato de valores do protocolo.
  function Js([string]$expressao) {
    $r = Enviar 'script.evaluate' @{
      expression = "(async () => JSON.stringify(await ($expressao)))()"
      target = @{ context = $contexto }; awaitPromise = $true; resultOwnership = 'none'
    }
    if ($r.type -eq 'exception') { throw "Erro ao rodar '$expressao': $($r.exceptionDetails.text)" }
    if ($r.result.type -ne 'string') { return $null }
    return $r.result.value | ConvertFrom-Json -Depth 32
  }
  # Comandos, sem valor de volta
  function Rodar([string]$comandos) {
    $r = Enviar 'script.evaluate' @{
      expression = "(async () => { $comandos })()"
      target = @{ context = $contexto }; awaitPromise = $true; resultOwnership = 'none'
    }
    if ($r.type -eq 'exception') { throw "Erro ao rodar '$comandos': $($r.exceptionDetails.text)" }
  }
  function Abrir([string]$url) {
    Enviar 'browsingContext.navigate' @{ context = $contexto; url = $url; wait = 'complete' } | Out-Null
    # A aba passa a ser a "em uso": sem isto, nada ganha foco
    Enviar 'browsingContext.activate' @{ context = $contexto } | Out-Null
    for ($t = 0; $t -lt 80; $t++) {
      if ((Js "!!(window.__varrer && document.readyState === 'complete')") -eq $true) { return }
      Start-Sleep -Milliseconds 150
    }
    throw "A página não carregou: $url"
  }
  function Foto([string]$arquivo) {
    $f = Enviar 'browsingContext.captureScreenshot' @{ context = $contexto; origin = 'viewport' }
    [IO.File]::WriteAllBytes($arquivo, [Convert]::FromBase64String($f.data))
  }

  # A varredura entra em cada página antes dos scripts dela
  Enviar 'script.addPreloadScript' @{ functionDeclaration = "() => { $varredura }" } | Out-Null
  $tab = [string][char]0xE004

  # Aperta uma tecla de verdade (os códigos são os do WebDriver)
  $codigos = @{ Tab = $tab; Enter = [string][char]0xE007; Esc = [string][char]0xE00C; Espaco = ' ' }
  $shift = [string][char]0xE008
  function Apertar([string]$tecla) {
    $comShift = $tecla -eq 'ShiftTab'
    $valor = if ($comShift) { $tab } else { $codigos[$tecla] }
    if (-not $valor) { throw "Tecla desconhecida: $tecla (use Tab, ShiftTab, Enter, Esc ou Espaco)" }
    $passos = @(@{ type = 'keyDown'; value = $valor }, @{ type = 'keyUp'; value = $valor })
    if ($comShift) { $passos = @(@{ type = 'keyDown'; value = $shift }) + $passos + @(@{ type = 'keyUp'; value = $shift }) }
    Enviar 'input.performActions' @{ context = $contexto; actions = @(@{ type = 'key'; id = 'teclado'; actions = $passos }) } | Out-Null
    Start-Sleep -Milliseconds 60
  }

  foreach ($tema in $listaDeTemas) {
    foreach ($l in $listaDeLarguras) {
      $celular = $l -le 520
      # ($alto, e não $altura: para o PowerShell, $altura e o parâmetro $Altura são a mesma variável)
      $alto = if ($Altura) { $Altura } elseif ($celular) { 844 } else { 900 }
      Enviar 'browsingContext.setViewport' @{ context = $contexto; viewport = @{ width = $l; height = $alto } } | Out-Null
      Abrir "$site`?v=$tema$l"
      # O tema guardado vale a partir da próxima carga
      $querido = if ($tema -eq 'escuro') { 'escuro' } else { 'claro' }
      if ((Js "localStorage.getItem('homio-stones:tema')") -ne $querido) {
        Rodar "localStorage.setItem('homio-stones:tema', '$querido')"
        Abrir "$site`?v=$tema$l&t=1"
      }
      $onde = "$tema, $l px"
      if ($Js -or $Teclas -or $Perguntar) {
        Rodar 'const t0 = performance.now(); while (!(window.homioPronto && document.documentElement.classList.contains("pronto")) && performance.now() - t0 < 8000) await new Promise((ok) => setTimeout(ok, 50));'
      }
      if ($Js) {
        Rodar $Js
        Start-Sleep -Milliseconds 1200
      }
      if ($Teclas) {
        foreach ($tecla in @($Teclas -split '[,\s]+' | Where-Object { $_ })) { Apertar $tecla }
        Start-Sleep -Milliseconds 400
      }
      if ($Perguntar) {
        $valor = Js $Perguntar
        $linha = '{0,-16} {1}' -f $onde, ($valor | ConvertTo-Json -Depth 8 -Compress)
        $linhas.Add($linha); Write-Host $linha
        continue
      }
      $achados = @(Js "__varrer($($celular.ToString().ToLower()))")
      # Foco do teclado: Tab de verdade, elemento por elemento, até dar a volta
      $vistos = @{}
      for ($t = 0; $t -lt 40; $t++) {
        Apertar 'Tab'
        $f = Js '__varrerFoco()'
        if (-not $f.nome -or $vistos.ContainsKey($f.nome)) { break }
        $vistos[$f.nome] = $true
        # (a marca de foco não dá para conferir aqui: ver o comentário do topo)
        if (-not $f.naTela) { $achados += [pscustomobject]@{ tipo = 'foco'; onde = $f.nome; detalhe = 'recebe o foco fora da tela' } }
      }
      Rodar 'if (document.activeElement) document.activeElement.blur(); scrollTo(0, 0);'
      if ($achados.Count) {
        foreach ($a in $achados) {
          $linha = '{0,-11} {1,-16} {2}: {3}' -f $a.tipo, $onde, $a.onde, $a.detalhe
          $linhas.Add($linha); Write-Host $linha
        }
        $total += $achados.Count
      } else {
        Write-Host ('{0,-11} {1,-16} nada (Tab passou por {2} elementos)' -f 'limpo', $onde, $vistos.Count)
      }
      if ($Fotos) {
        # A página já foi rolada inteira: tudo apareceu. Uma foto por seção.
        Start-Sleep -Milliseconds 500
        Foto (Join-Path $saida "$tema-$l-0-topo.png")
        $n = 1
        foreach ($secao in 'plataforma', 'diferenciais', 'depoimento', 'estrutura', 'resultados', 'duvidas', 'agendar') {
          Rodar "const el = document.getElementById('$secao'); scrollTo(0, el.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--cabecalho')) + 1);"
          Start-Sleep -Milliseconds 1500
          Foto (Join-Path $saida "$tema-$l-$n-$secao.png")
          $n++
        }
        Rodar 'scrollTo(0, 0);'
      }
    }
  }
} finally {
  if ($ws) { $ws.Dispose() }
  Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue
  Get-CimInstance Win32_Process -Filter "Name='firefox.exe'" |
    Where-Object { $_.CommandLine -like "*$perfil*" } |
    ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
  $ouvinte.Stop()
  $servidor | Remove-Job -Force -ErrorAction SilentlyContinue
}

$cabeca = "Varredura da Homio Stones no Firefox $((Get-Item $firefox).VersionInfo.ProductVersion), $(Get-Date -Format 'dd/MM/yyyy HH:mm')"
Set-Content (Join-Path $saida 'relatorio.txt') (@($cabeca, '') + $linhas) -Encoding utf8
Write-Host ''
if ($Perguntar) { Write-Host "Respostas em $saida"; exit 0 }
Write-Host "$total achado(s) no Firefox. Relatório em $saida"
if ($total) { exit 1 }

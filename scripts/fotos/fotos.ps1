# Homio Stones — fotos da página com o Chrome sem janela
#
# Abre uma cópia de teste do index.html no Chrome sem janela, em tempo real,
# rola até onde pedir e tira a foto. Serve para conferir layout, tema escuro,
# celular, menu aberto e "reduzir movimento" sem abrir o navegador na mão.
#
# Por que não `chrome --screenshot`: com --virtual-time-budget o Chrome tira a
# foto antes de as animações rodarem (a entrada da página e as molas dependem
# de quadros de verdade). Aqui ele é controlado pelo protocolo de depuração, o
# mesmo que o Puppeteer usa, sem precisar de Node.
#
# Uso (PowerShell 7, de qualquer pasta):
#   pwsh scripts/fotos/fotos.ps1 "nome|largura|altura|consulta|espera[|reduzir[|js]]" ...
#
#   nome      a foto sai em .tmp/fotos/nome.png
#   consulta  y=N rola até N px; alvo=SELETOR&na=P deixa o topo do elemento a
#             P px do alto da tela (escreva # como %23); escuro força o tema
#             escuro; medir põe as posições das seções no título.
#             @arquivo.html fotografa inteiro outro HTML de .tmp/fotos/
#   espera    segundos depois de rolar, antes da foto
#   reduzir   1 liga "reduzir movimento"
#   js        expressão que roda antes da foto (ex.: abrir o menu)
#
# Exemplos:
#   pwsh scripts/fotos/fotos.ps1 "hero|1440|900|y=0|2.5"
#   pwsh scripts/fotos/fotos.ps1 "resultados|390|844|alvo=.resultados&na=330|2.5"
#   pwsh scripts/fotos/fotos.ps1 "case-escuro|1440|900|escuro&alvo=%23case-stonera&na=-30|3"
#   pwsh scripts/fotos/fotos.ps1 "menu|390|844|y=1500|1.5|0|document.querySelector('.menu-toggle').click()"
#
# A cópia de teste (.tmp/fotos/teste.html) é o index.html com um <base> que
# aponta para o projeto e os dois scripts desta pasta: cabeca.js (tema) e
# fim.js (rolagem e medidas). O projeto não muda. Para cada foto o terminal
# mostra o título da página (um erro de JavaScript aparece ali), a rolagem e
# as classes do <html>.

param([Parameter(ValueFromRemainingArguments = $true)][string[]]$Fotos)
$ErrorActionPreference = 'Stop'

$ferramenta = $PSScriptRoot
$raiz = Split-Path (Split-Path $ferramenta)
$saida = Join-Path $raiz '.tmp\fotos'
New-Item -ItemType Directory -Force $saida | Out-Null
function Get-Url([string]$caminho) { 'file:///' + ($caminho -replace '\\', '/') }

# Cópia de teste, refeita a cada vez a partir do index.html de agora
$html = Get-Content (Join-Path $raiz 'index.html') -Raw -Encoding utf8
$html = $html.Replace('<head>', "<head>`n  <base href=""$(Get-Url $raiz)/"">`n  <script src=""$(Get-Url (Join-Path $ferramenta 'cabeca.js'))""></script>")
$html = $html.Replace('</body>', "<script src=""$(Get-Url (Join-Path $ferramenta 'fim.js'))""></script>`n</body>")
Set-Content (Join-Path $saida 'teste.html') $html -Encoding utf8NoBOM -NoNewline
$pagina = Get-Url (Join-Path $saida 'teste.html')

$chrome = @(
  "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
  "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
) | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $chrome) { throw 'Chrome ou Edge não encontrado' }

$porta = 9333
$perfil = Join-Path $saida 'perfil'
$proc = Start-Process -FilePath $chrome -PassThru -ArgumentList @(
  '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run',
  "--remote-debugging-port=$porta", "--user-data-dir=`"$perfil`"", '--window-size=1440,900', 'about:blank')
try {
  $alvo = $null
  for ($i = 0; $i -lt 60 -and -not $alvo; $i++) {
    try { $alvo = (Invoke-RestMethod "http://127.0.0.1:$porta/json") | ForEach-Object { $_ } | Where-Object { $_.type -eq 'page' } | Select-Object -First 1 }
    catch { Start-Sleep -Milliseconds 250 }
  }
  if (-not $alvo) { throw 'O Chrome não abriu a porta de depuração' }
  $ws = [System.Net.WebSockets.ClientWebSocket]::new()
  $ws.ConnectAsync([Uri]$alvo.webSocketDebuggerUrl, [Threading.CancellationToken]::None).Wait()

  # Manda um comando e espera a resposta dele (os avisos do meio são ignorados)
  $script:id = 0
  function Enviar([string]$metodo, $params) {
    $script:id++
    $msg = @{ id = $script:id; method = $metodo; params = $params } | ConvertTo-Json -Depth 8 -Compress
    $bytes = [Text.Encoding]::UTF8.GetBytes($msg)
    $ws.SendAsync([ArraySegment[byte]]::new($bytes), [System.Net.WebSockets.WebSocketMessageType]::Text, $true, [Threading.CancellationToken]::None).Wait()
    while ($true) {
      $buf = [byte[]]::new(65536); $ms = [IO.MemoryStream]::new()
      do {
        $r = $ws.ReceiveAsync([ArraySegment[byte]]::new($buf), [Threading.CancellationToken]::None).Result
        $ms.Write($buf, 0, $r.Count)
      } while (-not $r.EndOfMessage)
      $obj = [Text.Encoding]::UTF8.GetString($ms.ToArray()) | ConvertFrom-Json
      if ($obj.id -eq $script:id) { return $obj }
    }
  }

  foreach ($f in $Fotos) {
    $nome, $l, $a, $q, $espera, $reduzir, $js = $f.Split('|')
    $l = [int]$l; $a = [int]$a
    if (-not $espera) { $espera = 2.5 }
    Enviar 'Emulation.setDeviceMetricsOverride' @{ width = $l; height = $a; deviceScaleFactor = 1; mobile = ($l -lt 600) } | Out-Null
    $valor = if ($reduzir -eq '1') { 'reduce' } else { 'no-preference' }
    Enviar 'Emulation.setEmulatedMedia' @{ features = @(@{ name = 'prefers-reduced-motion'; value = $valor }) } | Out-Null

    # "@arquivo.html": outro HTML de .tmp/fotos/, fotografado inteiro, sem esperar rolagem
    $outra = $q.StartsWith('@')
    $url = if ($outra) { Get-Url (Join-Path $saida $q.Substring(1)) } else { "$pagina`?$q&r=$([guid]::NewGuid().ToString('N').Substring(0, 6))" }
    Enviar 'Runtime.evaluate' @{ expression = 'window.__rolou = false' } | Out-Null
    Enviar 'Page.navigate' @{ url = $url } | Out-Null

    # Espera carregar e terminar de rolar (o fim.js marca __rolou); depois, mais "espera" s
    for ($t = 0; $t -lt 60 -and -not $outra; $t++) {
      Start-Sleep -Milliseconds 250
      $pronto = Enviar 'Runtime.evaluate' @{ expression = '!!window.__rolou'; returnByValue = $true }
      if ($pronto.result.result.value -eq $true) { break }
    }
    Start-Sleep -Milliseconds ([int]([double]$espera * 1000))
    if ($js) {
      Enviar 'Runtime.evaluate' @{ expression = $js } | Out-Null
      Start-Sleep -Milliseconds 1200
    }

    if ($outra) {
      $alto = (Enviar 'Runtime.evaluate' @{ expression = 'document.documentElement.scrollHeight'; returnByValue = $true }).result.result.value
      $foto = Enviar 'Page.captureScreenshot' @{ format = 'png'; captureBeyondViewport = $true; clip = @{ x = 0; y = 0; width = $l; height = [int]$alto; scale = 1 } }
    } else {
      $foto = Enviar 'Page.captureScreenshot' @{ format = 'png' }
    }
    $arquivo = Join-Path $saida "$nome.png"
    [IO.File]::WriteAllBytes($arquivo, [Convert]::FromBase64String($foto.result.data))
    $info = Enviar 'Runtime.evaluate' @{ expression = 'document.title.slice(0, 160) + " | y=" + Math.round(scrollY) + " | " + document.documentElement.className'; returnByValue = $true }
    Write-Output "$arquivo : $($info.result.result.value)"
  }
} finally {
  if ($ws) { $ws.Dispose() }
  Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue
  # O Chrome abre processos filhos; fecha os que usam este perfil
  Get-CimInstance Win32_Process -Filter "Name='$(Split-Path $chrome -Leaf)'" |
    Where-Object { $_.CommandLine -like "*$perfil*" } |
    ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
}

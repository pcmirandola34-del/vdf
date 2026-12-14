# Homio Stones — varredura de defeitos da página
#
# Abre o index.html direto do disco no Chrome sem janela, em várias larguras e
# nos dois temas, rola a página inteira e lista o que achou estranho:
# transbordo para o lado, texto cortado, elemento que não apareceu, contraste
# baixo, alvo de toque pequeno, foco invisível, erro de JavaScript, arquivo
# que não carregou e deslizes de estrutura (id repetido, link sem destino).
#
# A conferência (scripts/conferir/) diz se o que foi combinado funciona. Esta
# varredura procura o que ninguém combinou: é para rodar antes de entregar uma
# mudança de layout e olhar o que ela aponta. Nem tudo que aparece é defeito:
# o contraste, por exemplo, não enxerga degradê nem imagem de fundo.
#
# Uso (PowerShell 7, de qualquer pasta):
#   pwsh scripts/varrer/varrer.ps1                  todas as larguras, dois temas
#   pwsh scripts/varrer/varrer.ps1 -Larguras 390,1440 -Temas claro   só o que pedir
#   pwsh scripts/varrer/varrer.ps1 -Larguras 667,844 -Altura 375     tela baixa (celular deitado)
#   pwsh scripts/varrer/varrer.ps1 -Fotos           guarda também a página inteira em foto
#   pwsh scripts/varrer/varrer.ps1 -Js "expressão"  roda a expressão antes de varrer
#                                                   (ex.: abrir um painel)
#
# O relatório sai no terminal e em .tmp/varrer/relatorio.txt; as fotos, em
# .tmp/varrer/. O que roda dentro da página está em varredura.js, nesta pasta.

param(
  [string]$Larguras = '320,390,520,600,860,900,1024,1440,1920',
  [string]$Temas = 'claro,escuro',
  [int]$Altura = 0,
  [switch]$Fotos,
  [string]$Js,
  [int]$PortaChrome = 9335
)
$ErrorActionPreference = 'Stop'
# Listas separadas por vírgula (com "pwsh -File", uma lista de verdade chega como um texto só)
$listaDeLarguras = @($Larguras -split '[,\s]+' | Where-Object { $_ } | ForEach-Object { [int]$_ })
$listaDeTemas = @($Temas -split '[,\s]+' | Where-Object { $_ })

$ferramenta = $PSScriptRoot
$raiz = Split-Path (Split-Path $ferramenta)
$saida = Join-Path $raiz '.tmp\varrer'
New-Item -ItemType Directory -Force $saida | Out-Null
$pagina = 'file:///' + ((Join-Path $raiz 'index.html') -replace '\\', '/')
$varredura = Get-Content (Join-Path $ferramenta 'varredura.js') -Raw -Encoding utf8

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

$linhas = [System.Collections.Generic.List[string]]::new()
$total = 0
try {
  $alvo = $null
  for ($i = 0; $i -lt 60 -and -not $alvo; $i++) {
    try { $alvo = (Invoke-RestMethod "http://127.0.0.1:$PortaChrome/json") | ForEach-Object { $_ } | Where-Object { $_.type -eq 'page' } | Select-Object -First 1 }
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
  function Js([string]$expressao) {
    $r = Enviar 'Runtime.evaluate' @{ expression = $expressao; awaitPromise = $true; returnByValue = $true }
    if ($r.result.exceptionDetails) { throw "Erro ao rodar '$expressao': $($r.result.exceptionDetails.exception.description)" }
    return $r.result.result.value
  }

  Enviar 'Page.enable' @{} | Out-Null
  Enviar 'Page.addScriptToEvaluateOnNewDocument' @{ source = $varredura } | Out-Null

  foreach ($tema in $listaDeTemas) {
    foreach ($l in $listaDeLarguras) {
      # Celular: tela estreita em pé ou, com -Altura, baixa (deitado)
      $celular = $l -le 520 -or ($Altura -gt 0 -and $Altura -le 520)
      # ($alto, e não $altura: para o PowerShell, $altura e o parâmetro $Altura são a mesma variável)
      $alto = if ($Altura) { $Altura } elseif ($celular) { 844 } else { 900 }
      Enviar 'Emulation.setDeviceMetricsOverride' @{ width = $l; height = $alto; deviceScaleFactor = 1; mobile = $celular } | Out-Null
      Enviar 'Emulation.setTouchEmulationEnabled' @{ enabled = $celular } | Out-Null
      Enviar 'Page.navigate' @{ url = "$pagina`?v=$tema$l" } | Out-Null
      for ($t = 0; $t -lt 80; $t++) {
        Start-Sleep -Milliseconds 150
        if ((Js "!!(window.__varrer && document.readyState === 'complete' && location.search === '?v=$tema$l')") -eq $true) { break }
      }
      # O tema guardado vale a partir da próxima carga
      $guardado = Js "localStorage.getItem('homio-stones:tema')"
      $querido = if ($tema -eq 'escuro') { 'escuro' } else { 'claro' }
      if ($guardado -ne $querido) {
        Js "localStorage.setItem('homio-stones:tema', '$querido'); true" | Out-Null
        Enviar 'Page.reload' @{} | Out-Null
        Start-Sleep -Milliseconds 900
        for ($t = 0; $t -lt 80; $t++) {
          Start-Sleep -Milliseconds 150
          if ((Js "!!(window.__varrer && document.readyState === 'complete')") -eq $true) { break }
        }
      }
      if ($Js) {
        Js '(async () => { const t0 = performance.now(); while (!window.homioPronto && performance.now() - t0 < 8000) await new Promise((ok) => setTimeout(ok, 50)); return true; })()' | Out-Null
        Js "$Js; true" | Out-Null
        Start-Sleep -Milliseconds 1200
      }
      $achados = @(Js "__varrer($($celular.ToString().ToLower()))")
      # Foco do teclado: Tab de verdade, elemento por elemento, até dar a volta
      $vistos = @{}
      for ($t = 0; $t -lt 40; $t++) {
        foreach ($tipo in 'keyDown', 'keyUp') {
          Enviar 'Input.dispatchKeyEvent' @{ type = $tipo; key = 'Tab'; code = 'Tab'; windowsVirtualKeyCode = 9 } | Out-Null
        }
        Start-Sleep -Milliseconds 60
        $f = Js '__varrerFoco()'
        if (-not $f.nome -or $vistos.ContainsKey($f.nome)) { break }
        $vistos[$f.nome] = $true
        if (-not $f.marcado) { $achados += [pscustomobject]@{ tipo = 'foco'; onde = $f.nome; detalhe = 'recebe o foco do teclado sem marca visível' } }
        elseif (-not $f.naTela) { $achados += [pscustomobject]@{ tipo = 'foco'; onde = $f.nome; detalhe = 'recebe o foco fora da tela' } }
      }
      Js 'document.activeElement && document.activeElement.blur(); scrollTo(0, 0); true' | Out-Null
      $onde = "$tema, $l px"
      if ($achados.Count) {
        foreach ($a in $achados) {
          $linha = '{0,-11} {1,-16} {2}: {3}' -f $a.tipo, $onde, $a.onde, $a.detalhe
          $linhas.Add($linha); Write-Host $linha
        }
        $total += $achados.Count
      } else {
        Write-Host ('{0,-11} {1,-16} nada' -f 'limpo', $onde)
      }
      if ($Fotos) {
        $alto = Js 'document.documentElement.scrollHeight'
        $foto = Enviar 'Page.captureScreenshot' @{ format = 'png'; captureBeyondViewport = $true; clip = @{ x = 0; y = 0; width = $l; height = [int]$alto; scale = 1 } }
        [IO.File]::WriteAllBytes((Join-Path $saida "pagina-$tema-$l.png"), [Convert]::FromBase64String($foto.result.data))
      }
    }
  }
} finally {
  if ($ws) { $ws.Dispose() }
  Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue
  Get-CimInstance Win32_Process -Filter "Name='$(Split-Path $chrome -Leaf)'" |
    Where-Object { $_.CommandLine -like "*$perfil*" } |
    ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
}

$cabeca = "Varredura da Homio Stones, $(Get-Date -Format 'dd/MM/yyyy HH:mm'), Chrome $((Get-Item $chrome).VersionInfo.ProductVersion)"
Set-Content (Join-Path $saida 'relatorio.txt') (@($cabeca, '') + $linhas) -Encoding utf8
Write-Host ''
Write-Host "$total achado(s). Relatório em $saida"

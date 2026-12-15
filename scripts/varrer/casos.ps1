# Homio Stones — casos da varredura: situações de uso que as outras ferramentas não cobrem
#
# A conferência (scripts/conferir/) diz se o combinado funciona, e a varredura
# por largura (varrer.ps1) mede cada tela parada. Esta roda situações: quem
# navega pelo teclado, quem deita o celular, quem imprime, quem sai e volta
# pelo navegador, quem clica duas vezes seguidas. Cada caso diz "DEFEITO" ou
# "ok", com o que mediu. Os defeitos conhecidos estão no TAREFAS.md: acertou
# um, o caso dele passa a dar "ok".
#
# Roda no Chrome sem janela, em tempo real, com um servidor local
# (http://localhost:5597) no papel do Live Server.
#
# Uso (PowerShell 7, de qualquer pasta):
#   pwsh scripts/varrer/casos.ps1                       todos os casos
#   pwsh scripts/varrer/casos.ps1 -Lista                só mostra quais são
#   pwsh scripts/varrer/casos.ps1 -So menu-teclado,imprimir
#   pwsh scripts/varrer/casos.ps1 -Site https://homiostones.vercel.app/
#                                                       no endereço publicado
#   pwsh scripts/varrer/casos.ps1 -So tema-dois-cliques -Janela
#                                                       com o Chrome à vista
#
# Página que fica -Prazo segundos sem responder (45, por padrão) conta como
# defeito do caso, e o Chrome abre de novo para o caso seguinte.
#
# O relatório sai no terminal e em .tmp/varrer/casos.txt; o PDF da impressão,
# as fotos das folhas dele e a foto sem JavaScript, em .tmp/varrer/. Sai com código 1 se houver defeito.
# O que roda dentro da página está em casos.js, nesta pasta: são os casos da
# landing de 14/12/2026 (topo, resultados, case, dúvidas e agendar).

param(
  [string]$So,
  [switch]$Lista,
  [string]$Site,
  [switch]$Janela,
  [int]$Prazo = 45,
  [int]$PortaSite = 5597,
  [int]$PortaChrome = 9337
)
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [Text.Encoding]::UTF8

$ferramenta = $PSScriptRoot
$raiz = Split-Path (Split-Path $ferramenta)
$saida = Join-Path $raiz '.tmp\varrer'
New-Item -ItemType Directory -Force $saida | Out-Null
$pagina = if ($Site) { $Site } else { "http://localhost:$PortaSite/index.html" }
$roteiro = Get-Content (Join-Path $ferramenta 'casos.js') -Raw -Encoding utf8

# ── Uma aba do Chrome, controlada pelo protocolo de depuração ──
class Aba {
  [System.Net.WebSockets.ClientWebSocket]$ws
  [int]$id = 0
  [int]$prazo = 45000       # ms sem resposta até dar a página por travada
  [bool]$travou = $false

  Aba([string]$endereco, [int]$prazo) {
    $this.prazo = $prazo
    $this.ws = [System.Net.WebSockets.ClientWebSocket]::new()
    $this.ws.ConnectAsync([Uri]$endereco, [Threading.CancellationToken]::None).Wait()
  }

  # Manda um comando e espera a resposta dele (os avisos do meio são ignorados).
  # Página que não responde no prazo travou: o caso para e o Chrome é aberto de novo.
  [object] Enviar([string]$metodo, [hashtable]$params) {
    $this.id++
    $msg = @{ id = $this.id; method = $metodo; params = $params } | ConvertTo-Json -Depth 10 -Compress
    $bytes = [Text.Encoding]::UTF8.GetBytes($msg)
    $this.ws.SendAsync([ArraySegment[byte]]::new($bytes), [System.Net.WebSockets.WebSocketMessageType]::Text, $true, [Threading.CancellationToken]::None).Wait()
    $limite = [DateTime]::UtcNow.AddMilliseconds($this.prazo)
    while ($true) {
      $buf = [byte[]]::new(65536)
      $ms = [IO.MemoryStream]::new()
      do {
        $t = $this.ws.ReceiveAsync([ArraySegment[byte]]::new($buf), [Threading.CancellationToken]::None)
        $resto = [int][Math]::Max(1, ($limite - [DateTime]::UtcNow).TotalMilliseconds)
        if (-not $t.Wait($resto)) {
          $this.travou = $true
          throw "a página parou de responder ($([int]($this.prazo / 1000)) s sem resposta ao comando $metodo)"
        }
        $r = $t.Result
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
    if ($r.result.exceptionDetails) { throw "Erro ao rodar '$expressao': $($r.result.exceptionDetails.exception.description)" }
    return $r.result.result.value
  }

  # Espera uma condição da página ficar verdadeira (até 15 s)
  [bool] Esperar([string]$condicao) {
    for ($t = 0; $t -lt 100; $t++) {
      Start-Sleep -Milliseconds 150
      $v = $this.Enviar('Runtime.evaluate', @{ expression = "!!($condicao)"; returnByValue = $true })
      if ($v.result.result.value -eq $true) { return $true }
    }
    return $false
  }

  [void] Abrir([string]$url) {
    $this.Enviar('Runtime.evaluate', @{ expression = 'window.__saindo = true' }) | Out-Null
    $this.Enviar('Page.navigate', @{ url = $url }) | Out-Null
    if (-not $this.Esperar('window.__casos && !window.__saindo && document.readyState === "complete"')) { throw "A página não carregou: $url" }
  }

  [void] Recarregar() {
    $this.Enviar('Runtime.evaluate', @{ expression = 'window.__saindo = true' }) | Out-Null
    $this.Enviar('Page.reload', @{}) | Out-Null
    if (-not $this.Esperar('window.__casos && !window.__saindo && document.readyState === "complete"')) { throw 'A página não recarregou' }
  }

  [void] Tamanho([int]$largura, [int]$altura, [bool]$celular) {
    $this.Enviar('Emulation.setDeviceMetricsOverride', @{ width = $largura; height = $altura; deviceScaleFactor = 1; mobile = $celular }) | Out-Null
    $this.Enviar('Emulation.setTouchEmulationEnabled', @{ enabled = $celular }) | Out-Null
  }

  # Imita a mídia ("print" ou vazio) e preferências do sistema
  # (ex.: @{ 'prefers-reduced-motion' = 'reduce' } ou @{ 'forced-colors' = 'active' })
  [void] Midia([string]$tipo, [hashtable]$preferencias) {
    $lista = @(foreach ($k in $preferencias.Keys) { @{ name = $k; value = $preferencias[$k] } })
    $this.Enviar('Emulation.setEmulatedMedia', @{ media = $tipo; features = $lista }) | Out-Null
  }

  # Aperta uma tecla de verdade: Tab, ShiftTab, Enter, Esc ou Espaco
  [void] Tecla([string]$nome) {
    $teclas = @{
      Tab = @{ key = 'Tab'; code = 'Tab'; vk = 9; texto = '' }
      ShiftTab = @{ key = 'Tab'; code = 'Tab'; vk = 9; texto = ''; shift = $true }
      Enter = @{ key = 'Enter'; code = 'Enter'; vk = 13; texto = "`r" }
      Esc = @{ key = 'Escape'; code = 'Escape'; vk = 27; texto = '' }
      Espaco = @{ key = ' '; code = 'Space'; vk = 32; texto = ' ' }
    }
    $t = $teclas[$nome]
    if (-not $t) { throw "Tecla desconhecida: $nome" }
    $baixo = @{ type = 'keyDown'; key = $t.key; code = $t.code; windowsVirtualKeyCode = $t.vk }
    $cima = @{ type = 'keyUp'; key = $t.key; code = $t.code; windowsVirtualKeyCode = $t.vk }
    if ($t.texto) { $baixo.text = $t.texto }
    if ($t.shift) { $baixo.modifiers = 8; $cima.modifiers = 8 }
    $this.Enviar('Input.dispatchKeyEvent', $baixo) | Out-Null
    $this.Enviar('Input.dispatchKeyEvent', $cima) | Out-Null
    Start-Sleep -Milliseconds 80
  }

  [void] Mouse([int]$x, [int]$y) {
    $this.Enviar('Input.dispatchMouseEvent', @{ type = 'mouseMoved'; x = $x; y = $y }) | Out-Null
  }

  # Clique de verdade: o navegador decide quem está embaixo do ponteiro
  [void] Clique([int]$x, [int]$y) {
    $this.Enviar('Input.dispatchMouseEvent', @{ type = 'mouseMoved'; x = $x; y = $y }) | Out-Null
    $this.Enviar('Input.dispatchMouseEvent', @{ type = 'mousePressed'; x = $x; y = $y; button = 'left'; clickCount = 1 }) | Out-Null
    $this.Enviar('Input.dispatchMouseEvent', @{ type = 'mouseReleased'; x = $x; y = $y; button = 'left'; clickCount = 1 }) | Out-Null
  }

  [void] Foto([string]$arquivo) {
    $f = $this.Enviar('Page.captureScreenshot', @{ format = 'png' })
    [IO.File]::WriteAllBytes($arquivo, [Convert]::FromBase64String($f.result.data))
  }

  # Tempo de trabalho da página desde que abriu, em segundos (tarefas, script, layout, estilo)
  [hashtable] Medidas() {
    $m = @{}
    foreach ($x in $this.Enviar('Performance.getMetrics', @{}).result.metrics) { $m[$x.name] = [double]$x.value }
    return $m
  }
}

# ── Relatório ──
$resultados = [System.Collections.Generic.List[object]]::new()
$script:atual = ''
# $r: @{ defeito; detalhe } e, se for só uma medida sem certo ou errado, nota = $true
function Resultado([string]$onde, $r) {
  $tipo = if ($r.nota) { 'nota' } elseif ($r.defeito) { 'defeito' } else { 'ok' }
  $resultados.Add([pscustomobject]@{ tipo = $tipo; caso = $script:atual; onde = $onde; detalhe = [string]$r.detalhe })
  $marca = @{ defeito = 'DEFEITO'; ok = 'ok     '; nota = 'nota   ' }[$tipo]
  Write-Host ('{0}  {1,-18} {2,-22} {3}' -f $marca, $script:atual, $onde, $r.detalhe)
}

# Página nova, num tamanho e num tema, sem nada do caso anterior
function Novo([int]$largura, [int]$altura, [bool]$celular, [string]$tema = 'claro', [string]$sufixo = '') {
  $a.Enviar('Emulation.setScriptExecutionDisabled', @{ value = $false }) | Out-Null
  $a.Enviar('Emulation.setCPUThrottlingRate', @{ rate = 1 }) | Out-Null
  $a.Midia('', @{})
  $a.Tamanho($largura, $altura, $celular)
  $a.Abrir($pagina + $sufixo)
  # O tema guardado vale a partir da próxima carga
  if (($a.Js("localStorage.getItem('homio-stones:tema')")) -ne $tema) {
    $a.Js("localStorage.setItem('homio-stones:tema', '$tema'); sessionStorage.clear(); true") | Out-Null
    $a.Abrir($pagina + $sufixo)
  }
}

# Fotografa cada folha de um PDF com o leitor do próprio Chrome e mede a tinta
# do miolo dela (a fração de pontos que não são brancos; na primeira folha, só
# abaixo do logo, que sai sempre).
# O texto pode estar dentro do PDF e não ser desenhado: só a foto mostra o papel.
# Devolve @{ folhas; emBranco = números das folhas sem tinta; semFoto = as que o leitor não desenhou }
function FolhasDoPdf([string]$arquivo, [string]$prefixo) {
  $folhas = [regex]::Matches([Text.Encoding]::Latin1.GetString([IO.File]::ReadAllBytes($arquivo)), '/Type\s*/Page(?![s\w])').Count
  $emBranco = @(); $semFoto = @()
  $medir = @'
(async (dados, folha) => {
  const img = new Image();
  img.src = 'data:image/png;base64,' + dados;
  await img.decode();
  const tela = document.createElement('canvas');
  tela.width = img.width; tela.height = img.height;
  const lapis = tela.getContext('2d');
  lapis.drawImage(img, 0, 0);
  const d = lapis.getImageData(0, 0, tela.width, tela.height).data;
  const branco = (x, y) => { const i = (y * tela.width + x) * 4; return d[i] > 235 && d[i + 1] > 235 && d[i + 2] > 235; };
  const x0 = Math.round(tela.width * 0.08), x1 = Math.round(tela.width * 0.92);
  const y0 = Math.round(tela.height * (folha === 1 ? 0.11 : 0.04)), y1 = Math.round(tela.height * 0.93);
  let tinta = 0, total = 0;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { total++; if (!branco(x, y)) tinta++; }
  // Folha desenhada: a beirada da foto é o fundo escuro do leitor e, logo ao lado, vem a margem branca do papel
  const meio = Math.round(tela.height / 2);
  return { tinta: tinta / total, papel: !branco(2, meio) && branco(30, meio) };
})
'@
  $a.Midia('', @{})
  $a.Tamanho(900, 1273, $false)
  $endereco = [Uri]::new($arquivo).AbsoluteUri
  for ($n = 1; $n -le $folhas; $n++) {
    $m = $null
    foreach ($espera in 2500, 5000) {
      $a.Enviar('Page.navigate', @{ url = 'about:blank' }) | Out-Null
      Start-Sleep -Milliseconds 300
      $a.Enviar('Page.navigate', @{ url = "$endereco#page=$n&toolbar=0&navpanes=0&view=FitH" }) | Out-Null
      Start-Sleep -Milliseconds $espera
      $foto = $a.Enviar('Page.captureScreenshot', @{ format = 'png' }).result.data
      [IO.File]::WriteAllBytes((Join-Path $saida "$prefixo-p$n.png"), [Convert]::FromBase64String($foto))
      $a.Enviar('Page.navigate', @{ url = 'about:blank' }) | Out-Null
      Start-Sleep -Milliseconds 200
      $m = $a.Enviar('Runtime.evaluate', @{ expression = "$medir('$foto', $n)"; awaitPromise = $true; returnByValue = $true }).result.result.value
      if ($m -and $m.papel) { break }
    }
    if (-not $m -or -not $m.papel) { $semFoto += $n }
    elseif ($m.tinta -lt 0.001) { $emBranco += $n }
  }
  return @{ folhas = $folhas; emBranco = $emBranco; semFoto = $semFoto }
}

# ── Os casos ──
$casos = [ordered]@{}
function Caso([string]$chave, [string]$oQue, [scriptblock]$corpo) { $casos[$chave] = @{ oQue = $oQue; corpo = $corpo } }

Caso 'menu-teclado' 'Menu compacto pelo teclado: abrir com Enter e seguir com Tab' {
  Novo 900 800 $false
  if (-not $a.Js('__casos.focarMenu()')) { Resultado 'claro, 900 px' @{ defeito = $true; detalhe = 'o botão do menu não recebeu o foco' }; return }
  $a.Tecla('Enter'); Start-Sleep -Milliseconds 800
  $a.Tecla('Tab'); Start-Sleep -Milliseconds 200
  Resultado 'claro, 900 px' ($a.Js('__casos.menuTeclado()'))
  # Seguindo com o Tab até sair do cabeçalho: o menu não pode ficar aberto para trás
  $vezes = 0
  while ($vezes -lt 12 -and $a.Js('__casos.focoNoCabecalho()')) { $a.Tecla('Tab'); $vezes++ }
  Start-Sleep -Milliseconds 300
  Resultado 'claro, 900 px, saindo' ($a.Js("__casos.menuAoSair($vezes)"))
}

Caso 'menu-deitado' 'Menu com o celular deitado: todos os itens cabem na tela?' {
  foreach ($tela in @(@(844, 390), @(667, 375), @(568, 320))) {
    Novo $tela[0] $tela[1] $true
    Resultado "claro, $($tela[0]) × $($tela[1])" ($a.Js('__casos.menuDeitado()'))
  }
}

Caso 'barra-apertada' 'Barra completa de 961 a 1200 px: abas, botão e seletor cabem sem encostar?' {
  foreach ($largura in 961, 1000, 1100, 1200) {
    Novo $largura 900 $false
    Resultado "claro, $largura px" ($a.Js('__casos.barraApertada()'))
  }
}

Caso 'duvida-teclado' 'Dúvidas pelo teclado: Tab chega, Enter abre, Espaço fecha' {
  Novo 1440 900 $false
  if (-not $a.Js('__casos.focarDuvida(0)')) { Resultado 'claro, 1440 px' @{ defeito = $true; detalhe = 'a primeira pergunta não recebeu o foco' }; return }
  $a.Tecla('Tab'); Start-Sleep -Milliseconds 200
  $chegou = $a.Js('__casos.duvida(1)')
  $a.Tecla('Enter'); Start-Sleep -Milliseconds 1000
  $abriu = $a.Js('__casos.duvida(1)')
  $a.Tecla('Espaco'); Start-Sleep -Milliseconds 1000
  $fechou = $a.Js('__casos.duvida(1)')
  $a.Tecla('Tab'); Start-Sleep -Milliseconds 200
  $seguinte = $a.Js('__casos.duvida(2)')
  $falhas = @()
  if (-not $chegou.focoNela) { $falhas += "o Tab foi para $($chegou.foco), e não para a segunda pergunta" }
  if (-not $chegou.marca) { $falhas += 'a pergunta recebe o foco sem marca visível' }
  if (-not $abriu.aberta -or $abriu.resposta -lt 40) { $falhas += 'Enter não abriu a resposta' }
  if (-not $abriu.focoNela) { $falhas += 'o foco saiu da pergunta ao abrir' }
  if ($fechou.aberta) { $falhas += 'Espaço não fechou a resposta' }
  if ($fechou.abertas -ne 1) { $falhas += "ficaram $($fechou.abertas) dúvidas abertas (o certo é só a primeira)" }
  if (-not $seguinte.focoNela) { $falhas += "o Tab seguinte foi para $($seguinte.foco), e não para a terceira pergunta" }
  Resultado 'claro, 1440 px' @{
    defeito = ($falhas.Count -gt 0)
    detalhe = "o Tab chegou à segunda pergunta, com a marca de foco à vista; Enter abriu $($abriu.resposta) px de resposta e o foco ficou nela; Espaço fechou; o Tab seguinte foi para a terceira$(if ($falhas.Count) { '. FALHAS: ' + ($falhas -join '; ') })"
  }
}

Caso 'case-celular' 'Números do case no celular: contam só quando aparecem?' {
  Novo 390 844 $true
  Resultado 'claro, 390 px' ($a.Js('__casos.caseNoCelular()'))
}

Caso 'tema-dois-cliques' 'Seletor de tema: dois cliques seguidos' {
  # Com o primeiro círculo no começo, no meio e já terminado (ele leva 850 ms)
  foreach ($intervalo in 140, 450, 1300) {
    $script:onde = "claro, $intervalo ms entre os cliques"
    Novo 1440 900 $false
    Resultado $script:onde ($a.Js("__casos.temaDoisCliques($intervalo)"))
  }
  # Com o mouse de verdade: o segundo clique cai no meio do círculo, quando a
  # página é uma foto e o clique chega ao <html>; ele não pode se perder
  Novo 1440 900 $false
  $a.Js('__casos.pronto()') | Out-Null
  $antes = $a.Js('document.documentElement.dataset.tema')
  $m = $a.Js("__casos.meio('[data-tema-alternar]')")
  $a.Js('__casos.anotarCliques()') | Out-Null
  $a.Clique($m.x, $m.y); Start-Sleep -Milliseconds 350; $a.Clique($m.x, $m.y)
  Start-Sleep -Milliseconds 3200
  $a.Mouse(5, 500)
  $e = $a.Js("({ tema: document.documentElement.dataset.tema, presa: document.documentElement.classList.contains('tema-trocando'), guardado: localStorage.getItem('homio-stones:tema'), cliques: __casos.cliques() })")
  Resultado 'claro, mouse de verdade' @{
    defeito = ($e.tema -ne $antes -or $e.presa)
    detalhe = "de $antes, dois cliques do mouse com 350 ms de intervalo: terminou em $($e.tema)$(if ($e.tema -ne $antes) { ' (o segundo clique se PERDEU)' }); os cliques caíram em: $(@($e.cliques) -join ' | '); classe $(if ($e.presa) { 'PRESA' } else { 'retirada' }); escolha guardada: $(if ($e.guardado) { $e.guardado } else { 'nenhuma' })"
  }
}

Caso 'botao-com-mouse' 'Botão roxo com o mouse em cima: o texto continua legível?' {
  foreach ($tema in 'claro', 'escuro') {
    Novo 1440 900 $false $tema
    $a.Js('__casos.pronto()') | Out-Null
    $antes = $a.Js("__casos.contrasteDe('.nav .btn')")
    $m = $a.Js("__casos.meio('.nav .btn')")
    $a.Mouse($m.x, $m.y); Start-Sleep -Milliseconds 700
    $c = $a.Js("__casos.contrasteDe('.nav .btn')")
    $a.Mouse(5, 500)
    Resultado "$tema, 1440 px" @{
      defeito = ([double]$c.taxa -lt [double]$c.minimo)
      detalhe = ('{0}: parado, contraste {1:N2}; com o mouse em cima, texto {2} sobre {3}: {4:N2} (mínimo {5:N1}, letra de {6} px)' -f $c.nome, [double]$antes.taxa, $c.texto, $c.fundo, [double]$c.taxa, [double]$c.minimo, $c.tamanho)
    }
  }
}

Caso 'alto-contraste' 'Alto contraste do Windows (cores forçadas): algo some?' {
  Novo 390 844 $true
  $a.Midia('', @{ 'forced-colors' = 'active' })
  $a.Recarregar()
  Resultado 'claro, 390 px' ($a.Js('__casos.altoContraste()'))
  $a.Foto((Join-Path $saida 'alto-contraste-390.png'))
  $a.Midia('', @{})
}

Caso 'letra' 'Letra da página (Montserrat): carrega nos pesos que a página usa?' {
  $a.Enviar('Network.clearBrowserCache', @{}) | Out-Null
  Novo 1440 900 $false
  Resultado 'claro, 1440 px' ($a.Js('__casos.letra()'))
}

Caso 'imprimir' 'Imprimir ou salvar em PDF, no meio da leitura' {
  foreach ($tema in 'escuro', 'claro') {
    Novo 1440 900 $false $tema
    $a.Js('__casos.irPara(1500)') | Out-Null
    # Os números do case contam do zero por 1,8 s quando aparecem: esta medida
    # espera a contagem acabar (a de quem imprime no meio dela vem depois)
    Start-Sleep -Milliseconds 2600
    $a.Midia('print', @{})
    Start-Sleep -Milliseconds 400
    $r = $a.Js('__casos.impressao()')
    # O PDF como o navegador imprime por padrão: papel A4, sem os fundos
    $pdf = $a.Enviar('Page.printToPDF', @{ printBackground = $false; paperWidth = 8.27; paperHeight = 11.69 })
    $arquivo = Join-Path $saida "impressao-$tema.pdf"
    [IO.File]::WriteAllBytes($arquivo, [Convert]::FromBase64String($pdf.result.data))
    $a.Midia('', @{})
    # O papel de verdade: uma foto de cada folha, pelo leitor de PDF do Chrome,
    # e a tinta de cada uma. O estilo pode estar todo certo e a folha sair em
    # branco (14/12/2026: a primeira, com a página rolada).
    $f = FolhasDoPdf $arquivo "impressao-$tema"
    $defeito = $r.defeito
    $papel = "$($f.folhas) folhas, todas com tinta"
    if ($f.emBranco.Count) { $defeito = $true; $papel = "FOLHA EM BRANCO: a $($f.emBranco -join ', a ') de $($f.folhas) (na primeira, sobra só o logo)" }
    if ($f.semFoto.Count) { $papel += "; o leitor não desenhou a folha $($f.semFoto -join ', ')" }
    Resultado "$tema, 1440 px" @{ defeito = $defeito; detalhe = "$($r.detalhe); papel: $papel (PDF em .tmp/varrer/impressao-$tema.pdf, fotos em impressao-$tema-p1.png a -p$($f.folhas).png)" }
  }
  # Quem manda imprimir bem na hora em que os números do case estão contando
  Novo 1440 900 $false 'claro'
  $a.Js('scrollTo(0, 1500); true') | Out-Null
  if ($a.Esperar('document.querySelector(''[data-contar] [aria-hidden="true"]'')')) {
    $a.Midia('print', @{})
    Start-Sleep -Milliseconds 150
    Resultado 'claro, contando' ($a.Js('__casos.numerosNoPapel()'))
    $a.Midia('', @{})
  } else {
    Resultado 'claro, contando' @{ nota = $true; detalhe = 'a contagem dos números não começou a tempo de medir' }
  }
}

Caso 'voltar' 'Sair pelo botão final e voltar pelo navegador: a leitura continua no lugar?' {
  # Duas situações: o navegador devolve a página guardada como estava, ou abre
  # de novo. A segunda medida roda num Chrome com a guarda de páginas desligada,
  # que é o que acontece quando o navegador decide não guardar.
  foreach ($semGuardar in $false, $true) {
    if ($semGuardar) { Desligar; Start-Sleep -Milliseconds 800; Ligar @('--disable-features=BackForwardCache') }
    Novo 1440 900 $false
    $y = [int]$a.Js("__casos.irPara('fim')")
    $a.Js('__casos.sair()') | Out-Null
    $outra = $pagina + $(if ($pagina.Contains('?')) { '&' } else { '?' }) + 'outra=1'
    $a.Enviar('Page.navigate', @{ url = $outra }) | Out-Null
    if (-not $a.Esperar('location.search.includes("outra") && document.readyState === "complete"')) { throw 'a segunda página não abriu' }
    Start-Sleep -Milliseconds 800
    $a.Enviar('Runtime.evaluate', @{ expression = 'history.back()' }) | Out-Null
    if (-not $a.Esperar('window.__casos && __casos.chegada() && !location.search.includes("outra")')) { throw 'a página não voltou' }
    Start-Sleep -Milliseconds 2500
    $e = $a.Js('({ y: Math.round(scrollY), chegada: __casos.chegada(), tipo: (performance.getEntriesByType("navigation")[0] || {}).type, escondidos: [...document.querySelectorAll("[data-revelar]")].filter((el) => { const r = el.getBoundingClientRect(); return r.top < innerHeight * 0.8 && r.bottom > innerHeight * 0.2 && parseFloat(getComputedStyle(el).opacity) < 0.99; }).length })')
    $como = if ($e.chegada -eq 'guardada') { 'devolvida pelo navegador como estava' } else { "aberta de novo (chegada ""$($e.tipo)"")" }
    $falhas = @()
    if ([Math]::Abs([int]$e.y - $y) -gt 5) { $falhas += 'perdeu o lugar' }
    if ($e.escondidos) { $falhas += "$($e.escondidos) blocos da tela ainda invisíveis" }
    if ($semGuardar -and $e.chegada -eq 'guardada') { $falhas += 'a medida não conseguiu impedir a guarda' }
    Resultado "claro, 1440 px, $(if ($semGuardar) { 'página aberta de novo' } else { 'como o navegador quiser' })" @{
      defeito = ($falhas.Count -gt 0)
      detalhe = "leitura no fim da página ($y px); depois de ir para outra página e voltar pelo navegador, a página foi $como e ficou em $($e.y) px$(if ($falhas.Count) { ': ' + ($falhas -join '; ') })"
    }
  }
  # Recarregar continua começando do topo
  $a.Enviar('Page.reload', @{}) | Out-Null
  Start-Sleep -Milliseconds 2500
  $topo = [int]$a.Js('Math.round(scrollY)')
  Resultado 'claro, 1440 px, recarregar' @{
    defeito = ($topo -gt 5)
    detalhe = "recarregar no fim da leitura abriu a página em $topo px (o certo é o topo)"
  }
  # Os casos seguintes voltam ao Chrome de sempre
  Desligar; Start-Sleep -Milliseconds 800; Ligar
}

Caso 'ancora-quebrada' 'Endereço com # malformado ou que não existe (ex.: link colado pela metade)' {
  foreach ($ancora in '#%', '#nao-existe') {
    Novo 1440 900 $false
    $a.Abrir($pagina + $(if ($pagina.Contains('?')) { '&' } else { '?' }) + "a=$($ancora.Length)$ancora")
    $erros = @($a.Js('__casos.pronto().then(() => __casos.erros())'))
    Start-Sleep -Milliseconds 1500
    $e = $a.Js('({ classes: document.documentElement.className, y: Math.round(scrollY) })')
    Resultado "claro, 1440 px, $ancora" @{
      defeito = ($erros.Count -gt 0 -or $e.y -gt 5 -or $e.classes -notmatch '\bpronto\b')
      detalhe = "aberta com $ancora no fim do endereço: $(if ($erros.Count) { "erro de JavaScript ($($erros[0]))" } else { 'nenhum erro' }); a página abriu (classes ""$($e.classes)"") e ficou em $($e.y) px"
    }
  }
}

Caso 'sem-js' 'Sem JavaScript (ou com script bloqueado): dá para ler e navegar?' {
  $a.Midia('', @{})
  foreach ($tela in @(@(390, 844, $true), @(900, 800, $false), @(1440, 900, $false))) {
    $a.Tamanho($tela[0], $tela[1], $tela[2])
    $a.Enviar('Emulation.setScriptExecutionDisabled', @{ value = $true }) | Out-Null
    $a.Enviar('Page.navigate', @{ url = $pagina + $(if ($pagina.Contains('?')) { '&' } else { '?' }) + "semjs=$($tela[0])" }) | Out-Null
    Start-Sleep -Milliseconds 3000
    $e = $a.Js(@'
(() => {
  const q = (s) => [...document.querySelectorAll(s)];
  const aVista = (el) => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
  const largura = document.documentElement.clientWidth;
  return {
    classes: document.documentElement.className,
    escondidos: q('[data-revelar]').filter((el) => parseFloat(getComputedStyle(el).opacity) < 0.99).length,
    apagados: q('.hero .tarja, .hero .titulo__linha, .hero__sub, .hero__acoes, .hero__prova, .hero__foto, .chapa > i, .bundle__etiqueta')
      .filter((el) => el.getClientRects().length > 0 && parseFloat(getComputedStyle(el).opacity) < 0.5).length,
    numeros: q('[data-contar]').map((el) => el.textContent.trim()).join(', '),
    abertas: q('.pergunta[open]').length,
    abas: q('#menu a').filter((a) => aVista(a) && a.getBoundingClientRect().right <= largura + 1 && a.getBoundingClientRect().left >= -1).length,
    totalDeAbas: q('#menu a').length,
    botaoMenu: aVista(document.querySelector('.menu-toggle')),
    tema: aVista(document.querySelector('.tema')),
    cabecalho: getComputedStyle(document.querySelector('.header')).position + ', ' + document.querySelector('.header').offsetHeight + ' px',
    paraOLado: document.documentElement.scrollWidth - largura,
  };
})()
'@)
    $a.Foto((Join-Path $saida "sem-js-$($tela[0]).png"))
    # A dúvida é um <details> do navegador: abre com um clique de verdade, sem script
    # Sem JavaScript a página rola macio (scroll-behavior: smooth): o salto é
    # pedido "instant" e o lugar do clique só é lido com a página já parada
    $a.Js("document.querySelectorAll('.pergunta summary')[2].scrollIntoView({ block: 'center', behavior: 'instant' }); true") | Out-Null
    Start-Sleep -Milliseconds 400
    $m = $a.Js("(() => { const c = document.querySelectorAll('.pergunta summary')[2].getBoundingClientRect(); return { x: Math.round(c.left + 40), y: Math.round(c.top + c.height / 2) }; })()")
    $a.Clique($m.x, $m.y); Start-Sleep -Milliseconds 500
    $abriu = $a.Js("document.querySelectorAll('.pergunta')[2].open")
    $a.Enviar('Emulation.setScriptExecutionDisabled', @{ value = $false }) | Out-Null
    $partes = @()
    if ($e.escondidos) { $partes += "$($e.escondidos) blocos invisíveis" }
    if ($e.apagados) { $partes += "$($e.apagados) partes do topo apagadas" }
    if ($e.numeros -ne '4.500, 97%, 98%, 3.700, 63') { $partes += "números do case fora do valor final ($($e.numeros))" }
    if ($e.abertas -ne 1) { $partes += "$($e.abertas) dúvidas abertas ao chegar (o certo é uma)" }
    if (-not $abriu) { $partes += 'a dúvida não abre com o clique' }
    if ($e.paraOLado -gt 1) { $partes += "rola $($e.paraOLado) px para o lado" }
    if ($e.abas -lt $e.totalDeAbas) { $partes += "só $($e.abas) de $($e.totalDeAbas) abas à vista" }
    if ($e.botaoMenu) { $partes += 'o botão do menu aparece mas não abre nada' }
    if ($e.tema) { $partes += 'o seletor de tema aparece mas não responde' }
    Resultado "claro, $($tela[0]) px" @{
      defeito = ($partes.Count -gt 0)
      detalhe = "classes ""$($e.classes)""; $(if ($partes.Count) { $partes -join '; ' } else { "tudo à vista, com os números do case no valor final; as $($e.totalDeAbas) abas à vista, sem botão de menu nem seletor de tema, nada sobrando; a dúvida abre com o clique" }); cabeçalho $($e.cabecalho) (foto em .tmp/varrer/sem-js-$($tela[0]).png)"
    }
  }
}

Caso 'peso' 'Peso da página pela rede (nota)' {
  $a.Enviar('Network.clearBrowserCache', @{}) | Out-Null
  Novo 1440 900 $false
  $r = $a.Js('__casos.peso()')
  Resultado 'claro, 1440 px' @{ nota = $true; detalhe = $r.detalhe }
}

Caso 'rolagem' 'Custo da rolagem num celular simples (processador 4× mais lento)' {
  $a.Enviar('Performance.enable', @{}) | Out-Null
  Novo 390 844 $true
  $a.Js('__casos.pronto()') | Out-Null
  $a.Enviar('Emulation.setCPUThrottlingRate', @{ rate = 4 }) | Out-Null
  Start-Sleep -Milliseconds 1500
  # Parada no topo, por 3 s
  $p0 = $a.Medidas(); Start-Sleep -Milliseconds 3000; $p1 = $a.Medidas()
  # Rolando a página inteira em 6 s
  $f = $a.Js('__casos.rolarMedindo(6000)')
  $p2 = $a.Medidas()
  $a.Enviar('Emulation.setCPUThrottlingRate', @{ rate = 1 }) | Out-Null
  $parada = ($p1.TaskDuration - $p0.TaskDuration) / 3 * 100
  $tempo = [Math]::Max(0.001, $p2.Timestamp - $p1.Timestamp)
  $rolando = ($p2.TaskDuration - $p1.TaskDuration) / $tempo * 100
  $script = ($p2.ScriptDuration - $p1.ScriptDuration) / $tempo * 100
  $layout = (($p2.LayoutDuration - $p1.LayoutDuration) + ($p2.RecalcStyleDuration - $p1.RecalcStyleDuration)) / $tempo * 100
  Resultado 'claro, 390 px' @{
    defeito = ([int]$f.longos -gt [int]$f.quadros * 0.1)
    detalhe = ('parada, a página ocupa {0:N0}% do processador; rolando a página inteira em 6 s, {1:N0}% (script {2:N0}%, layout e estilo {3:N0}%); {4} quadros, em média {5:N0} ms cada, 95% até {6:N0} ms, o pior {7:N0} ms, {8} acima de 50 ms' -f $parada, $rolando, $script, $layout, $f.quadros, [double]$f.media, [double]$f.p95, [double]$f.pior, $f.longos)
  }
}

if ($Lista) {
  foreach ($chave in $casos.Keys) { Write-Host ('{0,-18} {1}' -f $chave, $casos[$chave].oQue) }
  exit 0
}
$pedidos = if ($So) { @($So -split '[,\s]+' | Where-Object { $_ }) } else { @($casos.Keys) }
$desconhecidos = @($pedidos | Where-Object { -not $casos.Contains($_) })
if ($desconhecidos.Count) { throw "Caso desconhecido: $($desconhecidos -join ', '). Veja a lista com -Lista." }

# ── Servidor local (o mesmo do scripts/conferir/conferir.ps1), se não for o endereço publicado ──
$ouvinte = $null
$servidor = $null
if (-not $Site) {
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
}

# ── Chrome sem janela ──
$chrome = @(
  "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
  "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
) | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $chrome) { throw 'Chrome ou Edge não encontrado' }
$perfil = Join-Path $saida 'perfil-casos'
$a = $null
$proc = $null

function Desligar {
  if ($script:a) { try { $script:a.ws.Abort() } catch { }; $script:a = $null }
  if ($script:proc) { Stop-Process -Id $script:proc.Id -Force -ErrorAction SilentlyContinue; $script:proc = $null }
  Get-CimInstance Win32_Process -Filter "Name='$(Split-Path $chrome -Leaf)'" |
    Where-Object { $_.CommandLine -like "*$perfil*" } |
    ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
}

function Ligar([string[]]$extras = @()) {
  # Sem janela por padrão; com -Janela, o Chrome abre à vista, como o de uma pessoa.
  # $extras: opções a mais do Chrome, para o caso que precisa de um navegador diferente
  $modo = if ($Janela) { @('--window-position=40,40') } else { @('--headless=new', '--disable-gpu') }
  $script:proc = Start-Process -FilePath $chrome -PassThru -ArgumentList ($modo + $extras + @(
    '--hide-scrollbars', '--no-first-run', '--no-default-browser-check',
    "--remote-debugging-port=$PortaChrome", "--user-data-dir=`"$perfil`"", '--window-size=1440,900', 'about:blank'))
  $alvo = $null
  for ($i = 0; $i -lt 60 -and -not $alvo; $i++) {
    try { $alvo = (Invoke-RestMethod "http://127.0.0.1:$PortaChrome/json") | ForEach-Object { $_ } | Where-Object { $_.type -eq 'page' } | Select-Object -First 1 }
    catch { Start-Sleep -Milliseconds 250 }
  }
  if (-not $alvo) { throw 'O Chrome não abriu a porta de depuração' }
  $script:a = [Aba]::new($alvo.webSocketDebuggerUrl, $Prazo * 1000)
  $script:a.Enviar('Page.enable', @{}) | Out-Null
  $script:a.Enviar('Page.addScriptToEvaluateOnNewDocument', @{ source = $roteiro }) | Out-Null
}

try {
  Ligar
  foreach ($chave in $pedidos) {
    $script:atual = $chave
    try { & $casos[$chave].corpo }
    catch {
      $motivo = $_.Exception.Message
      for ($e = $_.Exception; $e; $e = $e.InnerException) { $motivo = $e.Message }
      Resultado 'não rodou' @{ defeito = $true; detalhe = "o caso parou no meio: $motivo" }
      # Página travada (ou Chrome caído) não serve para o caso seguinte: abre outro
      if (-not $a -or $a.travou -or $a.ws.State -ne 'Open') { Desligar; Start-Sleep -Milliseconds 800; Ligar }
    }
  }
} finally {
  Desligar
  if ($ouvinte) { $ouvinte.Stop() }
  if ($servidor) { $servidor | Remove-Job -Force -ErrorAction SilentlyContinue }
}

# ── Resumo ──
$defeitos = @($resultados | Where-Object { $_.tipo -eq 'defeito' })
$linhas = $resultados | ForEach-Object { '{0}  {1} ({2}): {3}' -f @{ defeito = 'DEFEITO'; ok = 'ok     '; nota = 'nota   ' }[$_.tipo], $_.caso, $_.onde, $_.detalhe }
$cabeca = "Casos da varredura da Homio Stones em $pagina, $(Get-Date -Format 'dd/MM/yyyy HH:mm'), Chrome $((Get-Item $chrome).VersionInfo.ProductVersion)"
Set-Content (Join-Path $saida 'casos.txt') (@($cabeca, '') + $linhas) -Encoding utf8
Write-Host ''
Write-Host "$($defeitos.Count) defeito(s) em $($resultados.Count) medidas de $($pedidos.Count) caso(s). Relatório em $saida"
if ($defeitos.Count) { exit 1 }

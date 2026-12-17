# Homio Stones — o que vai para a Vercel
#
# A Vercel publica o que está na main do GitHub, menos o que o .vercelignore
# barra (decisoes/vercel.md). Duas coisas quebram lá e não aqui, e esta
# ferramenta procura as duas sem abrir navegador:
#   1. Nome com maiúscula trocada. Para o Windows, "Assets/Logo.png" e
#      "assets/logo.png" são o mesmo arquivo; para a Vercel, não.
#   2. Arquivo que a página pede e não sobe: ficou fora do git ou foi barrado
#      pelo .vercelignore.
# Ela lê o que a página pede (href e src do index.html, url() e @import dos
# CSS, caminhos de arquivo escritos nos .js), confere um por um e mostra o que
# sobe, o que ainda não foi enviado e se a página está fora da busca.
# Termina com código 1 se faltar algo.
#
# Uso (PowerShell 7, de qualquer pasta):
#   pwsh scripts/conferir-vercel.ps1

$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [Text.Encoding]::UTF8 # o git devolve UTF-8
$raiz = Split-Path $PSScriptRoot
Push-Location $raiz
try {
  $exato = [StringComparer]::Ordinal # maiúscula e minúscula contam, como na Vercel

  # O que está no git, e o que o .vercelignore tira (a escrita é a do .gitignore,
  # então o próprio git diz o que cada linha barra)
  $noGit = [Collections.Generic.HashSet[string]]::new($exato)
  foreach ($a in (git -c core.quotepath=off ls-files)) { [void]$noGit.Add($a) }
  $barrados = [Collections.Generic.HashSet[string]]::new($exato)
  if (Test-Path .vercelignore) {
    foreach ($a in (git -c core.quotepath=off ls-files -ci --exclude-from=.vercelignore)) { [void]$barrados.Add($a) }
  }

  # Junta pasta e caminho e resolve "./" e "../", sem tocar no disco
  function Join-Caminho([string]$pasta, [string]$caminho) {
    $partes = [Collections.Generic.List[string]]::new()
    foreach ($p in ($pasta + '/' + $caminho).Replace('\', '/').Split('/')) {
      if ($p -eq '' -or $p -eq '.') { continue }
      if ($p -eq '..') { if ($partes.Count) { $partes.RemoveAt($partes.Count - 1) }; continue }
      $partes.Add($p)
    }
    $partes -join '/'
  }

  $pedidos = [Collections.Generic.List[object]]::new()
  $vistos = [Collections.Generic.HashSet[string]]::new($exato)
  function Add-Pedido([string]$caminho, [string]$quem) {
    $limpo = [Uri]::UnescapeDataString(($caminho -split '[?#]')[0])
    if ($limpo -and $vistos.Add($limpo)) { $pedidos.Add([pscustomobject]@{ Caminho = $limpo; Quem = $quem }) }
  }

  $deFora = '^(#|//|[a-z][a-z0-9+.-]*:)' # âncora, //cdn, http:, mailto:, data:
  $comNomeDeArquivo = '["'']([\w./ -]+\.(?:png|svg|jpe?g|webp|gif|avif|ico|ttf|otf|woff2?|css|js|json|mp4|webm))["'']'

  # Caminhos de arquivo escritos entre aspas num script
  function Add-DoScript([string]$texto, [string]$quem) {
    foreach ($m in [regex]::Matches($texto, $comNomeDeArquivo)) {
      $c = Join-Caminho '' $m.Groups[1].Value
      # Nome solto, sem pasta, costuma ser citação em texto: só conta se existir na raiz
      if ($c.Contains('/') -or $noGit.Contains($c)) { Add-Pedido $c $quem }
    }
  }

  # 1. O que o index.html pede
  $html = Get-Content index.html -Raw -Encoding utf8
  foreach ($m in [regex]::Matches($html, '(?i)\b(?:href|src)\s*=\s*["'']([^"'']+)["'']')) {
    $c = $m.Groups[1].Value.Trim()
    if ($c -notmatch $deFora) { Add-Pedido (Join-Caminho '' $c) 'index.html' }
  }
  Add-DoScript $html 'index.html'
  # A imagem da prévia do link vem com o endereço inteiro, que é como as redes pedem
  foreach ($m in [regex]::Matches($html, '(?i)\bcontent\s*=\s*["'']https://homiostones\.vercel\.app/([^"'']+\.(?:jpe?g|png|webp))["'']')) {
    Add-Pedido (Join-Caminho '' $m.Groups[1].Value) 'index.html'
  }

  # 2. O que os CSS e os scripts pedidos pedem por sua vez (a lista cresce enquanto anda)
  for ($i = 0; $i -lt $pedidos.Count; $i++) {
    $p = $pedidos[$i]
    if (-not $noGit.Contains($p.Caminho) -or -not (Test-Path -LiteralPath $p.Caminho)) { continue }
    if ($p.Caminho -like '*.css') {
      $css = [regex]::Replace((Get-Content -LiteralPath $p.Caminho -Raw -Encoding utf8), '(?s)/\*.*?\*/', ' ')
      $pasta = (Split-Path $p.Caminho).Replace('\', '/') # url() é relativo ao arquivo CSS
      foreach ($m in [regex]::Matches($css, '(?i)url\(\s*["'']?([^"'')]+?)["'']?\s*\)|@import\s+["'']([^"'']+)["'']')) {
        $c = ($m.Groups[1].Value + $m.Groups[2].Value).Trim()
        if ($c -and $c -notmatch $deFora) { Add-Pedido (Join-Caminho $pasta $c) $p.Caminho }
      }
    }
    elseif ($p.Caminho -like '*.js') {
      Add-DoScript (Get-Content -LiteralPath $p.Caminho -Raw -Encoding utf8) $p.Caminho
    }
  }

  # 3. Cada pedido está no git com o nome exato, e sobe?
  $faltas = 0
  foreach ($p in $pedidos) {
    $motivo = $null
    if (-not $noGit.Contains($p.Caminho)) {
      $parecido = $noGit | Where-Object { $_ -ieq $p.Caminho } | Select-Object -First 1
      $motivo = if ($parecido) { "no git o nome é `"$parecido`", e a Vercel diferencia maiúsculas" }
      elseif (Test-Path -LiteralPath $p.Caminho) { 'está na pasta, mas fora do git' }
      else { 'não existe' }
    }
    elseif ($barrados.Contains($p.Caminho)) { $motivo = 'barrado pelo .vercelignore' }
    if ($motivo) { $faltas++; "FALTA  $($p.Caminho)  (pedido por $($p.Quem)): $motivo" }
  }
  # Sem build, a Vercel serve a pasta public/ no lugar da raiz, se ela existir
  if ($noGit | Where-Object { $_ -like 'public/*' } | Select-Object -First 1) {
    $faltas++; 'FALTA  a raiz: existe uma pasta public/ no git, e a Vercel passaria a servir só ela'
  }

  # 4. O que sobe e o que fica
  function Get-Resumo($arquivos) {
    $grupos = $arquivos | Group-Object { if ($_.Contains('/')) { $_.Split('/')[0] + '/' } else { '(raiz)' } } | Sort-Object Name
    ($grupos | ForEach-Object { "$($_.Name) $($_.Count)" }) -join ', '
  }
  $deConfiguracao = '.gitignore', '.vercelignore', 'vercel.json'
  $sobe = @($noGit | Where-Object { -not $barrados.Contains($_) -and $_ -notin $deConfiguracao } | Sort-Object)
  $bytes = 0
  foreach ($a in $sobe) { if (Test-Path -LiteralPath $a) { $bytes += (Get-Item -LiteralPath $a).Length } }
  "Sobe para a Vercel: $($sobe.Count) arquivos, $([math]::Round($bytes / 1KB)) KB ($(Get-Resumo $sobe))"
  if ($barrados.Count) { "Fica só no git: $($barrados.Count) arquivos ($(Get-Resumo @($barrados)))" }
  $semPedido = @($sobe | Where-Object { $_ -ne 'index.html' -and -not $vistos.Contains($_) })
  if ($semPedido.Count) { "Sobe sem a página pedir: $($semPedido -join ', ')" }

  # 5. Fora da busca? (vercel.json com erro de escrita para aqui, com o erro do JSON)
  $foraDaBusca = $false
  if (Test-Path vercel.json) {
    $vercel = Get-Content vercel.json -Raw -Encoding utf8 | ConvertFrom-Json
    foreach ($regra in @($vercel.headers)) {
      foreach ($h in @($regra.headers)) {
        if ($h.key -eq 'X-Robots-Tag' -and $h.value -match 'noindex') { $foraDaBusca = $true }
      }
    }
  }
  'Fora da busca (X-Robots-Tag: noindex): ' + $(if ($foraDaBusca) { 'sim' } else { 'NÃO, os buscadores podem listar a página' })

  # 6. O que ainda não chegou ao GitHub não chega à Vercel
  $ramo = git branch --show-current
  if ($ramo -ne 'main') { "Atenção: o ramo atual é `"$ramo`". A Vercel publica a main." }
  $semCommit = @(git status --porcelain)
  if ($semCommit.Count) { "Atenção: $($semCommit.Count) arquivo(s) com mudança sem commit. Só sobe o que foi commitado e enviado." }
  $naFrente = git rev-list --count 'origin/main..HEAD' 2>$null
  if ($LASTEXITCODE -eq 0 -and [int]$naFrente -gt 0) { "Atenção: $naFrente commit(s) ainda não enviado(s) ao GitHub." }

  if ($faltas) {
    "$faltas falta(s). Na Vercel a página sairia quebrada."
    exit 1
  }
  "Tudo que a página pede ($($pedidos.Count) arquivos) está no git com o nome exato e sobe."
}
finally { Pop-Location }

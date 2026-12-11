# Homio Stones — resumo do dia em PDF
#
# Transforma um resumo em Markdown (resumos/*.md) em PDF, passando por HTML e
# pelo Chrome sem janela (--print-to-pdf). O Markdown é a fonte: é ele que se
# lê, se edita e se compara no git; o PDF é para circular.
#
# Cobre o Markdown que os resumos usam: títulos (#, ##, ###), parágrafo, lista
# com "-" (até um recuo), tabela com "|", régua (---), citação (>), negrito
# (**), itálico (_), código (`) e link [texto](endereço).
#
# Uso (PowerShell 7 ou 5.1, de qualquer pasta; os caminhos podem ter espaço):
#   pwsh scripts/resumo/resumo-pdf.ps1 "resumos/Homio Stones — resumo do dia 09 12 2026.md"
#
# O PDF sai ao lado do .md, com o mesmo nome. O HTML do meio fica em
# .tmp/resumo/resumo.html, para conferir o visual com
#   pwsh scripts/fotos/fotos.ps1 "resumo|900|1200|@../resumo/resumo.html|1"
# O visual (A4, Young Serif nos títulos, Montserrat no texto) está em
# estilo.css, nesta pasta. O rodapé de cada página leva o título e "n / total".

param([Parameter(Mandatory = $true)][string]$Arquivo)
$ErrorActionPreference = 'Stop'

$ferramenta = $PSScriptRoot
$raiz = Split-Path (Split-Path $ferramenta)
$fonte = (Resolve-Path $Arquivo).Path
$saida = Join-Path $raiz '.tmp\resumo'
New-Item -ItemType Directory -Force $saida | Out-Null
function Get-Url([string]$caminho) { 'file:///' + ($caminho -replace '\\', '/') }

# ── Dentro da linha: código, link, negrito, itálico ──
function Format-Linha([string]$t) {
  # Código sai antes e volta no fim, para nada dentro dele virar formatação
  $codigos = [System.Collections.Generic.List[string]]::new()
  $marca = [char]1
  $t = [regex]::Replace($t, '`([^`]+)`', [System.Text.RegularExpressions.MatchEvaluator] {
      param($m)
      $codigos.Add([Net.WebUtility]::HtmlEncode($m.Groups[1].Value))
      "$marca$($codigos.Count - 1)$marca"
    })
  $t = [Net.WebUtility]::HtmlEncode($t)
  $t = [regex]::Replace($t, '\[([^\]]+)\]\(&lt;(.+?)&gt;\)', '<a href="$2">$1</a>')
  $t = [regex]::Replace($t, '\[([^\]]+)\]\(([^)\s]+)\)', '<a href="$2">$1</a>')
  $t = [regex]::Replace($t, '\*\*(.+?)\*\*', '<strong>$1</strong>')
  $t = [regex]::Replace($t, '(?<![\w*])_(?!\s)(.+?)(?<!\s)_(?!\w)', '<em>$1</em>')
  [regex]::Replace($t, "$marca(\d+)$marca", [System.Text.RegularExpressions.MatchEvaluator] {
      param($m) '<code>' + $codigos[[int]$m.Groups[1].Value] + '</code>'
    })
}

function Get-Celulas([string]$linha) {
  ($linha.Trim() -replace '^\|', '' -replace '\|$', '') -split '\|' | ForEach-Object { $_.Trim() }
}

# ── Blocos ──
$linhas = @(Get-Content $fonte -Encoding utf8)
$html = [System.Text.StringBuilder]::new()
$titulo = ''
$inicioDeBloco = '^\s*$|^#{1,3}\s|^-{3,}\s*$|^\||^\s*[-*]\s+|^>'
$i = 0
while ($i -lt $linhas.Count) {
  $l = $linhas[$i]

  if ($l -match '^\s*$') { $i++; continue }

  if ($l -match '^(#{1,3})\s+(.*)$') {
    $n = $Matches[1].Length
    if ($n -eq 1 -and -not $titulo) { $titulo = $Matches[2] }
    [void]$html.Append("<h$n>$(Format-Linha $Matches[2])</h$n>`n")
    $i++; continue
  }

  if ($l -match '^-{3,}\s*$') { [void]$html.Append("<hr>`n"); $i++; continue }

  if ($l -match '^\|') {
    $linhasDaTabela = @()
    while ($i -lt $linhas.Count -and $linhas[$i] -match '^\|') { $linhasDaTabela += $linhas[$i]; $i++ }
    [void]$html.Append('<table><thead><tr>')
    foreach ($c in Get-Celulas $linhasDaTabela[0]) { [void]$html.Append("<th>$(Format-Linha $c)</th>") }
    [void]$html.Append('</tr></thead><tbody>')
    $corpo = $linhasDaTabela | Select-Object -Skip 1 | Where-Object { $_ -notmatch '^\|?\s*:?-{3,}' }
    foreach ($linha in $corpo) {
      [void]$html.Append('<tr>')
      foreach ($c in Get-Celulas $linha) { [void]$html.Append("<td>$(Format-Linha $c)</td>") }
      [void]$html.Append('</tr>')
    }
    [void]$html.Append("</tbody></table>`n")
    continue
  }

  if ($l -match '^\s*[-*]\s+') {
    # Itens da lista; linha recuada sem "-" continua o item de cima
    $itens = [System.Collections.Generic.List[object]]::new()
    while ($i -lt $linhas.Count) {
      $atual = $linhas[$i]
      if ($atual -match '^(\s*)[-*]\s+(.*)$') {
        $itens.Add([pscustomobject]@{ nivel = $(if ($Matches[1].Length -ge 2) { 2 } else { 1 }); texto = $Matches[2] })
      } elseif ($atual -match '^\s+\S' -and $itens.Count) {
        $itens[$itens.Count - 1].texto += ' ' + $atual.Trim()
      } else { break }
      $i++
    }
    $anterior = 0
    [void]$html.Append('<ul>')
    foreach ($it in $itens) {
      if ($anterior -eq 0) { [void]$html.Append('<li>') }
      elseif ($it.nivel -eq 2 -and $anterior -eq 1) { [void]$html.Append('<ul><li>') }
      elseif ($it.nivel -eq 1 -and $anterior -eq 2) { [void]$html.Append('</li></ul></li><li>') }
      else { [void]$html.Append('</li><li>') }
      [void]$html.Append((Format-Linha $it.texto))
      $anterior = $it.nivel
    }
    if ($anterior -eq 2) { [void]$html.Append('</li></ul>') }
    [void]$html.Append("</li></ul>`n")
    continue
  }

  if ($l -match '^>') {
    $partes = @()
    while ($i -lt $linhas.Count -and $linhas[$i] -match '^>\s?(.*)$') { $partes += $Matches[1]; $i++ }
    [void]$html.Append("<blockquote><p>$(Format-Linha ($partes -join ' '))</p></blockquote>`n")
    continue
  }

  # Parágrafo: junta as linhas até a próxima em branco ou o próximo bloco
  $partes = @($l.Trim()); $i++
  while ($i -lt $linhas.Count -and $linhas[$i] -notmatch $inicioDeBloco) { $partes += $linhas[$i].Trim(); $i++ }
  [void]$html.Append("<p>$(Format-Linha ($partes -join ' '))</p>`n")
}

# ── Página ──
$estilo = Get-Content (Join-Path $ferramenta 'estilo.css') -Raw -Encoding utf8
$tituloCss = $titulo -replace '\\', '\\' -replace '"', '\"'
$documento = @"
<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<title>$([Net.WebUtility]::HtmlEncode($titulo))</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,400;0,600;0,700;1,400&display=swap" rel="stylesheet">
<style>
$estilo
@page { @bottom-left { content: "$tituloCss"; } }
</style>
</head>
<body>
$($html.ToString())
</body>
</html>
"@
$htmlPath = Join-Path $saida 'resumo.html'
# UTF-8 sem BOM pelo .NET: funciona no PowerShell 5.1 e no 7 (o -Encoding utf8NoBOM só existe no 7)
[IO.File]::WriteAllText($htmlPath, $documento, [Text.UTF8Encoding]::new($false))

# ── PDF ──
$chrome = @(
  "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
  "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
) | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $chrome) { throw 'Chrome ou Edge não encontrado' }

# O Chrome escreve num caminho simples; o nome final (com espaços e travessão) é posto depois
$pdfTemp = Join-Path $saida 'resumo.pdf'
Remove-Item $pdfTemp -ErrorAction SilentlyContinue
$perfil = Join-Path $saida 'perfil'
Start-Process -FilePath $chrome -Wait -NoNewWindow -ArgumentList @(
  '--headless=new', '--disable-gpu', '--no-first-run', '--no-pdf-header-footer',
  "--user-data-dir=`"$perfil`"", '--virtual-time-budget=8000', '--run-all-compositor-stages-before-draw',
  "--print-to-pdf=`"$pdfTemp`"", "`"$(Get-Url $htmlPath)`"")
if (-not (Test-Path $pdfTemp)) { throw 'O Chrome não gerou o PDF' }

$pdf = [IO.Path]::ChangeExtension($fonte, '.pdf')
Move-Item $pdfTemp $pdf -Force
Write-Output "PDF: $pdf ($([math]::Round((Get-Item $pdf).Length / 1KB)) KB)"

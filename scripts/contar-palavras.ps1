# Homio Stones — palavras visíveis por seção
#
# Conta as palavras que a pessoa vê em cada seção do index.html: tira
# comentários, scripts e desenhos SVG e conta o que sobra. Serve para segurar
# a regra do texto curto (decisoes/texto-curto.md). Em 09/12/2026 a página foi
# de 519 para 207 palavras.
#
# Uso (PowerShell 7, de qualquer pasta):
#   pwsh scripts/contar-palavras.ps1                  # o index.html de agora
#   pwsh scripts/contar-palavras.ps1 -Antes 671bcb0   # comparado com um commit

param([string]$Antes)
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [Text.Encoding]::UTF8 # o git devolve UTF-8
$raiz = Split-Path $PSScriptRoot

# Seção da página → como achar a <section> dela
$secoes = [ordered]@{
  'Hero'          = 'class="hero"'
  'Desafio'       = 'id="desafio"'
  'Solução'       = 'id="solucao"'
  'Case'          = 'id="case-stonera"'
  'Benefícios'    = 'id="beneficios"'
  'Chamada final' = 'id="contato"'
}

function Get-Palavras([string]$html) {
  $h = [regex]::Replace($html, '(?s)<!--.*?-->', ' ')
  $h = [regex]::Replace($h, '(?s)<(script|style|svg)\b.*?</\1>', ' ')
  $contagem = [ordered]@{}
  foreach ($nome in $secoes.Keys) {
    $bloco = [regex]::Match($h, '(?s)<section[^>]*' + [regex]::Escape($secoes[$nome]) + '.*?</section>').Value
    $texto = [Net.WebUtility]::HtmlDecode([regex]::Replace($bloco, '<[^>]+>', ' '))
    # Palavra = pedaço com pelo menos uma letra ou um número (aspas e setas soltas não contam)
    $contagem[$nome] = @($texto -split '\s+' | Where-Object { $_ -match '[\p{L}\p{N}]' }).Count
  }
  $contagem
}

$agora = Get-Palavras (Get-Content (Join-Path $raiz 'index.html') -Raw -Encoding utf8)
$totalAgora = ($agora.Values | Measure-Object -Sum).Sum

if (-not $Antes) {
  foreach ($nome in $agora.Keys) { '{0,-14} {1,4}' -f $nome, $agora[$nome] }
  '{0,-14} {1,4}' -f 'TOTAL', $totalAgora
  return
}

$velho = Get-Palavras ((git -C $raiz show "${Antes}:index.html") -join "`n")
$totalVelho = ($velho.Values | Measure-Object -Sum).Sum
foreach ($nome in $agora.Keys) { '{0,-14} {1,4} -> {2,4}' -f $nome, $velho[$nome], $agora[$nome] }
'{0,-14} {1,4} -> {2,4}  ({3:+0;-0}%)' -f 'TOTAL', $totalVelho, $totalAgora, [math]::Round(($totalAgora - $totalVelho) / $totalVelho * 100)

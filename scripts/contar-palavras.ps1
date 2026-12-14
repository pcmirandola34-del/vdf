# Homio Stones — palavras visíveis por seção
#
# Conta as palavras que a pessoa vê em cada <section> do index.html: tira
# comentários, scripts e desenhos SVG e conta o que sobra. As seções são
# achadas no próprio HTML e ganham o nome do id (sem id, o da primeira classe,
# como "hero"), então a ferramenta continua valendo quando a página muda de
# estrutura. As respostas das dúvidas contam, mesmo fechadas. O cabeçalho e o
# rodapé ficam de fora.
#
# Serve para segurar a regra do texto curto (decisoes/texto-curto.md). Em
# 09/12/2026 a página foi de 519 para 207 palavras. A landing de 14/12/2026
# tem 708: a frase do hero e as respostas das dúvidas são texto corrido de
# propósito (decisoes/landing-homio-stones.md).
#
# Uso (de qualquer pasta; roda no PowerShell 7 e no Windows PowerShell 5.1):
#   pwsh scripts/contar-palavras.ps1                  # o index.html de agora
#   pwsh scripts/contar-palavras.ps1 -Antes 671bcb0   # comparado com um commit
#   powershell -File scripts/contar-palavras.ps1      # o mesmo, no 5.1
#
# Na comparação, seção que só existe de um lado aparece com um traço do outro.

param([string]$Antes)
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [Text.Encoding]::UTF8 # o git devolve UTF-8
$raiz = Split-Path $PSScriptRoot

# Palavras de cada <section>, na ordem da página: nome -> contagem
function Get-Palavras([string]$html) {
  $h = [regex]::Replace($html, '(?s)<!--.*?-->', ' ')
  $h = [regex]::Replace($h, '(?s)<(script|style|svg)\b.*?</\1>', ' ')
  $contagem = [ordered]@{}
  foreach ($m in [regex]::Matches($h, '(?s)<section\b([^>]*)>(.*?)</section>')) {
    $atributos = $m.Groups[1].Value
    $nome = [regex]::Match($atributos, '(?<![\w-])id="([^"]+)"').Groups[1].Value
    if (-not $nome) { $nome = [regex]::Match($atributos, '(?<![\w-])class="([^"\s]+)').Groups[1].Value }
    if (-not $nome) { $nome = "secao-$($contagem.Count + 1)" }
    $texto = [Net.WebUtility]::HtmlDecode([regex]::Replace($m.Groups[2].Value, '<[^>]+>', ' '))
    # Palavra = pedaço com pelo menos uma letra ou um número (aspas e setas soltas não contam)
    $contagem[$nome] = @($texto -split '\s+' | Where-Object { $_ -match '[\p{L}\p{N}]' }).Count
  }
  $contagem
}

function Get-Total($contagem) {
  $soma = 0
  foreach ($valor in $contagem.Values) { $soma += $valor }
  $soma
}

$agora = Get-Palavras (Get-Content (Join-Path $raiz 'index.html') -Raw -Encoding utf8)
$totalAgora = Get-Total $agora

if (-not $Antes) {
  foreach ($nome in $agora.Keys) { '{0,-14} {1,4}' -f $nome, $agora[$nome] }
  '{0,-14} {1,4}' -f 'TOTAL', $totalAgora
  return
}

$velho = Get-Palavras ((git -C $raiz show "${Antes}:index.html") -join "`n")
$totalVelho = Get-Total $velho
# Primeiro as seções de agora, na ordem da página; depois as que só existiam antes
$nomes = @($agora.Keys) + @($velho.Keys | Where-Object { -not $agora.Contains($_) })
foreach ($nome in $nomes) {
  $de = if ($velho.Contains($nome)) { $velho[$nome] } else { '-' }
  $para = if ($agora.Contains($nome)) { $agora[$nome] } else { '-' }
  '{0,-14} {1,4} -> {2,4}' -f $nome, $de, $para
}
$variacao = if ($totalVelho) { '  ({0:+0;-0}%)' -f [math]::Round(($totalAgora - $totalVelho) / $totalVelho * 100) } else { '' }
'{0,-14} {1,4} -> {2,4}{3}' -f 'TOTAL', $totalVelho, $totalAgora, $variacao

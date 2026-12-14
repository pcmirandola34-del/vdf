# Homio Stones — fotos das páginas de um PDF
#
# Transforma cada página de um PDF em PNG, para ver no papel o que a página
# imprime (o caso "imprimir" do casos.ps1 usa). Não instala nada: quem desenha
# é o leitor de PDF do próprio Windows 10 ou 11 (Windows.Data.Pdf).
#
# Roda no Windows PowerShell 5.1 (powershell.exe), que já vem no Windows; o
# PowerShell 7 não enxerga essa parte do sistema. De qualquer pasta:
#   powershell -NoProfile -ExecutionPolicy Bypass -File scripts/varrer/pdf-foto.ps1 ".tmp/varrer/impressao-claro.pdf"
#   ... -Largura 900        largura de cada foto, em pixels (padrão 900)
#   ... -Paginas 3          só as primeiras páginas (padrão: todas)
#
# As fotos saem ao lado do PDF, com o mesmo nome e "-p1.png", "-p2.png"...
# No fim, mostra uma linha com o caminho de cada uma.

param(
  [Parameter(Mandatory = $true)][string]$Pdf,
  [int]$Largura = 900,
  [int]$Paginas = 0
)
$ErrorActionPreference = 'Stop'

$arquivo = (Resolve-Path -LiteralPath $Pdf).Path
$pasta = Split-Path $arquivo
$nome = [IO.Path]::GetFileNameWithoutExtension($arquivo)

Add-Type -AssemblyName System.Runtime.WindowsRuntime
[void][Windows.Storage.StorageFile, Windows.Storage, ContentType = WindowsRuntime]
[void][Windows.Data.Pdf.PdfDocument, Windows.Data.Pdf, ContentType = WindowsRuntime]
[void][Windows.Storage.Streams.InMemoryRandomAccessStream, Windows.Storage.Streams, ContentType = WindowsRuntime]

# As chamadas do sistema são assíncronas: estas duas funções esperam o fim
$comoTarefa = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object {
  $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1'
} | Select-Object -First 1
$comoTarefaSemValor = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object {
  $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncAction'
} | Select-Object -First 1
function Esperar($operacao, [Type]$tipo) {
  $tarefa = $comoTarefa.MakeGenericMethod($tipo).Invoke($null, @($operacao))
  $tarefa.Wait() | Out-Null
  $tarefa.Result
}
function EsperarSemValor($acao) {
  $tarefa = $comoTarefaSemValor.Invoke($null, @($acao))
  $tarefa.Wait() | Out-Null
}

$origem = Esperar ([Windows.Storage.StorageFile]::GetFileFromPathAsync($arquivo)) ([Windows.Storage.StorageFile])
$documento = Esperar ([Windows.Data.Pdf.PdfDocument]::LoadFromFileAsync($origem)) ([Windows.Data.Pdf.PdfDocument])
$total = [int]$documento.PageCount
$ate = if ($Paginas -gt 0) { [Math]::Min($Paginas, $total) } else { $total }

for ($i = 0; $i -lt $ate; $i++) {
  $pagina = $documento.GetPage($i)
  $opcoes = New-Object Windows.Data.Pdf.PdfPageRenderOptions
  $opcoes.DestinationWidth = [uint32]$Largura
  $memoria = New-Object Windows.Storage.Streams.InMemoryRandomAccessStream
  EsperarSemValor ($pagina.RenderToStreamAsync($memoria, $opcoes))
  $leitura = [System.IO.WindowsRuntimeStreamExtensions]::AsStreamForRead($memoria.GetInputStreamAt(0))
  $destino = Join-Path $pasta "$nome-p$($i + 1).png"
  $saida = [IO.File]::Create($destino)
  $leitura.CopyTo($saida)
  $saida.Dispose(); $leitura.Dispose(); $memoria.Dispose(); $pagina.Dispose()
  Write-Output $destino
}
Write-Output "$ate de $total fotos de $nome.pdf"

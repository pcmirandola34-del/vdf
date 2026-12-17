// Reduz uma foto para a largura de uso na página e grava em WebP (ou JPEG), pelo Chrome.
//
// Para foto de verdade, como a pedra do topo: não corta margem nem mexe no
// enquadramento, só reduz a largura (em etapas de no máximo metade, para não
// serrilhar) e comprime. Para imagem da marca, com fundo transparente, use o
// reduzir-imagem.cjs, que sai em PNG.
//
// Uso (precisa do Chrome e de `npm install` em scripts/sonda/, que tem o puppeteer-core):
//   node scripts/marca/reduzir-foto.cjs <entrada.jpg|png> <saida.webp|jpg> <largura em px> [qualidade de 0 a 1]
//   node scripts/marca/reduzir-foto.cjs "../sitenovo-oficial/public/granito/pedra.jpg" assets/pedra/pedra-900.webp 900 0.72
//
// A qualidade padrão é 0.72. Mostra o tamanho final e quantos KB tem o arquivo.

const fs = require('fs');
const path = require('path');
const puppeteer = require(path.join(__dirname, '..', 'sonda', 'node_modules', 'puppeteer-core'));

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';

(async () => {
  const [entrada, saida, larguraTexto, qualidadeTexto] = process.argv.slice(2);
  const largura = parseInt(larguraTexto, 10);
  const qualidade = parseFloat(qualidadeTexto || '0.72');
  if (!entrada || !saida || !largura) {
    console.error('uso: node scripts/marca/reduzir-foto.cjs <entrada> <saida.webp|jpg> <largura> [qualidade]');
    process.exit(1);
  }
  const tipoEntrada = /\.png$/i.test(entrada) ? 'image/png' : /\.webp$/i.test(entrada) ? 'image/webp' : 'image/jpeg';
  const tipoSaida = /\.jpe?g$/i.test(saida) ? 'image/jpeg' : 'image/webp';
  const dados = `data:${tipoEntrada};base64,${fs.readFileSync(entrada).toString('base64')}`;

  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true });
  const page = await browser.newPage();
  const resultado = await page.evaluate(async (dados, largura, tipoSaida, qualidade) => {
    const img = new Image();
    img.src = dados;
    await img.decode();

    let atual = document.createElement('canvas');
    atual.width = img.naturalWidth;
    atual.height = img.naturalHeight;
    atual.getContext('2d').drawImage(img, 0, 0);
    // Não amplia: foto menor que o pedido sai do tamanho que tem
    const alvo = Math.min(largura, img.naturalWidth);
    while (atual.width / 2 > alvo) {
      const prox = document.createElement('canvas');
      prox.width = Math.round(atual.width / 2);
      prox.height = Math.round(atual.height / 2);
      const pg = prox.getContext('2d');
      pg.imageSmoothingQuality = 'high';
      pg.drawImage(atual, 0, 0, prox.width, prox.height);
      atual = prox;
    }
    const fim = document.createElement('canvas');
    fim.width = alvo;
    fim.height = Math.round(atual.height * (alvo / atual.width));
    const fg = fim.getContext('2d');
    fg.imageSmoothingQuality = 'high';
    fg.drawImage(atual, 0, 0, fim.width, fim.height);
    return { url: fim.toDataURL(tipoSaida, qualidade), largura: fim.width, altura: fim.height, de: [img.naturalWidth, img.naturalHeight] };
  }, dados, largura, tipoSaida, qualidade);
  await browser.close();

  fs.mkdirSync(path.dirname(saida), { recursive: true });
  const buf = Buffer.from(resultado.url.split(',')[1], 'base64');
  fs.writeFileSync(saida, buf);
  console.log(`${saida}: ${resultado.largura} × ${resultado.altura} px, ${(buf.length / 1024).toFixed(1)} KB (de ${resultado.de.join(' × ')} px, qualidade ${qualidade})`);
})().catch((e) => { console.error(e); process.exit(1); });

// Reduz uma imagem da marca para o tamanho de uso na página, pelo Chrome.
//
// Corta a margem transparente em volta (os PNGs da identidade da Homio têm
// 1080 px com o símbolo no meio) e reduz até a altura pedida, em etapas de no
// máximo metade, para o traço não serrilhar. Sai sempre PNG.
//
// Uso (precisa do Chrome e de `npm install` em scripts/sonda/, que tem o puppeteer-core):
//   node scripts/marca/reduzir-imagem.cjs <entrada.png> <saida.png> <altura em px> [margem em px] [--quadrado] [--sem-corte] [--fundo=#ffffff]
//   --quadrado: a saída fica quadrada (largura = altura), com o desenho centrado. Para o ícone da aba.
//   --sem-corte: deixa a margem transparente como está (os logos da prévia do cabeçalho da Homio
//     têm de ocupar o mesmo lugar que no site dela: assets/marca/homio-logo*.png, 84 px de altura).
//   --fundo=<cor>: pinta atrás do desenho. O iPhone põe preto no que é transparente no
//     ícone da tela de início (assets/marca/icone-celular.png).
//   node scripts/marca/reduzir-imagem.cjs "assets/Homio - Nova Id Visual/PNG/Símbolo-png/símbolo-principal.png" assets/marca/icone-celular.png 180 34 --quadrado --fundo=#ffffff
//
// Mostra o tamanho final e quantos KB tem o arquivo.

const fs = require('fs');
const path = require('path');
const puppeteer = require(path.join(__dirname, '..', 'sonda', 'node_modules', 'puppeteer-core'));

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';

(async () => {
  const quadrado = process.argv.includes('--quadrado');
  const semCorte = process.argv.includes('--sem-corte');
  const fundo = (process.argv.find((a) => a.startsWith('--fundo=')) || '').slice('--fundo='.length);
  const [entrada, saida, alturaTexto, margemTexto] = process.argv.slice(2).filter((a) => !a.startsWith('--'));
  const altura = parseInt(alturaTexto, 10);
  const margem = parseInt(margemTexto || '0', 10);
  if (!entrada || !saida || !altura) {
    console.error('uso: node scripts/marca/reduzir-imagem.cjs <entrada.png> <saida.png> <altura> [margem]');
    process.exit(1);
  }
  const tipo = /\.jpe?g$/i.test(entrada) ? 'image/jpeg' : 'image/png';
  const dados = `data:${tipo};base64,${fs.readFileSync(entrada).toString('base64')}`;

  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true });
  const page = await browser.newPage();
  const resultado = await page.evaluate(async (dados, altura, margem, quadrado, semCorte, fundo) => {
    const img = new Image();
    img.src = dados;
    await img.decode();

    // 1. Onde a imagem tem tinta (alfa acima de 8)
    const c = document.createElement('canvas');
    c.width = img.naturalWidth;
    c.height = img.naturalHeight;
    const g = c.getContext('2d');
    g.drawImage(img, 0, 0);
    const px = g.getImageData(0, 0, c.width, c.height).data;
    let x0 = c.width, y0 = c.height, x1 = -1, y1 = -1;
    for (let y = 0; y < c.height; y++) {
      for (let x = 0; x < c.width; x++) {
        if (px[(y * c.width + x) * 4 + 3] > 8) {
          if (x < x0) x0 = x;
          if (x > x1) x1 = x;
          if (y < y0) y0 = y;
          if (y > y1) y1 = y;
        }
      }
    }
    if (x1 < 0 || semCorte) { x0 = 0; y0 = 0; x1 = c.width - 1; y1 = c.height - 1; }
    const cw = x1 - x0 + 1;
    const ch = y1 - y0 + 1;

    // 2. Reduz em etapas de no máximo metade
    let atual = document.createElement('canvas');
    atual.width = cw;
    atual.height = ch;
    atual.getContext('2d').drawImage(c, x0, y0, cw, ch, 0, 0, cw, ch);
    const alturaUtil = altura - margem * 2;
    while (atual.height / 2 > alturaUtil) {
      const prox = document.createElement('canvas');
      prox.width = Math.round(atual.width / 2);
      prox.height = Math.round(atual.height / 2);
      const pg = prox.getContext('2d');
      pg.imageSmoothingQuality = 'high';
      pg.drawImage(atual, 0, 0, prox.width, prox.height);
      atual = prox;
    }
    // No quadrado, o lado maior do desenho cabe na altura útil
    const escala = quadrado ? alturaUtil / Math.max(atual.width, atual.height) : alturaUtil / atual.height;
    const dw = Math.round(atual.width * escala);
    const dh = Math.round(atual.height * escala);
    const largura = quadrado ? altura : dw + margem * 2;
    const fim = document.createElement('canvas');
    fim.width = largura;
    fim.height = altura;
    const fg = fim.getContext('2d');
    fg.imageSmoothingQuality = 'high';
    if (fundo) { fg.fillStyle = fundo; fg.fillRect(0, 0, largura, altura); }
    fg.drawImage(atual, (largura - dw) / 2, (altura - dh) / 2, dw, dh);
    return { url: fim.toDataURL('image/png'), largura, altura, corte: [x0, y0, cw, ch] };
  }, dados, altura, margem, quadrado, semCorte, fundo);
  await browser.close();

  fs.mkdirSync(path.dirname(saida), { recursive: true });
  const buf = Buffer.from(resultado.url.split(',')[1], 'base64');
  fs.writeFileSync(saida, buf);
  console.log(`${saida}: ${resultado.largura} × ${resultado.altura} px, ${(buf.length / 1024).toFixed(1)} KB (recorte ${resultado.corte.join(', ')})`);
})();

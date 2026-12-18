// Os desenhos das quinze fichas de Resultados (pedido de 18/12/2026: "uma arte
// visual ux e profissional pra cada cubinho de resultados").
//
// Os desenhos são escritos em fichas.cjs, com as peças de pecas.cjs, e este
// programa os grava no index.html, um <svg class="desenho"> por ficha. O
// index.html continua inteiro e sem build: isto só serve para redesenhar.
// Mudou um desenho: mudar em fichas.cjs e rodar de novo. Não editar o <svg> das
// fichas à mão no index.html: a próxima rodada desfaz.
//
// Precisa do Chrome e de `npm install` em scripts/sonda/ (puppeteer-core), menos
// para gravar e conferir. Rodar de qualquer pasta:
//
//   node scripts/desenhos/desenhos.cjs               grava os desenhos no index.html
//   node scripts/desenhos/desenhos.cjs --conferir    diz se o index.html está em dia (sai com 1 se não)
//   node scripts/desenhos/desenhos.cjs --galeria [largura da ficha] [ampliação]
//                                                    todos lado a lado, numa foto (padrão 374 px, 1x)
//   node scripts/desenhos/desenhos.cjs --foto <n> [ampliação] [largura]
//                                                    um só, de perto (n de 1 a 15; padrão 3x, 374 px)
//   node scripts/desenhos/desenhos.cjs --tira <de>-<até> [ampliação] [largura]
//                                                    só os desenhos, sem o texto das fichas, de três em
//                                                    três (padrão 2x, 374 px)
//   node scripts/desenhos/desenhos.cjs --medir       refaz medidas.json (a largura das letras da
//                                                    Montserrat, que as etiquetas usam para caber)
// Com --ingles no fim, a galeria, a foto e a tira saem com os rótulos em inglês,
// como em /en/stones (o arquivo ganha "-en" no nome).
//
// A galeria e as fotos saem em .tmp/desenhos/ e usam o que está em fichas.cjs,
// gravado ou não no index.html. Os rótulos dos desenhos (PT e EN) vão para o
// pacote do site por scripts/site-novo/textos.cjs, que os lê daqui.

const fs = require('fs');
const path = require('path');
const http = require('http');

const RAIZ = path.resolve(__dirname, '..', '..');
const SAIDA = path.join(RAIZ, '.tmp', 'desenhos');
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const PORTA = 5597;
const INDEX = path.join(RAIZ, 'index.html');

const dormir = (ms) => new Promise((r) => setTimeout(r, ms));
const puppeteer = () => require(require.resolve('puppeteer-core', { paths: [path.join(__dirname, '..', 'sonda')] }));

const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
function servidor() {
  return new Promise((ok) => {
    const s = http.createServer((req, res) => {
      let p = decodeURIComponent(req.url.split('?')[0]);
      if (p === '/') p = '/index.html';
      const arquivo = path.resolve(RAIZ, '.' + p);
      if (!arquivo.startsWith(RAIZ) || !fs.existsSync(arquivo) || fs.statSync(arquivo).isDirectory()) { res.writeHead(404); res.end(); return; }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(arquivo)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
      fs.createReadStream(arquivo).pipe(res);
    });
    s.listen(PORTA, '127.0.0.1', () => ok(s));
  });
}

/* ── Gravar no index.html ────────────────────────────────────────── */

// Cada ficha tem um <svg class="desenho"> numa linha só, logo depois do <li>
const DESENHO = /(<li class="ficha">\s*)<svg class="desenho"[^\n]*<\/svg>/g;

function montar() {
  const { desenhos } = require('./fichas.cjs');
  const antes = fs.readFileSync(INDEX, 'utf8');
  let n = 0;
  const depois = antes.replace(DESENHO, (_, abre) => abre + desenhos()[n++]);
  if (n !== desenhos().length) throw new Error(`O index.html tem ${n} fichas e fichas.cjs tem ${desenhos().length} desenhos.`);
  return { antes, depois };
}

/* ── Galeria e fotos ─────────────────────────────────────────────── */

const INGLES = process.argv.includes('--ingles');

// Troca cada rótulo pelo inglês dele. O desenho é o mesmo: só a letra muda
function emIngles(svg) {
  const { rotulos } = require('./fichas.cjs');
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const ingles = new Map(rotulos().map(([pt, en]) => [esc(pt), esc(en)]));
  return svg.replace(/(<text\b[^>]*>)([^<]*)(<\/text>)/g, (_, abre, texto, fecha) => {
    if (!ingles.has(texto)) throw new Error(`Rótulo sem inglês: ${texto}`);
    return abre + ingles.get(texto) + fecha;
  });
}

function paginaDaGaleria(largura, quais, soDesenhos) {
  const { desenhos } = require('./fichas.cjs');
  const index = fs.readFileSync(INDEX, 'utf8');
  const fichas = [...index.matchAll(/<li class="ficha">[\s\S]*?<\/li>/g)].map((m) => m[0]);
  const itens = desenhos().map((svg, i) => (fichas[i] || '<li class="ficha"><svg class="desenho"></svg></li>')
    .replace(/<svg class="desenho"[^\n]*<\/svg>/, () => (INGLES ? emIngles(svg) : svg))
    .replace('<li class="ficha">', `<li class="ficha vista" data-n="${i + 1}">`))
    .filter((_, i) => !quais || quais.includes(i + 1))
    .map((item) => (soDesenhos ? item.replace(/<h3>[\s\S]*<\/p>/, '') : item));
  return `<!DOCTYPE html>
<html lang="pt-BR" class="js">
<head>
<meta charset="utf-8" />
<base href="/" />
<!-- Sem ícone: o navegador não pede o /favicon.ico, que aqui não existe -->
<link rel="icon" href="data:," />
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
<link rel="stylesheet" href="tema/tema.css" />
<link rel="stylesheet" href="css/style.css" />
<link rel="stylesheet" href="interface/interface.css" />
<style>
  body { display: block; min-height: 0; padding: 32px; }
  .galeria { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(${quais && !soDesenhos ? 1 : 3}, ${largura}px); gap: ${soDesenhos ? '24px' : '44px 34px'}; }
  .galeria .ficha { display: block; grid-row: auto; }
  /* Tudo já montado, sem esperar a entrada */
  .galeria * { transition: none !important; }
</style>
</head>
<body>
<ul class="galeria">
${itens.join('\n')}
</ul>
</body>
</html>
`;
}

async function fotografar(nome, html, ampliar, larguraDaJanela) {
  fs.mkdirSync(SAIDA, { recursive: true });
  const arquivoHtml = path.join(SAIDA, `${nome}.html`);
  fs.writeFileSync(arquivoHtml, html);
  const srv = await servidor();
  const browser = await puppeteer().launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox', '--hide-scrollbars'] });
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: larguraDaJanela, height: 900, deviceScaleFactor: ampliar });
    const erros = [];
    page.on('pageerror', (e) => erros.push(String(e)));
    page.on('console', (m) => { if (m.type() === 'error') erros.push(m.text()); });
    await page.goto(`http://127.0.0.1:${PORTA}/.tmp/desenhos/${nome}.html`, { waitUntil: 'networkidle0' });
    await page.evaluate(() => document.fonts.ready);
    await dormir(400);
    const foto = path.join(SAIDA, `${nome}.png`);
    await page.screenshot({ path: foto, fullPage: true });
    console.log(foto);
    if (erros.length) console.log('Erros na página:\n  ' + erros.join('\n  '));
  } finally {
    await browser.close();
    srv.close();
  }
}

/* ── A largura das letras ────────────────────────────────────────── */

async function medir() {
  const letras = [];
  for (let c = 32; c < 127; c++) letras.push(String.fromCharCode(c));
  letras.push(...'áàâãäéêèíóôõöúüçÁÀÂÃÉÊÍÓÔÕÚÜÇñÑ·•€£²°ªº×–✓→↑↓…');
  const pesos = [500, 600, 700, 800];
  const browser = await puppeteer().launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] });
  try {
    const page = await browser.newPage();
    await page.setContent(`<!DOCTYPE html><html><head><link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600;700;800&display=swap" rel="stylesheet" /></head><body></body></html>`, { waitUntil: 'networkidle0' });
    const medidas = await page.evaluate(async (letras, pesos) => {
      const saida = {};
      const tela = document.createElement('canvas').getContext('2d');
      for (const peso of pesos) {
        await document.fonts.load(`${peso} 100px Montserrat`, 'aáç€');
        if (!document.fonts.check(`${peso} 100px Montserrat`)) throw new Error('A Montserrat não carregou (peso ' + peso + ').');
        tela.font = `${peso} 100px Montserrat`;
        saida[peso] = {};
        for (const l of letras) saida[peso][l] = Math.round(tela.measureText(l).width * 10) / 1000;
      }
      return saida;
    }, letras, pesos);
    fs.writeFileSync(path.join(__dirname, 'medidas.json'), JSON.stringify(medidas) + '\n');
    console.log(`medidas.json: ${letras.length} letras em ${pesos.length} pesos.`);
  } finally {
    await browser.close();
  }
}

/* ── Linha de comando ────────────────────────────────────────────── */

(async () => {
  const [modo, a, b, c] = process.argv.slice(2).filter((p) => p !== '--ingles');
  const en = INGLES ? '-en' : '';
  try {
    if (modo === '--medir') {
      await medir();
    } else if (modo === '--galeria') {
      const largura = Number(a) || 374;
      await fotografar(`galeria-${largura}${en}`, paginaDaGaleria(largura), Number(b) || 1, largura * 3 + 34 * 2 + 64);
    } else if (modo === '--foto') {
      const n = Number(a);
      if (!(n >= 1 && n <= 15)) throw new Error('Uso: --foto <n de 1 a 15> [ampliação] [largura]');
      const largura = Number(c) || 374;
      await fotografar(`ficha-${n}${en}`, paginaDaGaleria(largura, [n]), Number(b) || 3, largura + 64);
    } else if (modo === '--tira') {
      const [de, ate] = String(a).split('-').map(Number);
      if (!(de >= 1 && ate <= 15 && de <= ate)) throw new Error('Uso: --tira <de>-<até> [ampliação] [largura]');
      const largura = Number(c) || 374;
      const quais = Array.from({ length: ate - de + 1 }, (_, i) => de + i);
      await fotografar(`tira-${de}-${ate}${en}`, paginaDaGaleria(largura, quais, true), Number(b) || 2, largura * 3 + 24 * 2 + 64);
    } else if (modo === '--conferir') {
      const { antes, depois } = montar();
      if (antes !== depois) { console.log('Os desenhos do index.html não estão em dia. Rodar: node scripts/desenhos/desenhos.cjs'); process.exitCode = 1; }
      else console.log('Desenhos em dia.');
    } else if (!modo) {
      const { antes, depois } = montar();
      if (antes === depois) console.log('Nada a gravar: os desenhos do index.html já estão em dia.');
      else { fs.writeFileSync(INDEX, depois); console.log('Desenhos gravados no index.html.'); }
    } else {
      throw new Error('Modo desconhecido: ' + modo + '. Ver o começo deste arquivo.');
    }
  } catch (erro) {
    console.error(erro.message);
    process.exitCode = 1;
  }
})();

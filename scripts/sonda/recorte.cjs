// Precisa do Chrome instalado e de `npm install` dentro de scripts/sonda/ (puppeteer-core).
// Rodar a partir de qualquer pasta: node scripts/sonda/recorte.cjs
//
// Recorte da Homio Stones: abre a página por um servidor local, rola até um
// elemento e fotografa só ele, ampliado, para olhar um detalhe de perto (a
// pilha de chapas do topo, o desenho do catálogo único, um cartão).
//
// Uso: node recorte.cjs <seletor> [nome] [largura] [tema] [ampliação] [espera em ms] [folga em px] [altura da janela]
//   node recorte.cjs ".bundle" bundle 1440 claro 2 4000
//   node recorte.cjs ".unico" unico 390 claro 3
//   node recorte.cjs "#diferenciais" diferenciais 1440 claro 1 3500 0 2600
// A espera é o tempo entre a página ficar pronta e a foto (padrão 3500 ms,
// para as entradas terminarem). A folga é quanto sobra em volta do elemento.
// O recorte não passa da janela: para um elemento alto, aumente a altura dela.
// Com --pairar=<seletor> em qualquer posição, o mouse para em cima desse
// elemento antes da foto (o efeito de passar o mouse):
//   node recorte.cjs ".vitrine" pairar 1440 claro 1 4500 0 1500 --pairar=".ficha:nth-child(2)"
// Fotos em <projeto>/.tmp/recorte/.

const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');
const http = require('http');

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const RAIZ = path.resolve(__dirname, '..', '..'); // a pasta do projeto, mesmo com espaço no caminho
const SAIDA = path.join(RAIZ, '.tmp', 'recorte');
const PORTA = 5594;
fs.mkdirSync(SAIDA, { recursive: true });

const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png',
  '.webp': 'image/webp', '.jpg': 'image/jpeg', '.ttf': 'font/ttf', '.svg': 'image/svg+xml', '.json': 'application/json',
  '.ico': 'image/x-icon' };
function servidor() {
  return new Promise((ok) => {
    const s = http.createServer((req, res) => {
      let p = decodeURIComponent(req.url.split('?')[0]);
      if (p === '/') p = '/index.html';
      const arquivo = path.resolve(RAIZ, '.' + p);
      if (!arquivo.startsWith(path.resolve(RAIZ)) || !fs.existsSync(arquivo) || fs.statSync(arquivo).isDirectory()) {
        res.writeHead(404); res.end('nao encontrado'); return;
      }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(arquivo)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
      fs.createReadStream(arquivo).pipe(res);
    });
    s.listen(PORTA, '127.0.0.1', () => ok(s));
  });
}

const dormir = (ms) => new Promise((r) => setTimeout(r, ms));
const args = process.argv.slice(2);
const pairar = (args.find((a) => a.startsWith('--pairar=')) || '').slice('--pairar='.length);
const [seletor, nome = 'recorte', largura = '1440', tema = 'claro', ampliar = '2', espera = '3500', folga = '24', altura = ''] = args.filter((a) => !a.startsWith('--pairar='));
if (!seletor) { console.log('Uso: node recorte.cjs <seletor> [nome] [largura] [tema] [ampliação] [espera em ms] [folga em px] [altura da janela]'); process.exit(1); }

(async () => {
  const srv = await servidor();
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox', '--hide-scrollbars'] });
  try {
    const page = await browser.newPage();
    const L = Number(largura);
    await page.setViewport({ width: L, height: Number(altura) || (L < 700 ? 842 : 900), deviceScaleFactor: Number(ampliar) });
    await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: tema === 'escuro' ? 'dark' : 'light' }]);
    const erros = [];
    page.on('pageerror', (e) => erros.push(String(e)));
    page.on('console', (m) => { if (m.type() === 'error') erros.push(m.text()); });
    await page.goto(`http://127.0.0.1:${PORTA}/index.html`, { waitUntil: 'load' });
    // Laço próprio: o waitForFunction do puppeteer-core 23 não enxerga o estado da página aqui
    for (let t0 = Date.now(); Date.now() - t0 < 15000;) {
      if (await page.evaluate(() => !!window.homioPronto && document.documentElement.classList.contains('pronto'))) break;
      await dormir(150);
    }
    const achou = await page.evaluate((s) => {
      const el = document.querySelector(s);
      if (!el) return false;
      const r = el.getBoundingClientRect();
      // Põe o elemento no meio da janela (sem animação) para as revelações dispararem
      window.scrollTo(0, Math.max(0, r.top + window.scrollY - (window.innerHeight - r.height) / 2));
      return true;
    }, seletor);
    if (!achou) { console.log('Elemento não encontrado: ' + seletor); process.exitCode = 1; return; }
    await dormir(Number(espera));
    if (pairar) {
      if (!(await page.$(pairar))) { console.log('Elemento para o mouse não encontrado: ' + pairar); process.exitCode = 1; return; }
      await page.hover(pairar);
      await dormir(900); // as transições de passar o mouse terminarem
    }
    // Recorte dentro da janela (captureBeyondViewport: false): a foto "além da
    // janela" do Chrome refaz a pintura e perde o que é 3D ou está animando.
    // O que passar da altura da janela fica de fora. As medidas do recorte são
    // contadas do começo da página (o puppeteer cruza o recorte com a janela).
    const caixa = await page.evaluate((s, f) => {
      const r = document.querySelector(s).getBoundingClientRect();
      const x = Math.max(0, r.left - f);
      const cima = Math.max(0, r.top - f);                       // dentro da janela
      const baixo = Math.min(window.innerHeight, r.bottom + f);
      return {
        x, y: cima + window.scrollY,
        width: Math.min(document.documentElement.clientWidth - x, r.width + f * 2),
        height: baixo - cima,
      };
    }, seletor, Number(folga));
    if (caixa.width < 1 || caixa.height < 1) {
      console.log('O elemento ficou fora da janela: ' + JSON.stringify(caixa));
      process.exitCode = 1;
      return;
    }
    const arquivo = path.join(SAIDA, `${nome}-${largura}-${tema}.png`);
    await page.screenshot({ path: arquivo, clip: caixa, captureBeyondViewport: false });
    console.log(`${arquivo}  (${Math.round(caixa.width)} x ${Math.round(caixa.height)} px, ampliado ${ampliar}x)`);
    if (erros.length) console.log('erros de console: ' + erros.join(' | '));
  } finally {
    await browser.close();
    srv.close();
  }
})();

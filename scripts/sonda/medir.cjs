// Precisa do Chrome instalado e de `npm install` dentro de scripts/sonda/ (puppeteer-core).
// Rodar a partir de qualquer pasta: node scripts/sonda/medir.cjs
//
// Medida avulsa da Homio Stones: abre a página por um servidor local, numa
// largura e num tema, espera ficar pronta e imprime o resultado de uma conta
// feita dentro dela (largura de um texto, cor calculada, posição de um bloco).
//
// Uso: node medir.cjs <largura[xaltura]> <tema> <conta ou arquivo .js> [espera em ms]
//   node medir.cjs 1440 claro "document.querySelector('.titulo').offsetWidth"
//   node medir.cjs 390x842 escuro scripts/sonda/minha-conta.js 4000
// A conta é o corpo de uma função: pode ter várias linhas e um `return`; se
// for uma expressão só, o `return` é posto sozinho. Pode usar `await`.
// Várias larguras de uma vez: separe por vírgula (1440,1024,390).
// Um "c" no fim da medida emula celular (tela de toque, sem barra de rolagem
// clássica): 390c ou 390x844c.

const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');
const http = require('http');

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const RAIZ = path.resolve(__dirname, '..', '..'); // a pasta do projeto, mesmo com espaço no caminho
const PORTA = 5595;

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
const [larguras = '1440', tema = 'claro', conta, espera = '2500'] = process.argv.slice(2);
if (!conta) { console.log('Uso: node medir.cjs <largura[xaltura]> <tema> <conta ou arquivo .js> [espera em ms]'); process.exit(1); }
let corpo = fs.existsSync(conta) && conta.endsWith('.js') ? fs.readFileSync(conta, 'utf8') : conta;
if (!/\breturn\b/.test(corpo)) corpo = 'return (' + corpo.trim().replace(/;$/, '') + ');';

(async () => {
  const srv = await servidor();
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, ignoreDefaultArgs: ['--hide-scrollbars'] });
  try {
    for (const medida of larguras.split(',')) {
      const celular = /c$/.test(medida);
      const [L, A] = medida.replace(/c$/, '').split('x').map(Number);
      const page = await browser.newPage();
      const erros = [];
      page.on('pageerror', (e) => erros.push('[pageerror] ' + e.message));
      page.on('console', (m) => { if (m.type() === 'error') erros.push('[console] ' + m.text()); });
      await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: tema === 'escuro' ? 'dark' : 'light' }]);
      await page.setViewport({ width: L, height: A || (L <= 520 ? Math.round(L * 2.16) : 900), deviceScaleFactor: 1, isMobile: celular, hasTouch: celular });
      await page.goto(`http://127.0.0.1:${PORTA}/index.html`, { waitUntil: 'load' });
      // Laço próprio: o waitForFunction do puppeteer-core 23 não enxerga o estado da página aqui
      for (let t0 = Date.now(); Date.now() - t0 < 15000;) {
        if (await page.evaluate(() => !!window.homioPronto && document.documentElement.classList.contains('pronto'))) break;
        await dormir(150);
      }
      await dormir(Number(espera));
      const resultado = await page.evaluate(`(async () => { ${corpo} })()`);
      console.log(`--- ${medida} ${tema}`);
      console.log(typeof resultado === 'string' ? resultado : JSON.stringify(resultado, null, 2));
      if (erros.length) console.log('erros: ' + erros.join(' | '));
      await page.close();
    }
  } finally {
    await browser.close();
    srv.close();
  }
})().catch((e) => { console.error(e); process.exit(1); });

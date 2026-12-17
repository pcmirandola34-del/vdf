// Precisa do Chrome instalado e de `npm install` dentro de scripts/sonda/ (puppeteer-core).
// Rodar a partir de qualquer pasta: node scripts/sonda/sonda.cjs
//
// Sonda da Homio Stones: abre a página por um servidor local (como o Live
// Server), em várias larguras e nos dois temas, rola tudo, fotografa cada
// seção, abre o menu do celular e uma dúvida, e mede transbordo, texto
// cortado e erros de console.
//
// Uso: node sonda.cjs [larguras separadas por vírgula] [temas separados por vírgula]
//   node sonda.cjs 1440,390 claro,escuro
// Fotos e relatório em <projeto>/.tmp/sonda/.

const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');
const http = require('http');

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const RAIZ = path.resolve(__dirname, '..', '..'); // a pasta do projeto, mesmo com espaço no caminho
const SAIDA = path.join(RAIZ, '.tmp', 'sonda');
const PORTA = 5591;
fs.mkdirSync(SAIDA, { recursive: true });

const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png',
  '.webp': 'image/webp', '.jpg': 'image/jpeg', '.ttf': 'font/ttf', '.svg': 'image/svg+xml', '.json': 'application/json',
  '.mp4': 'video/mp4', '.ico': 'image/x-icon' };
function servidor() {
  return new Promise((ok) => {
    const s = http.createServer((req, res) => {
      let p = decodeURIComponent(req.url.split('?')[0]);
      if (p === '/') p = '/index.html';
      // path.resolve nos dois lados: no Windows o join troca as barras e a comparação com a raiz falharia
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
const larguras = (process.argv[2] || '1440,390').split(',').map(Number);
const temas = (process.argv[3] || 'claro,escuro').split(',');
// As âncoras da página, na ordem (o topo é fotografado antes, sem rolar)
const SECOES = ['plataforma', 'diferenciais', 'depoimento', 'estrutura', 'resultados', 'duvidas', 'agendar'];

async function esperarPronto(page) {
  // Laço próprio: o waitForFunction do puppeteer-core 23 não enxergou o estado da página aqui
  const t0 = Date.now();
  for (;;) {
    const pronto = await page.evaluate(() => !!window.homioPronto && document.documentElement.classList.contains('pronto'));
    if (pronto) return;
    if (Date.now() - t0 > 15000) {
      const estado = await page.evaluate(() => ({ pronto: !!window.homioPronto, html: document.documentElement.className, fontes: document.fonts.status }));
      throw new Error('A página não ficou pronta: ' + JSON.stringify(estado));
    }
    await dormir(150);
  }
}

// Rola a página inteira devagar, para tudo aparecer, e volta ao topo
async function rolarTudo(page) {
  await page.evaluate(async () => {
    const dormir = (ms) => new Promise((r) => setTimeout(r, ms));
    const passo = Math.round(window.innerHeight * 0.5);
    for (let y = 0; y < document.documentElement.scrollHeight; y += passo) { window.scrollTo(0, y); await dormir(160); }
    window.scrollTo(0, document.documentElement.scrollHeight); await dormir(300);
  });
}

// Medidas de defeito: transbordo da página, elementos fora da janela, texto cortado
async function medir(page) {
  return page.evaluate(() => {
    const raiz = document.documentElement;
    const L = raiz.clientWidth;
    const fora = [];
    const cortado = [];
    const desc = (el) => {
      const cls = (el.className && typeof el.className === 'string') ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : '';
      return el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + cls;
    };
    for (const el of document.querySelectorAll('body *')) {
      if (['SCRIPT', 'STYLE', 'CANVAS'].includes(el.tagName)) continue;
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden' || cs.position === 'fixed') continue;
      // Texto só para leitor de tela: é cortado de propósito
      if (el.classList.contains('visualmente-oculto') || cs.clipPath === 'inset(50%)') continue;
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) continue;
      // As fichas da seção Resultados passam de lado dentro da janela, que as corta: de propósito
      if (!el.closest('.ficha, .fichas') && (r.right > L + 1 || r.left < -1)) fora.push(`${desc(el)}: esq ${Math.round(r.left)} dir ${Math.round(r.right)} (janela ${L})`);
      // Texto cortado: o elemento tem texto direto e o conteúdo é maior que a caixa, com overflow escondido
      const temTexto = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
      if (temTexto && (el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 2) && cs.overflow !== 'visible') {
        cortado.push(`${desc(el)}: ${el.scrollWidth}x${el.scrollHeight} em ${el.clientWidth}x${el.clientHeight}`);
      }
    }
    return {
      larguraPagina: raiz.scrollWidth, larguraJanela: L, alturaPagina: raiz.scrollHeight,
      transborda: raiz.scrollWidth > L,
      fora: fora.slice(0, 30), cortado: cortado.slice(0, 30),
    };
  });
}

(async () => {
  const srv = await servidor();
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, ignoreDefaultArgs: ['--hide-scrollbars'],
    args: ['--window-size=1440,900', '--no-first-run'] });
  const relatorio = [];
  for (const largura of larguras) {
    for (const tema of temas) {
      const celular = largura <= 520;
      const altura = celular ? Math.round(largura * 2.16) : largura <= 1024 ? 1024 : 900;
      const page = await browser.newPage();
      const erros = [];
      page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) erros.push(`[${m.type()}] ${m.text()}`); });
      page.on('pageerror', (e) => erros.push('[pageerror] ' + e.message));
      page.on('requestfailed', (r) => erros.push('[requestfailed] ' + r.url() + ' ' + (r.failure() || {}).errorText));
      await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: tema === 'escuro' ? 'dark' : 'light' }]);
      await page.setViewport({ width: largura, height: altura, deviceScaleFactor: 1, isMobile: celular, hasTouch: celular });
      await page.goto(`http://127.0.0.1:${PORTA}/index.html`, { waitUntil: 'load' });
      await esperarPronto(page);
      await dormir(2200);
      const nome = `${largura}-${tema}`;
      await page.screenshot({ path: path.join(SAIDA, `${nome}-0-hero.png`) });
      await rolarTudo(page);
      for (const id of SECOES) {
        await page.evaluate((id) => {
          const el = document.getElementById(id);
          const h = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--cabecalho')); // até onde vai o cabeçalho
          window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - h);
        }, id);
        await dormir(1800);
        await page.screenshot({ path: path.join(SAIDA, `${nome}-${SECOES.indexOf(id) + 1}-${id}.png`) });
      }
      // Fim da página
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
      await dormir(900);
      await page.screenshot({ path: path.join(SAIDA, `${nome}-${SECOES.length + 1}-fim.png`) });
      const medidas = await medir(page);
      // O painel do cabeçalho no celular (a prévia do da Homio): no alto da página e já rolada
      if (largura < 1024) {
        for (const [y, sufixo] of [[0, 'menu-no-topo'], [900, 'menu']]) {
          await page.evaluate((y) => window.scrollTo(0, y), y);
          await dormir(700);
          await page.click('.cabecalho__abrir');
          await dormir(900);
          await page.screenshot({ path: path.join(SAIDA, `${nome}-${SECOES.length + 2}-${sufixo}.png`) });
          await page.keyboard.press('Escape');
          await dormir(500);
        }
      }
      await page.evaluate(() => { const s = document.querySelectorAll('.pergunta summary')[3]; s.scrollIntoView({ block: 'center' }); });
      await dormir(600);
      await page.evaluate(() => document.querySelectorAll('.pergunta summary')[3].click());
      await dormir(1400);
      await page.screenshot({ path: path.join(SAIDA, `${nome}-${SECOES.length + 3}-duvida-aberta.png`) });
      const medidasPainel = await medir(page);
      relatorio.push({ largura, altura, tema, erros, medidas, painel: { fora: medidasPainel.fora, cortado: medidasPainel.cortado, transborda: medidasPainel.transborda } });
      await page.close();
    }
  }
  fs.writeFileSync(path.join(SAIDA, 'relatorio.json'), JSON.stringify(relatorio, null, 2));
  for (const r of relatorio) {
    console.log(`\n=== ${r.largura}x${r.altura} ${r.tema}  pagina ${r.medidas.larguraPagina}x${r.medidas.alturaPagina} ${r.medidas.transborda ? 'TRANSBORDA' : 'sem transbordo'}`);
    if (r.erros.length) console.log('  erros:', r.erros.join('\n         '));
    if (r.medidas.fora.length) console.log('  fora da janela:', r.medidas.fora.join('\n                  '));
    if (r.medidas.cortado.length) console.log('  texto cortado:', r.medidas.cortado.join('\n                 '));
    if (r.painel.fora.length || r.painel.cortado.length) console.log('  com dúvida aberta:', [...r.painel.fora, ...r.painel.cortado].join('\n                     '));
  }
  await browser.close();
  srv.close();
})().catch((e) => { console.error(e); process.exit(1); });

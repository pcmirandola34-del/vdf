// Precisa do Chrome instalado e de `npm install` dentro de scripts/sonda/ (puppeteer-core).
// Rodar a partir de qualquer pasta: node scripts/sonda/sonda3.cjs
//
// Sonda 3 da Homio Stones: três dúvidas pontuais.
//   artes     zoom (3x) nos três desenhos do case depois de contarem: anel, barras e relógio
//   voltar    sai para outra página e volta pelo navegador: a leitura continua no lugar?
//   rolagem   custo da rolagem com o processador 4x mais lento: tempo por quadro
//   marca     a entrada do selo Homio × Stonera no topo e os veios do case se traçando, quadro a quadro
// Uso: node sonda3.cjs [artes,voltar,rolagem,marca]

const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');
const http = require('http');

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const RAIZ = path.resolve(__dirname, '..', '..'); // a pasta do projeto, mesmo com espaço no caminho
const SAIDA = path.join(RAIZ, '.tmp', 'sonda3');
const PORTA = 5595;
fs.mkdirSync(SAIDA, { recursive: true });
const URL = `http://127.0.0.1:${PORTA}/index.html`;
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.ttf': 'font/ttf' };
function servidor() {
  return new Promise((ok) => {
    const s = http.createServer((req, res) => {
      let p = decodeURIComponent(req.url.split('?')[0]);
      if (p === '/') p = '/index.html';
      const arquivo = path.resolve(RAIZ, '.' + p);
      if (!arquivo.startsWith(path.resolve(RAIZ)) || !fs.existsSync(arquivo) || fs.statSync(arquivo).isDirectory()) { res.writeHead(404); res.end(); return; }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(arquivo)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
      fs.createReadStream(arquivo).pipe(res);
    });
    s.listen(PORTA, '127.0.0.1', () => ok(s));
  });
}
const dormir = (ms) => new Promise((r) => setTimeout(r, ms));
const log = (...a) => console.log(...a);
async function esperarPronto(page) {
  const t0 = Date.now();
  for (;;) {
    if (await page.evaluate(() => !!window.homioPronto && document.documentElement.classList.contains('pronto'))) return;
    if (Date.now() - t0 > 15000) throw new Error('A página não ficou pronta');
    await dormir(150);
  }
}
async function irPara(page, id, espera) {
  await page.evaluate((id) => { const el = document.getElementById(id); scrollTo(0, el.getBoundingClientRect().top + scrollY - document.querySelector('.header').offsetHeight); }, id);
  await dormir(espera);
}

const CASOS = {
  async marca(browser) {
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto(URL, { waitUntil: 'load' }); await esperarPronto(page);
    const t0 = Date.now();
    for (const t of [0, 300, 700, 1400]) {
      await dormir(Math.max(0, t - (Date.now() - t0)));
      await page.screenshot({ path: path.join(SAIDA, `marca-topo-${t}ms.png`), clip: { x: 220, y: 260, width: 1000, height: 300 } });
    }
    await dormir(800);
    const caixa = await page.evaluate(() => {
      const c = document.querySelector('.case');
      scrollTo(0, c.getBoundingClientRect().top + scrollY - 120);
      return true;
    });
    const t1 = Date.now();
    for (const t of [200, 1200, 2400, 4500]) {
      await dormir(Math.max(0, t - (Date.now() - t1)));
      await (await page.$('.case')).screenshot({ path: path.join(SAIDA, `marca-case-${t}ms.png`) });
    }
    const veios = await page.evaluate(() => [...document.querySelectorAll('.case__veios path')].map((p) => getComputedStyle(p).strokeDashoffset));
    log('marca: veios no fim (dashoffset):', veios.join(', '), caixa ? '' : '');
    await page.close();
  },
  async artes(browser) {
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 3 });
    await page.goto(URL, { waitUntil: 'load' }); await esperarPronto(page); await dormir(1200);
    await irPara(page, 'case-stonera', 3200);
    const medidas = await page.evaluate(() => [...document.querySelectorAll('.metrica')].map((m) => {
      const n = m.style.getPropertyValue('--n');
      const valor = m.querySelector('.arte__valor');
      const ponteiro = m.querySelector('.arte__ponteiro');
      const barra = m.querySelector('.arte__barra--depois');
      return {
        numero: m.querySelector('.metrica__numero').textContent.trim(), n,
        anel: valor ? getComputedStyle(valor).strokeDashoffset : null,
        ponteiro: ponteiro ? getComputedStyle(ponteiro).rotate : null,
        barra: barra ? getComputedStyle(barra).height + ' / scale ' + getComputedStyle(barra).scale : null,
      };
    }));
    log('artes:', JSON.stringify(medidas));
    const artes = await page.$$('.arte');
    for (let i = 0; i < artes.length; i++) await artes[i].screenshot({ path: path.join(SAIDA, `arte-${i + 1}.png`) });
    const dd = await page.$$('.metrica dd');
    for (let i = 0; i < dd.length; i++) await dd[i].screenshot({ path: path.join(SAIDA, `metrica-${i + 1}.png`) });
    await page.close();
  },

  async voltar(browser) {
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto(URL, { waitUntil: 'load' }); await esperarPronto(page); await dormir(800);
    await page.evaluate(async () => { const d = (ms) => new Promise((r) => setTimeout(r, ms)); for (let y = 0; y <= 2200; y += 200) { scrollTo(0, y); await d(60); } });
    await dormir(600);
    const antes = await page.evaluate(() => ({ y: Math.round(scrollY), tema: document.documentElement.dataset.tema }));
    await page.goto(URL + '?outra', { waitUntil: 'load' }); await esperarPronto(page); await dormir(500);
    await page.goBack({ waitUntil: 'load' }); await dormir(1800);
    const depois = await page.evaluate(() => ({ y: Math.round(scrollY), tipo: (performance.getEntriesByType('navigation')[0] || {}).type, guardada: !!window.__persistida, endereco: location.href }));
    log(`voltar: antes de sair rolagem ${antes.y} px; ao voltar rolagem ${depois.y} px (navegação ${depois.tipo})${depois.y === antes.y ? '  ok, continuou no lugar' : depois.y === 0 ? '  VOLTOU AO TOPO' : '  mudou'}`);
    await page.close();
  },

  async rolagem(browser) {
    for (const [largura, celular, fator] of [[390, true, 4], [1440, false, 1], [1440, false, 4]]) {
      const page = await browser.newPage();
      await page.setViewport({ width: largura, height: celular ? 844 : 900, deviceScaleFactor: celular ? 3 : 1, isMobile: celular, hasTouch: celular });
      await page.goto(URL, { waitUntil: 'load' }); await esperarPronto(page); await dormir(1500);
      const cdp = await page.createCDPSession();
      await cdp.send('Emulation.setCPUThrottlingRate', { rate: fator });
      await page.mouse.move(largura / 2, 400);
      const m = await page.evaluate(async () => {
        const tempos = [];
        let ultimo = performance.now();
        let rodando = true;
        const marcar = (t) => { tempos.push(t - ultimo); ultimo = t; if (rodando) requestAnimationFrame(marcar); };
        requestAnimationFrame(marcar);
        const fim = document.documentElement.scrollHeight - innerHeight;
        const t0 = performance.now();
        const dur = 6000;
        await new Promise((ok) => {
          const passo = (t) => { const p = Math.min(1, (t - t0) / dur); scrollTo(0, fim * p); if (p < 1) requestAnimationFrame(passo); else ok(); };
          requestAnimationFrame(passo);
        });
        rodando = false;
        tempos.shift();
        const ordenado = [...tempos].sort((a, b) => a - b);
        const media = tempos.reduce((a, b) => a + b, 0) / tempos.length;
        return { quadros: tempos.length, media: media.toFixed(1), p95: ordenado[Math.floor(ordenado.length * 0.95)].toFixed(1), pior: ordenado[ordenado.length - 1].toFixed(1), acima33: tempos.filter((t) => t > 33).length };
      });
      log(`rolagem ${largura}px processador ${fator}x mais lento: ${m.quadros} quadros em 6 s, média ${m.media} ms, p95 ${m.p95} ms, pior ${m.pior} ms, ${m.acima33} quadros acima de 33 ms`);
      await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
      await page.close();
    }
  },
};

(async () => {
  const srv = await servidor();
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, ignoreDefaultArgs: ['--hide-scrollbars'], args: ['--window-size=1440,900', '--no-first-run'] });
  const pedidos = process.argv[2] ? process.argv[2].split(',') : Object.keys(CASOS);
  for (const nome of pedidos) { log(`\n──── ${nome}`); try { await CASOS[nome](browser); } catch (e) { log('   FALHOU: ' + e.message); } }
  await browser.close();
  srv.close();
})().catch((e) => { console.error(e); process.exit(1); });

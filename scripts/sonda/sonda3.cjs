// Precisa do Chrome instalado e de `npm install` dentro de scripts/sonda/ (puppeteer-core).
// Rodar a partir de qualquer pasta: node scripts/sonda/sonda3.cjs
//
// Sonda 3 da Homio Stones: dúvidas pontuais de movimento e de janela.
//   entrada    a entrada do topo, quadro a quadro: título, texto e a pilha de chapas se montando
//   contagem   o "+40" dos Diferenciais contando do zero: quadros no meio e o valor do fim
//   larguras   a janela encolhe de 1920 a 280 px de 20 em 20, sem recarregar: em que
//              largura a página transborda, e onde algum tamanho dá um salto (tranco)
//   voltar     sai para outra página e volta pelo navegador: a leitura continua no lugar?
//   rolagem    custo da rolagem com o processador 4x mais lento: tempo por quadro
// Uso: node sonda3.cjs [entrada,contagem,larguras,voltar,rolagem]
// Fotos em <projeto>/.tmp/sonda3/.

const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');
const http = require('http');

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const RAIZ = path.resolve(__dirname, '..', '..'); // a pasta do projeto, mesmo com espaço no caminho
const SAIDA = path.join(RAIZ, '.tmp', 'sonda3');
const PORTA = 5593;
fs.mkdirSync(SAIDA, { recursive: true });
const URL = `http://127.0.0.1:${PORTA}/index.html`;
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png',
  '.webp': 'image/webp', '.jpg': 'image/jpeg', '.ttf': 'font/ttf', '.svg': 'image/svg+xml', '.ico': 'image/x-icon' };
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
  // Laço próprio: o waitForFunction do puppeteer-core 23 não enxerga o estado da página aqui
  const t0 = Date.now();
  for (;;) {
    if (await page.evaluate(() => !!window.homioPronto && document.documentElement.classList.contains('pronto'))) return;
    if (Date.now() - t0 > 15000) throw new Error('A página não ficou pronta');
    await dormir(150);
  }
}
async function irPara(page, id, espera) {
  await page.evaluate((id) => { const el = document.getElementById(id); scrollTo(0, el.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--cabecalho'))); }, id);
  await dormir(espera);
}

const CASOS = {
  async entrada(browser) {
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto(URL, { waitUntil: 'load' }); await esperarPronto(page);
    const t0 = Date.now();
    for (const t of [0, 350, 700, 1100, 1600, 2400, 5200]) {
      await dormir(Math.max(0, t - (Date.now() - t0)));
      await page.screenshot({ path: path.join(SAIDA, `entrada-${String(t).padStart(4, '0')}ms.png`) });
    }
    const fim = await page.evaluate(() => ({
      apagados: [...document.querySelectorAll('.hero :is(.tarja, .titulo__linha, .hero__sub, .hero__acoes, .hero__prova, .bundle__etiqueta), .chapa > i')].filter((e) => parseFloat(getComputedStyle(e).opacity) < 0.99).length,
    }));
    log(`entrada: no fim, ${fim.apagados} parte(s) do topo ainda apagada(s)`);
    await page.close();
  },

  async contagem(browser) {
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
    await page.goto(URL, { waitUntil: 'load' }); await esperarPronto(page); await dormir(1200);
    await page.evaluate(() => { const c = document.querySelector('.difs--par'); scrollTo(0, c.getBoundingClientRect().top + scrollY - 260); });
    const t1 = Date.now();
    const lidos = [];
    for (const t of [250, 700, 1200, 1800, 3200]) {
      await dormir(Math.max(0, t - (Date.now() - t1)));
      lidos.push(`${t} ms: ` + await page.evaluate(() => [...document.querySelectorAll('[data-contar]')].map((e) => e.textContent.trim()).join(' / ')));
      await (await page.$('.difs--par')).screenshot({ path: path.join(SAIDA, `contagem-${String(t).padStart(4, '0')}ms.png`) });
    }
    log('contagem:\n   ' + lidos.join('\n   '));
    const larguras = await page.evaluate(() => [...document.querySelectorAll('.dif__numero')].map((d) => `${d.textContent.trim()}: ${Math.round(d.scrollWidth)} em ${Math.round(d.clientWidth)} px`));
    log('contagem: largura do número no fim -> ' + larguras.join('; '));
    await page.close();
  },

  // A janela muda de tamanho sem recarregar, como quem arrasta a borda
  async larguras(browser) {
    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 900 });
    await page.goto(URL, { waitUntil: 'load' }); await esperarPronto(page); await dormir(1500);
    await page.evaluate(async () => { const d = (ms) => new Promise((r) => setTimeout(r, ms)); for (let y = 0; y < document.documentElement.scrollHeight; y += 500) { scrollTo(0, y); await d(120); } scrollTo(0, 0); await d(400); });
    const medidas = [];
    for (let largura = 1920; largura >= 280; largura -= 20) {
      await page.setViewport({ width: largura, height: 900 });
      await dormir(420);
      medidas.push(await page.evaluate((largura) => {
        const raiz = document.documentElement;
        const px = (s, p) => { const e = document.querySelector(s); return e ? parseFloat(getComputedStyle(e)[p]) : 0; };
        const fora = [];
        for (const el of document.querySelectorAll('body *')) {
          if (['SCRIPT', 'STYLE', 'CANVAS'].includes(el.tagName)) continue;
          const cs = getComputedStyle(el);
          if (cs.display === 'none' || cs.visibility === 'hidden' || cs.position === 'fixed') continue;
          if (el.closest('.hero__fundo, .visualmente-oculto, .bundle, .fundo-brilho, .ficha, .fichas')) continue; // fundo e enfeite: cortados de propósito
          const r = el.getBoundingClientRect(); if (!r.width || !r.height) continue;
          if (r.right > raiz.clientWidth + 1 || r.left < -1) fora.push(`${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]}`);
        }
        const cortado = [...document.querySelectorAll('h1, h2, h3, h4, p, a, summary, dd, dt, .tarja')].filter((e) => !e.closest('.visualmente-oculto') && getComputedStyle(e).overflow !== 'visible' && e.scrollWidth > e.clientWidth + 1).map((e) => `${e.tagName.toLowerCase()}.${String(e.className).split(' ')[0]}`);
        return {
          largura, transborda: raiz.scrollWidth > raiz.clientWidth, fora: [...new Set(fora)].slice(0, 6), cortado: [...new Set(cortado)].slice(0, 6),
          titulo: px('.titulo', 'fontSize'), h2: px('.secao h2', 'fontSize'), numero: px('.dif__numero', 'fontSize'),
          hero: Math.round(document.querySelector('.hero').getBoundingClientRect().height),
          colunas: (() => { const f = document.querySelector('.fichas'); const cs = getComputedStyle(f); const canto = parseFloat(cs.paddingLeft); const vao = parseFloat(cs.columnGap); return Math.floor((document.querySelector('.fichas-janela').clientWidth - 2 * canto + vao + 2) / (document.querySelector('.ficha').getBoundingClientRect().width + vao)); })(), // fichas à vista, por tela
          bundle: getComputedStyle(document.querySelector('.bundle')).display !== 'none',
          ouvimos: getComputedStyle(document.querySelector('.ouvimos__lados')).gridTemplateColumns.split(' ').length, // o problema e a solução lado a lado
          pequenos: getComputedStyle(document.querySelector('.difs--grade')).gridTemplateColumns.split(' ').length, // cartões dos Diferenciais lado a lado
        };
      }, largura));
    }
    const ruins = medidas.filter((m) => m.transborda || m.fora.length || m.cortado.length);
    log(`larguras: ${medidas.length} larguras medidas, de 1920 a 280 px. Com transbordo ou texto cortado: ${ruins.length}`);
    for (const m of ruins) log(`   ${m.largura}px: ${m.transborda ? 'TRANSBORDA ' : ''}${m.fora.length ? 'fora: ' + m.fora.join(', ') + ' ' : ''}${m.cortado.length ? 'cortado: ' + m.cortado.join(', ') : ''}`);
    // Saltos: de uma largura para a seguinte (20 px), o tamanho de letra não deve pular
    const saltos = [];
    for (let i = 1; i < medidas.length; i++) {
      const a = medidas[i - 1], b = medidas[i];
      for (const [nome, limite] of [['titulo', 4], ['h2', 2.5], ['numero', 6]]) {
        if (Math.abs(a[nome] - b[nome]) > limite) saltos.push(`${nome}: ${a[nome].toFixed(1)} px em ${a.largura} -> ${b[nome].toFixed(1)} px em ${b.largura}`);
      }
    }
    log(saltos.length ? 'larguras: saltos de tamanho de letra:\n   ' + saltos.join('\n   ') : 'larguras: nenhum salto de tamanho de letra entre larguras vizinhas');
    const trocas = [];
    for (let i = 1; i < medidas.length; i++) {
      const a = medidas[i - 1], b = medidas[i];
      if (a.colunas !== b.colunas) trocas.push(`resultados ${a.colunas} -> ${b.colunas} fichas por tela em ${b.largura}px`);
      if (a.bundle !== b.bundle) trocas.push(`pilha de chapas ${b.bundle ? 'aparece' : 'some'} em ${b.largura}px`);
      if (a.ouvimos !== b.ouvimos) trocas.push(`problema e solução ${a.ouvimos} -> ${b.ouvimos} colunas em ${b.largura}px`);
      if (a.pequenos !== b.pequenos) trocas.push(`diferenciais ${a.pequenos} -> ${b.pequenos} cartões lado a lado em ${b.largura}px`);
    }
    log('larguras: trocas de arranjo -> ' + trocas.join('; '));
    log('larguras: título em px por largura -> ' + medidas.filter((m, i) => i % 6 === 0).map((m) => `${m.largura}:${m.titulo.toFixed(0)}`).join('  '));
    log('larguras: altura do topo por largura -> ' + medidas.filter((m, i) => i % 6 === 0).map((m) => `${m.largura}:${m.hero}`).join('  '));
    fs.writeFileSync(path.join(SAIDA, 'larguras.json'), JSON.stringify(medidas, null, 1));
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
    const depois = await page.evaluate(() => ({ y: Math.round(scrollY), tipo: (performance.getEntriesByType('navigation')[0] || {}).type, endereco: location.href }));
    log(`voltar: antes de sair rolagem ${antes.y} px; ao voltar rolagem ${depois.y} px (navegação ${depois.tipo})${depois.y === antes.y ? '  ok, continuou no lugar' : depois.y === 0 ? '  VOLTOU AO TOPO' : '  mudou'}`);
    // Recarregar: sempre do alto
    await page.reload({ waitUntil: 'load' }); await esperarPronto(page); await dormir(1200);
    log(`voltar: depois de recarregar, rolagem ${await page.evaluate(() => Math.round(scrollY))} px (o certo é 0)`);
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
  for (const nome of pedidos) {
    log(`\n──── ${nome}`);
    if (!CASOS[nome]) { log(`   caso desconhecido (existem: ${Object.keys(CASOS).join(', ')})`); continue; }
    try { await CASOS[nome](browser); } catch (e) { log('   FALHOU: ' + e.message); }
  }
  await browser.close();
  srv.close();
})().catch((e) => { console.error(e); process.exit(1); });

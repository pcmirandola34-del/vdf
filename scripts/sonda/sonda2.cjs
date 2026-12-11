// Precisa do Chrome instalado e de `npm install` dentro de scripts/sonda/ (puppeteer-core).
// Rodar a partir de qualquer pasta: node scripts/sonda/sonda2.cjs
//
// Sonda 2 da Homio Stones: situações de uso que a sonda 1 não cobre.
//   cabecalho     a barra entre 961 e 1200 px: as abas cabem? algo se sobrepõe?
//   estreito      300 e 320 px com barra de rolagem clássica (desktop) e sem (celular)
//   sem-js        JavaScript desligado, em 390 e 1440 px
//   impressao     mídia de impressão sem rolar antes: o que fica por desenhar; PDF
//   ancora        endereços com # malformado, # inexistente e # válido
//   tema-2x       dois cliques seguidos no seletor de tema
//   mouse         mouse em cima de aba, botão roxo, peça, benefício, seletor e botão de topo
//   forcado       cores forçadas (alto contraste do Windows)
//   reduzido      "reduzir movimento": tudo visível de uma vez
//   teclado       abrir um benefício pelo teclado: onde o foco vai e volta
//
// Uso: node sonda2.cjs [nome,nome...]     (sem nomes, roda todas)
// Fotos e relatório em <projeto>/.tmp/sonda2/.

const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');
const http = require('http');

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const RAIZ = path.resolve(__dirname, '..', '..'); // a pasta do projeto, mesmo com espaço no caminho
const SAIDA = path.join(RAIZ, '.tmp', 'sonda2');
const PORTA = 5594;
fs.mkdirSync(SAIDA, { recursive: true });
const URL = `http://127.0.0.1:${PORTA}/index.html`;

const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png',
  '.ttf': 'font/ttf', '.svg': 'image/svg+xml', '.json': 'application/json', '.mp4': 'video/mp4' };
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
const linhas = [];
const log = (...a) => { const t = a.join(' '); linhas.push(t); console.log(t); };

async function esperarPronto(page, prazo = 15000) {
  const t0 = Date.now();
  for (;;) {
    const pronto = await page.evaluate(() => !!window.homioPronto && document.documentElement.classList.contains('pronto'));
    if (pronto) return;
    if (Date.now() - t0 > prazo) throw new Error('A página não ficou pronta');
    await dormir(150);
  }
}

function colher(page, erros) {
  page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) erros.push(`[${m.type()}] ${m.text()}`); });
  page.on('pageerror', (e) => erros.push('[pageerror] ' + e.message));
  page.on('requestfailed', (r) => erros.push('[requestfailed] ' + r.url()));
}

async function novaPagina(browser, { largura = 1440, altura = 900, tema = 'light', celular = false, midias = [] } = {}) {
  const page = await browser.newPage();
  const erros = [];
  colher(page, erros);
  await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: tema }, ...midias]);
  await page.setViewport({ width: largura, height: altura, deviceScaleFactor: 1, isMobile: celular, hasTouch: celular });
  // Cada caso começa sem escolha de tema guardada (um caso não contamina o outro)
  await page.evaluateOnNewDocument(() => { try { localStorage.removeItem('homio-stones:tema'); } catch (e) { /* sem armazenamento */ } });
  return { page, erros };
}

async function irPara(page, id, espera = 1500) {
  await page.evaluate((id) => {
    const el = document.getElementById(id);
    const h = document.querySelector('.header').offsetHeight;
    window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - h);
  }, id);
  await dormir(espera);
}

// Estado do que se desenha ao aparecer: quantos ainda estão "por desenhar"
const estadoDosDesenhos = () => ({
  tracosPorDesenhar: [...document.querySelectorAll('.traco :is(path, circle, rect)')].filter((e) => parseFloat(getComputedStyle(e).strokeDashoffset) > 0.01).length,
  tracosTotal: document.querySelectorAll('.traco :is(path, circle, rect)').length,
  aneisVazios: [...document.querySelectorAll('.arte__valor')].filter((e) => parseFloat(getComputedStyle(e).strokeDashoffset) >= 99).length,
  rotulosSemTraco: [...document.querySelectorAll('.rotulo')].filter((e) => getComputedStyle(e, '::before').transform.startsWith('matrix(0,')).length,
  iconesEncolhidos: [...document.querySelectorAll('.beneficios__icone')].filter((e) => getComputedStyle(e).scale !== 'none' && parseFloat(getComputedStyle(e).scale) < 0.99).length,
  molduraPorDesenhar: parseFloat(getComputedStyle(document.querySelector('.quadro__borda rect')).strokeDashoffset) > 0.01,
  invisiveis: [...document.querySelectorAll('[data-revelar]')].filter((e) => parseFloat(getComputedStyle(e).opacity) < 0.05).length,
  pecasTortas: [...document.querySelectorAll('.peca')].filter((e) => getComputedStyle(e).rotate !== 'none' && getComputedStyle(e).rotate !== '0deg').length,
  linhaDoTrilho: getComputedStyle(document.querySelector('.trilho__linha')).height,
  passosAtivos: document.querySelectorAll('.trilho li.ativo').length,
});

const CASOS = {
  async cabecalho(browser) {
    for (const largura of [961, 980, 1000, 1024, 1100, 1200]) {
      const { page, erros } = await novaPagina(browser, { largura });
      await page.goto(URL, { waitUntil: 'load' }); await esperarPronto(page); await dormir(1600);
      const m = await page.evaluate(() => {
        const r = (s) => { const e = document.querySelector(s); const b = e.getBoundingClientRect(); return { l: Math.round(b.left), r: Math.round(b.right), w: Math.round(b.width) }; };
        const logo = r('.logo'), nav = r('.nav'), acoes = r('.header__acoes'), inner = r('.header__inner');
        const abas = [...document.querySelectorAll('.nav a')].map((a) => { const b = a.getBoundingClientRect(); return `${a.textContent.trim()}:${Math.round(b.left)}-${Math.round(b.right)}`; });
        return { logo, nav, acoes, inner, abas, sobrepoe: logo.r > nav.l || nav.r > acoes.l, passaDaJanela: acoes.r > innerWidth, folgaLogoNav: nav.l - logo.r, folgaNavAcoes: acoes.l - nav.r };
      });
      log(`cabecalho ${largura}px: logo ${m.logo.l}-${m.logo.r} | nav ${m.nav.l}-${m.nav.r} | acoes ${m.acoes.l}-${m.acoes.r} | folgas ${m.folgaLogoNav}/${m.folgaNavAcoes} px ${m.sobrepoe ? 'SOBREPOE' : ''} ${m.passaDaJanela ? 'PASSA DA JANELA' : ''}`);
      log(`   abas: ${m.abas.join('  ')}`);
      await page.screenshot({ path: path.join(SAIDA, `cabecalho-${largura}.png`), clip: { x: 0, y: 0, width: largura, height: 80 } });
      if (erros.length) log('   erros: ' + erros.join(' | '));
      await page.close();
    }
  },

  async estreito(browser) {
    for (const [largura, celular] of [[300, false], [320, false], [320, true], [280, true]]) {
      const { page, erros } = await novaPagina(browser, { largura, altura: 640, celular });
      await page.goto(URL, { waitUntil: 'load' }); await esperarPronto(page); await dormir(1200);
      await page.evaluate(async () => { const d = (ms) => new Promise((r) => setTimeout(r, ms)); for (let y = 0; y < document.documentElement.scrollHeight; y += 300) { scrollTo(0, y); await d(80); } scrollTo(0, 0); await d(300); });
      const m = await page.evaluate(() => {
        const raiz = document.documentElement; const L = raiz.clientWidth;
        const fora = [];
        for (const el of document.querySelectorAll('body *')) {
          if (['SCRIPT', 'STYLE', 'CANVAS'].includes(el.tagName)) continue;
          const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden' || cs.position === 'fixed') continue;
          const r = el.getBoundingClientRect(); if (!r.width || !r.height) continue;
          if (r.right > L + 0.5 || r.left < -0.5) fora.push(`${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]} ${Math.round(r.left)}..${Math.round(r.right)}`);
        }
        const btn = document.querySelector('.cta .btn');
        return { L, scrollW: raiz.scrollWidth, innerW: innerWidth, fora: fora.slice(0, 12), botao: btn ? `${btn.scrollWidth} em ${btn.clientWidth}` : '' };
      });
      log(`estreito ${largura}px ${celular ? 'celular' : 'desktop com barra'}: util ${m.L} (innerWidth ${m.innerW}) scrollWidth ${m.scrollW} ${m.scrollW > m.L ? 'TRANSBORDA' : 'ok'}; botão final ${m.botao}`);
      if (m.fora.length) log('   fora: ' + m.fora.join(' | '));
      await page.screenshot({ path: path.join(SAIDA, `estreito-${largura}-${celular ? 'cel' : 'desk'}-topo.png`) });
      await irPara(page, 'contato', 1200);
      await page.screenshot({ path: path.join(SAIDA, `estreito-${largura}-${celular ? 'cel' : 'desk'}-cta.png`) });
      if (erros.length) log('   erros: ' + erros.join(' | '));
      await page.close();
    }
  },

  async 'sem-js'(browser) {
    for (const [largura, celular] of [[390, true], [1440, false]]) {
      const { page } = await novaPagina(browser, { largura, altura: celular ? 844 : 900, celular });
      await page.setJavaScriptEnabled(false);
      await page.goto(URL, { waitUntil: 'load' }); await dormir(1500);
      const m = await page.evaluate(() => {
        const cs = (s, p) => getComputedStyle(document.querySelector(s))[p];
        return {
          html: document.documentElement.className, navVisibilidade: cs('.nav', 'visibility'), navOpacidade: cs('.nav', 'opacity'),
          toggle: cs('.menu-toggle', 'display'), tema: cs('.tema', 'display'), topo: cs('.topo', 'visibility'),
          escondidos: [...document.querySelectorAll('[data-revelar]')].filter((e) => parseFloat(getComputedStyle(e).opacity) < 0.05).length,
          trilhoLinha: cs('.trilho__linha', 'display'), botoesBeneficio: document.querySelectorAll('.beneficios__abrir').length,
          titulo: cs('.titulo__linha', 'opacity'),
        };
      });
      log(`sem-js ${largura}px: ${JSON.stringify(m)}`);
      await page.screenshot({ path: path.join(SAIDA, `sem-js-${largura}-topo.png`) });
      await page.evaluate(() => scrollTo(0, document.getElementById('solucao').offsetTop - 72)); await dormir(300);
      await page.screenshot({ path: path.join(SAIDA, `sem-js-${largura}-solucao.png`) });
      await page.evaluate(() => scrollTo(0, document.getElementById('beneficios').offsetTop - 72)); await dormir(300);
      await page.screenshot({ path: path.join(SAIDA, `sem-js-${largura}-beneficios.png`) });
      await page.close();
    }
  },

  async impressao(browser) {
    const { page, erros } = await novaPagina(browser, { largura: 1440 });
    await page.goto(URL, { waitUntil: 'load' }); await esperarPronto(page); await dormir(1500);
    // Sem rolar: quem manda imprimir logo que abre
    await page.emulateMediaType('print'); await dormir(500);
    log('impressao sem rolar: ' + JSON.stringify(await page.evaluate(estadoDosDesenhos)));
    await page.screenshot({ path: path.join(SAIDA, 'impressao-sem-rolar.png'), fullPage: true });
    await page.pdf({ path: path.join(SAIDA, 'impressao-sem-rolar.pdf'), format: 'A4', printBackground: true });
    await page.emulateMediaType(null);
    // Depois de ler até o fim
    await page.evaluate(async () => { const d = (ms) => new Promise((r) => setTimeout(r, ms)); for (let y = 0; y < document.documentElement.scrollHeight; y += 450) { scrollTo(0, y); await d(150); } await d(1500); scrollTo(0, 0); await d(500); });
    await page.emulateMediaType('print'); await dormir(500);
    log('impressao depois de ler tudo: ' + JSON.stringify(await page.evaluate(estadoDosDesenhos)));
    await page.screenshot({ path: path.join(SAIDA, 'impressao-depois-de-ler.png'), fullPage: true });
    await page.pdf({ path: path.join(SAIDA, 'impressao-depois-de-ler.pdf'), format: 'A4', printBackground: true });
    if (erros.length) log('   erros: ' + erros.join(' | '));
    await page.close();
  },

  async ancora(browser) {
    for (const hash of ['#%E0%A4%A', '#nao-existe', '#case-stonera', '#benef%C3%ADcios', '#contato']) {
      const { page, erros } = await novaPagina(browser, { largura: 1440 });
      await page.goto(URL + hash, { waitUntil: 'load' });
      try { await esperarPronto(page); } catch (e) { log(`ancora ${hash}: ${e.message}`); }
      await dormir(2600);
      const m = await page.evaluate(() => ({ y: Math.round(scrollY), endereco: location.hash || '(sem #)', aba: (document.querySelector('.nav a[aria-current]') || {}).textContent, foco: document.activeElement.id || document.activeElement.tagName }));
      log(`ancora ${hash}: rolagem ${m.y} px, endereço ${m.endereco}, aba acesa ${m.aba || 'nenhuma'}, foco ${m.foco}${erros.length ? '  ERROS: ' + erros.join(' | ') : ''}`);
      await page.close();
    }
  },

  async 'tema-2x'(browser) {
    const { page, erros } = await novaPagina(browser, { largura: 1440 });
    await page.goto(URL, { waitUntil: 'load' }); await esperarPronto(page); await dormir(1200);
    const antes = await page.evaluate(() => document.documentElement.dataset.tema);
    await page.click('.tema'); await dormir(120); await page.click('.tema');
    const t0 = Date.now();
    let depois = null;
    try { depois = await Promise.race([page.evaluate(() => new Promise((r) => setTimeout(() => r({ tema: document.documentElement.dataset.tema, classe: document.documentElement.className, guardado: localStorage.getItem('homio-stones:tema') }), 2500))), dormir(8000).then(() => 'SEM RESPOSTA em 8 s')]); } catch (e) { depois = 'erro: ' + e.message; }
    log(`tema-2x: antes ${antes}; depois de 2 cliques (${Date.now() - t0} ms): ${JSON.stringify(depois)}`);
    await page.screenshot({ path: path.join(SAIDA, 'tema-2x.png') });
    await page.click('.tema'); await dormir(1500);
    log(`tema-2x: terceiro clique -> ${JSON.stringify(await page.evaluate(() => ({ tema: document.documentElement.dataset.tema, classe: document.documentElement.className })))}`);
    // Clique no meio do círculo (400 ms depois do primeiro)
    await page.click('.tema'); await dormir(400); await page.click('.tema'); await dormir(1500);
    log(`tema-2x: clique no meio do círculo -> ${JSON.stringify(await page.evaluate(() => ({ tema: document.documentElement.dataset.tema, classe: document.documentElement.className, guardado: localStorage.getItem('homio-stones:tema') })))}`);
    if (erros.length) log('   erros: ' + erros.join(' | '));
    await page.close();
  },

  async mouse(browser) {
    for (const tema of ['light', 'dark']) {
      const { page, erros } = await novaPagina(browser, { largura: 1440, tema });
      await page.goto(URL, { waitUntil: 'load' }); await esperarPronto(page); await dormir(1600);
      const contraste = await page.evaluate(() => {
        const lum = (c) => { const [r, g, b] = c.match(/\d+(\.\d+)?/g).map(Number); const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
        window.__contraste = (el) => { const cs = getComputedStyle(el); const a = lum(cs.color), b = lum(cs.backgroundColor); return ((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)).toFixed(2) + ':1 (' + cs.color + ' sobre ' + cs.backgroundColor + ')'; };
        return window.__contraste(document.querySelector('.nav .btn'));
      });
      log(`mouse ${tema}: botão do cabeçalho em repouso ${contraste}`);
      await page.hover('.nav .btn'); await dormir(600);
      log(`mouse ${tema}: botão do cabeçalho com mouse ${await page.evaluate(() => window.__contraste(document.querySelector('.nav .btn')))}`);
      await page.hover('.nav a[href="#solucao"]'); await dormir(500);
      await page.screenshot({ path: path.join(SAIDA, `mouse-${tema}-aba.png`), clip: { x: 0, y: 0, width: 1440, height: 80 } });
      await page.hover('.tema'); await dormir(700);
      await page.screenshot({ path: path.join(SAIDA, `mouse-${tema}-tema.png`), clip: { x: 1000, y: 0, width: 440, height: 80 } });
      await irPara(page, 'desafio', 1800);
      await page.hover('.dores li:nth-child(2) .peca'); await dormir(900);
      await page.screenshot({ path: path.join(SAIDA, `mouse-${tema}-peca.png`) });
      await irPara(page, 'beneficios', 2200);
      await page.hover('.beneficios li:nth-child(2)'); await dormir(800);
      await page.screenshot({ path: path.join(SAIDA, `mouse-${tema}-beneficio.png`) });
      await irPara(page, 'contato', 1500);
      await page.hover('.cta .btn'); await dormir(700);
      log(`mouse ${tema}: botão final com mouse ${await page.evaluate(() => window.__contraste(document.querySelector('.cta .btn')))}`);
      await page.screenshot({ path: path.join(SAIDA, `mouse-${tema}-cta.png`) });
      // Mouse por coordenadas: o hover() do puppeteer rola a página para o elemento fixo
      const caixa = await (await page.$('.topo')).boundingBox();
      await page.mouse.move(caixa.x + caixa.width / 2, caixa.y + caixa.height / 2); await dormir(600);
      await page.screenshot({ path: path.join(SAIDA, `mouse-${tema}-topo.png`), clip: { x: 1240, y: 700, width: 200, height: 200 } });
      await page.mouse.move(700, 300); await dormir(300);
      await page.screenshot({ path: path.join(SAIDA, `mouse-${tema}-cabecalho-cta.png`), clip: { x: 0, y: 0, width: 1440, height: 80 } });
      if (erros.length) log(`   erros: ` + erros.join(' | '));
      await page.close();
    }
  },

  async forcado(browser) {
    for (const tema of ['dark', 'light']) {
      const { page } = await novaPagina(browser, { largura: 1440, tema });
      // O puppeteer-core 23 não emula forced-colors: vai direto pelo protocolo do Chrome
      const cdp = await page.createCDPSession();
      await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'forced-colors', value: 'active' }, { name: 'prefers-color-scheme', value: tema }] });
      await page.goto(URL, { waitUntil: 'load' }); await esperarPronto(page); await dormir(1600);
      log(`forcado ${tema}: forced-colors ativo? ${await page.evaluate(() => matchMedia('(forced-colors: active)').matches)}`);
      await page.screenshot({ path: path.join(SAIDA, `forcado-${tema}-hero.png`) });
      for (const id of ['desafio', 'solucao', 'case-stonera', 'beneficios', 'contato']) { await irPara(page, id, 1800); await page.screenshot({ path: path.join(SAIDA, `forcado-${tema}-${id}.png`) }); }
      await page.evaluate(() => document.querySelectorAll('.beneficios__abrir')[0].click()); await dormir(1500);
      await page.screenshot({ path: path.join(SAIDA, `forcado-${tema}-painel.png`) });
      await page.close();
    }
  },

  async reduzido(browser) {
    const { page, erros } = await novaPagina(browser, { largura: 1440, midias: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
    await page.goto(URL, { waitUntil: 'load' }); await esperarPronto(page); await dormir(600);
    await page.screenshot({ path: path.join(SAIDA, 'reduzido-hero.png') });
    for (const id of ['desafio', 'solucao', 'case-stonera', 'beneficios', 'contato']) { await irPara(page, id, 250); await page.screenshot({ path: path.join(SAIDA, `reduzido-${id}.png`) }); }
    log('reduzido (no fim, sem esperar): ' + JSON.stringify(await page.evaluate(estadoDosDesenhos)));
    await page.evaluate(() => document.querySelectorAll('.beneficios__abrir')[2].click()); await dormir(400);
    await page.screenshot({ path: path.join(SAIDA, 'reduzido-painel.png') });
    if (erros.length) log('   erros: ' + erros.join(' | '));
    await page.close();
  },

  async teclado(browser) {
    const { page, erros } = await novaPagina(browser, { largura: 1440 });
    await page.goto(URL, { waitUntil: 'load' }); await esperarPronto(page); await dormir(1200);
    await irPara(page, 'beneficios', 2000);
    const foco = () => page.evaluate(() => { const a = document.activeElement; return `${a.tagName.toLowerCase()}.${String(a.className).split(' ')[0]}${a.id ? '#' + a.id : ''} "${(a.textContent || a.getAttribute('aria-label') || '').trim().slice(0, 30)}" marca:${getComputedStyle(a).outlineStyle !== 'none' || getComputedStyle(a, '::after').outlineStyle !== 'none'}`; });
    await page.evaluate(() => document.querySelector('.beneficios__abrir').focus());
    log('teclado: foco no 1º benefício -> ' + await foco());
    await page.keyboard.press('Enter'); await dormir(1200);
    log('teclado: Enter -> ' + await foco());
    await page.keyboard.press('Tab'); await dormir(200);
    log('teclado: Tab -> ' + await foco());
    await page.keyboard.press('Tab'); await dormir(200);
    log('teclado: Tab -> ' + await foco() + ' (saiu do painel?)');
    await page.keyboard.press('Escape'); await dormir(1200);
    log('teclado: Esc -> ' + await foco() + ' estado ' + await page.evaluate(() => window.Homio.beneficios.estado()));
    await page.screenshot({ path: path.join(SAIDA, 'teclado-depois-do-esc.png') });
    // Tab a partir do topo: ordem dos primeiros 12 paradas
    await page.evaluate(() => { scrollTo(0, 0); document.activeElement.blur(); }); await dormir(400);
    const paradas = [];
    for (let i = 0; i < 12; i++) { await page.keyboard.press('Tab'); await dormir(120); paradas.push(await foco()); }
    log('teclado: ordem do Tab a partir do topo:\n   ' + paradas.join('\n   '));
    if (erros.length) log('   erros: ' + erros.join(' | '));
    await page.close();
  },
};

(async () => {
  const srv = await servidor();
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, ignoreDefaultArgs: ['--hide-scrollbars'], args: ['--window-size=1440,900', '--no-first-run'] });
  const pedidos = process.argv[2] ? process.argv[2].split(',') : Object.keys(CASOS);
  for (const nome of pedidos) {
    log(`\n──── ${nome}`);
    try { await CASOS[nome](browser); } catch (e) { log(`   FALHOU: ${e.message}`); }
  }
  fs.writeFileSync(path.join(SAIDA, 'relatorio.txt'), linhas.join('\n'));
  await browser.close();
  srv.close();
})().catch((e) => { console.error(e); process.exit(1); });

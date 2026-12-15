// Precisa do Chrome instalado e de `npm install` dentro de scripts/sonda/ (puppeteer-core).
// Rodar a partir de qualquer pasta: node scripts/sonda/sonda2.cjs
//
// Sonda 2 da Homio Stones: situações de uso que a sonda 1 não cobre.
//   cabecalho     a barra entre 961 e 1200 px: as abas cabem? algo se sobrepõe?
//   zonas         a cor da barra em cada trecho da página (escura sobre o topo, o
//                 case e o cartão de agendar; do tema sobre as seções claras)
//   estreito      280 a 320 px com barra de rolagem clássica (desktop) e sem (celular)
//   sem-js        JavaScript desligado, em 390 e 1440 px
//   impressao     mídia de impressão sem rolar antes: o que fica por aparecer e o
//                 texto que sumiria no papel; PDF sem os gráficos de fundo, como
//                 a pessoa imprime (e um com fundos, para comparar)
//   ancora        endereços com # malformado, # inexistente e # válido
//   tema-2x       dois cliques seguidos no seletor de tema
//   mouse         mouse em cima de aba, botão roxo, cartão, dúvida, seletor, botão
//                 de topo e pilha de chapas (a inclinação)
//   forcado       cores forçadas (alto contraste do Windows)
//   reduzido      "reduzir movimento": tudo visível de uma vez, nada se mexendo
//   teclado       abrir e fechar uma dúvida pelo teclado; ordem do Tab
//
// Uso: node sonda2.cjs [nome,nome...]     (sem nomes, roda todas)
// Fotos e relatório em <projeto>/.tmp/sonda2/ (relatorio.txt na rodada inteira,
// relatorio-parcial.txt quando só alguns casos são pedidos).

const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');
const http = require('http');

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const RAIZ = path.resolve(__dirname, '..', '..'); // a pasta do projeto, mesmo com espaço no caminho
const SAIDA = path.join(RAIZ, '.tmp', 'sonda2');
const PORTA = 5592;
fs.mkdirSync(SAIDA, { recursive: true });
const URL = `http://127.0.0.1:${PORTA}/index.html`;
// As âncoras da página, na ordem
const SECOES = ['plataforma', 'resultados', 'case', 'duvidas', 'agendar'];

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
const linhas = [];
const log = (...a) => { const t = a.join(' '); linhas.push(t); console.log(t); };

async function esperarPronto(page, prazo = 15000) {
  // Laço próprio: o waitForFunction do puppeteer-core 23 não enxerga o estado da página aqui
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

// Foto de um pedaço da JANELA: x e y contados do canto da tela. O recorte do
// puppeteer é em coordenadas do documento, e a foto "além da janela" (o padrão
// quando há recorte) redesenha a página inteira: mostra o alto do documento em
// vez da barra presa, perde o que é 3D e atrasa a troca de cor do cabeçalho.
async function fotoDaJanela(page, nome, { x = 0, y = 0, width, height }) {
  const rolagem = await page.evaluate(() => ({ x: window.scrollX, y: window.scrollY }));
  await page.screenshot({ path: path.join(SAIDA, nome), clip: { x: x + rolagem.x, y: y + rolagem.y, width, height }, captureBeyondViewport: false });
}

// Estado do que aparece, se desenha ou conta ao entrar na tela
const estadoDaPagina = () => {
  const escala = (el) => { const s = getComputedStyle(el, '::before').scale; return s === 'none' ? 1 : parseFloat(s); };
  return {
    invisiveis: [...document.querySelectorAll('[data-revelar]')].filter((e) => parseFloat(getComputedStyle(e).opacity) < 0.05).length,
    revelaveis: document.querySelectorAll('[data-revelar]').length,
    numeros: [...document.querySelectorAll('[data-contar]')].map((e) => e.textContent.trim()).join(' / '),
    fiosPorDesenhar: [...document.querySelectorAll('.numero, .agende__passos li, .resultado')].filter((e) => escala(e) < 0.99).length,
    chapasApagadas: [...document.querySelectorAll('.chapa > i')].filter((e) => parseFloat(getComputedStyle(e).opacity) < 0.05).length,
    fotoDoTopo: getComputedStyle(document.querySelector('.hero__foto')).opacity,
    duvidasAbertas: document.querySelectorAll('.pergunta[open]').length,
    animando: document.getAnimations().filter((a) => a.playState === 'running').length,
  };
};

const CASOS = {
  async cabecalho(browser) {
    for (const largura of [961, 980, 1000, 1024, 1100, 1200]) {
      const { page, erros } = await novaPagina(browser, { largura });
      await page.goto(URL, { waitUntil: 'load' }); await esperarPronto(page); await dormir(1600);
      const m = await page.evaluate(() => {
        const r = (s) => { const e = document.querySelector(s); const b = e.getBoundingClientRect(); return { l: Math.round(b.left), r: Math.round(b.right), w: Math.round(b.width) }; };
        const logo = r('.logo'), nav = r('.nav'), acoes = r('.header__acoes'), inner = r('.header__inner');
        const abas = [...document.querySelectorAll('.nav a')].map((a) => { const b = a.getBoundingClientRect(); return `${a.textContent.trim()}:${Math.round(b.left)}-${Math.round(b.right)}`; });
        const t = document.querySelector('.titulo');
        const linhasDoTitulo = [...t.querySelectorAll('.titulo__linha')].map((l) => Math.round(l.getBoundingClientRect().height / parseFloat(getComputedStyle(l).lineHeight)));
        return { logo, nav, acoes, inner, abas, sobrepoe: logo.r > nav.l || nav.r > acoes.l, passaDaJanela: acoes.r > innerWidth, folgaLogoNav: nav.l - logo.r, folgaNavAcoes: acoes.l - nav.r, linhasDoTitulo, fonteDoTitulo: getComputedStyle(t).fontSize };
      });
      log(`cabecalho ${largura}px: logo ${m.logo.l}-${m.logo.r} | nav ${m.nav.l}-${m.nav.r} | acoes ${m.acoes.l}-${m.acoes.r} | folgas ${m.folgaLogoNav}/${m.folgaNavAcoes} px ${m.sobrepoe ? 'SOBREPOE' : ''} ${m.passaDaJanela ? 'PASSA DA JANELA' : ''}`);
      log(`   abas: ${m.abas.join('  ')}`);
      log(`   título: ${m.fonteDoTitulo}, linhas por frase ${m.linhasDoTitulo.join(' e ')}`);
      await fotoDaJanela(page, `cabecalho-${largura}.png`, { width: largura, height: 80 });
      await page.screenshot({ path: path.join(SAIDA, `cabecalho-${largura}-topo.png`) });
      if (erros.length) log('   erros: ' + erros.join(' | '));
      await page.close();
    }
  },

  // A barra é clara ou escura conforme o que passa por baixo dela
  async zonas(browser) {
    for (const [largura, celular] of [[1440, false], [390, true]]) {
      for (const tema of ['light', 'dark']) {
        const { page, erros } = await novaPagina(browser, { largura, altura: celular ? 844 : 900, tema, celular });
        await page.goto(URL, { waitUntil: 'load' }); await esperarPronto(page); await dormir(1600);
        // Paradas: o alto da página, o começo de cada seção (a barra ainda sobre a
        // anterior), 120 px depois (a barra já sobre a seção) e o cartão de agendar
        const paradas = await page.evaluate((ids) => {
          const h = document.querySelector('.header').offsetHeight;
          const lista = [['alto da página', 0]];
          for (const id of ids) {
            const y = Math.round(document.getElementById(id).getBoundingClientRect().top + scrollY);
            lista.push([`chegando em ${id}`, y - h], [`dentro de ${id}`, y + 120]);
          }
          // O cartão de agendar tem margem dos lados: a barra só escurece quando
          // está inteira em cima dele (chegando e saindo, fica com as cores do tema)
          const cartao = document.querySelector('.agende__cartao').getBoundingClientRect();
          lista.push(['cartão de agendar chegando por baixo da barra', Math.round(cartao.top + scrollY - 30)]);
          lista.push(['sobre o cartão de agendar', Math.round(cartao.top + scrollY + 60)]);
          lista.push(['cartão de agendar saindo por cima', Math.round(cartao.bottom + scrollY - 50)]);
          return lista;
        }, SECOES);
        let n = 0;
        for (const [nome, y] of paradas) {
          await page.evaluate((y) => window.scrollTo(0, y), y);
          await dormir(900); // a troca de cor leva 0,45 s
          const m = await page.evaluate(() => {
            const cab = document.querySelector('.header');
            const lum = (c) => { const [r, g, b] = c.match(/\d+(\.\d+)?/g).map(Number); return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255; };
            const barra = cab.getBoundingClientRect();
            const linha = barra.height / 2;
            // A regra da página, refeita aqui: faixa de borda a borda vale pela linha do
            // meio da barra; cartão, só com a barra inteira em cima dele (fora os cantos)
            let cena = false, cartao = false;
            for (const c of document.querySelectorAll('main .cena-escura')) {
              const r = c.getBoundingClientRect();
              if (r.left <= 0.5 && r.right >= document.documentElement.clientWidth - 0.5) { if (r.top <= linha && r.bottom > linha) cena = true; }
              else { const raio = parseFloat(getComputedStyle(c).borderTopLeftRadius) || 0; if (r.top + raio <= barra.top && r.bottom - raio >= barra.bottom) { cena = true; cartao = true; } }
            }
            const letra = getComputedStyle(cab.querySelector('.logo__nome')).color;
            const veu = getComputedStyle(cab, '::before');
            return { escura: cab.classList.contains('cena-escura'), noCartao: cab.classList.contains('cena-cartao'), cenaAtras: cena, cartaoAtras: cartao, veuEsquerda: veu.left, letra, letraClara: lum(letra) > 0.5, temaEscuro: document.documentElement.dataset.tema === 'escuro', y: Math.round(scrollY) };
          });
          // Letra clara quando há cena escura atrás ou o tema é escuro; escura no resto
          const esperado = m.cenaAtras || m.temaEscuro;
          log(`zonas ${largura}px ${tema}: ${nome} (y ${m.y}) -> barra ${m.escura ? 'escura' : 'do tema'}${m.noCartao ? `, véu só no cartão (a ${m.veuEsquerda} da borda)` : ''}, letra ${m.letra} ${m.letraClara === esperado && m.escura === m.cenaAtras && m.noCartao === m.cartaoAtras ? 'ok' : 'REVER'}`);
          await fotoDaJanela(page, `zonas-${largura}-${tema}-${String(n++).padStart(2, '0')}.png`, { width: largura, height: 150 });
        }
        if (erros.length) log('   erros: ' + erros.join(' | '));
        await page.close();
      }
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
          if (el.closest('.hero__fundo, .visualmente-oculto, .ficha, .fichas')) continue; // fundo e desenho: cortados de propósito
          const r = el.getBoundingClientRect(); if (!r.width || !r.height) continue;
          if (r.right > L + 0.5 || r.left < -0.5) fora.push(`${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]} ${Math.round(r.left)}..${Math.round(r.right)}`);
        }
        const btn = document.querySelector('.agende__acao .btn');
        return { L, scrollW: raiz.scrollWidth, innerW: innerWidth, fora: fora.slice(0, 12), botao: btn ? `${btn.scrollWidth} em ${btn.clientWidth}` : '' };
      });
      log(`estreito ${largura}px ${celular ? 'celular' : 'desktop com barra'}: util ${m.L} (innerWidth ${m.innerW}) scrollWidth ${m.scrollW} ${m.scrollW > m.L ? 'TRANSBORDA' : 'ok'}; botão final ${m.botao}`);
      if (m.fora.length) log('   fora: ' + m.fora.join(' | '));
      const sufixo = `${largura}-${celular ? 'cel' : 'desk'}`;
      await page.screenshot({ path: path.join(SAIDA, `estreito-${sufixo}-topo.png`) });
      for (const id of SECOES) { await irPara(page, id, 1200); await page.screenshot({ path: path.join(SAIDA, `estreito-${sufixo}-${id}.png`) }); }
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
          html: document.documentElement.className || '(sem classe)', barra: cs('.header', 'position'),
          navVisibilidade: cs('.nav', 'visibility'), navOpacidade: cs('.nav', 'opacity'),
          toggle: cs('.menu-toggle', 'display'), tema: cs('.tema', 'display'), topo: cs('.topo', 'visibility'),
          escondidos: [...document.querySelectorAll('[data-revelar]')].filter((e) => parseFloat(getComputedStyle(e).opacity) < 0.05).length,
          titulo: cs('.titulo__linha', 'opacity'), foto: cs('.hero__foto', 'opacity'),
          chapasApagadas: [...document.querySelectorAll('.chapa > i')].filter((e) => parseFloat(getComputedStyle(e).opacity) < 0.05).length,
          numeros: [...document.querySelectorAll('[data-contar]')].map((e) => e.textContent.trim()).join(' / '),
          duvidas: document.querySelectorAll('.pergunta').length, abertas: document.querySelectorAll('.pergunta[open]').length,
          transborda: document.documentElement.scrollWidth > document.documentElement.clientWidth,
        };
      });
      log(`sem-js ${largura}px: ${JSON.stringify(m)}`);
      await page.screenshot({ path: path.join(SAIDA, `sem-js-${largura}-topo.png`) });
      for (const id of SECOES) {
        await page.evaluate((id) => scrollTo(0, document.getElementById(id).getBoundingClientRect().top + scrollY), id); await dormir(300);
        await page.screenshot({ path: path.join(SAIDA, `sem-js-${largura}-${id}.png`) });
      }
      // Sem JavaScript a dúvida abre e fecha pelo próprio navegador (<details>)
      await page.click('.pergunta:nth-of-type(3) summary'); await dormir(300);
      log(`sem-js ${largura}px: depois de clicar na 3ª dúvida, abertas = ${await page.evaluate(() => document.querySelectorAll('.pergunta[open]').length)}`);
      await page.close();
    }
  },

  async impressao(browser) {
    const { page, erros } = await novaPagina(browser, { largura: 1440 });
    await page.goto(URL, { waitUntil: 'load' }); await esperarPronto(page); await dormir(1500);
    // Texto pintado com fundo recortado (background-clip: text, com a letra
    // transparente). O papel sai sem os fundos, e esse texto some: no modo de
    // impressão não pode sobrar nenhum. Na tela, a lista serve de comparação.
    const pintados = () => [...document.querySelectorAll('body *')]
      .filter((e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.nodeValue.trim()))
      .filter((e) => e.getClientRects().length && getComputedStyle(e).webkitTextFillColor === 'rgba(0, 0, 0, 0)')
      .map((e) => `${e.tagName.toLowerCase()}${typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/).join('.') : ''} "${e.textContent.trim().slice(0, 18)}"`);
    const naTela = await page.evaluate(pintados);
    log(`impressao: na tela, ${naTela.length} texto(s) pintado(s) com degradê: ${naTela.join(', ') || 'nenhum'}`);
    // Sem rolar: quem manda imprimir logo que abre
    await page.emulateMediaType('print'); await dormir(500);
    log('impressao sem rolar: ' + JSON.stringify(await page.evaluate(estadoDaPagina)));
    const noPapel = await page.evaluate(pintados);
    log(`impressao: no papel, texto que some sem os fundos: ${noPapel.length ? 'REVER ' + noPapel.join(', ') : 'nenhum'}`);
    await page.screenshot({ path: path.join(SAIDA, 'impressao-sem-rolar.png'), fullPage: true });
    // Os PDFs saem como a pessoa imprime sem mexer em nada: sem os "gráficos de
    // fundo". O terceiro, com os fundos ligados, é só para comparar.
    await page.pdf({ path: path.join(SAIDA, 'impressao-sem-rolar.pdf'), format: 'A4', printBackground: false });
    await page.pdf({ path: path.join(SAIDA, 'impressao-com-fundos.pdf'), format: 'A4', printBackground: true });
    await page.emulateMediaType(null);
    // Depois de ler até o fim
    await page.evaluate(async () => { const d = (ms) => new Promise((r) => setTimeout(r, ms)); for (let y = 0; y < document.documentElement.scrollHeight; y += 450) { scrollTo(0, y); await d(150); } await d(1500); scrollTo(0, 0); await d(500); });
    await page.emulateMediaType('print'); await dormir(500);
    log('impressao depois de ler tudo: ' + JSON.stringify(await page.evaluate(estadoDaPagina)));
    await page.screenshot({ path: path.join(SAIDA, 'impressao-depois-de-ler.png'), fullPage: true });
    await page.pdf({ path: path.join(SAIDA, 'impressao-depois-de-ler.pdf'), format: 'A4', printBackground: false });
    if (erros.length) log('   erros: ' + erros.join(' | '));
    await page.close();
  },

  async ancora(browser) {
    for (const hash of ['#%E0%A4%A', '#nao-existe', '#resultados', '#case', '#duvidas', '#agendar']) {
      const { page, erros } = await novaPagina(browser, { largura: 1440 });
      await page.goto(URL + hash, { waitUntil: 'load' });
      try { await esperarPronto(page); } catch (e) { log(`ancora ${hash}: ${e.message}`); }
      await dormir(2600);
      const m = await page.evaluate((hash) => {
        let nome = hash.slice(1);
        try { nome = decodeURIComponent(nome); } catch (e) { /* # malformado: fica como veio */ }
        const alvo = document.getElementById(nome.replace(/[^\w-]/g, ''));
        return { y: Math.round(scrollY), endereco: location.hash || '(sem #)', aba: (document.querySelector('.nav a[aria-current]') || {}).textContent,
          foco: document.activeElement.id || document.activeElement.tagName,
          topoDoAlvo: alvo ? Math.round(alvo.getBoundingClientRect().top) : null, barra: document.querySelector('.header').offsetHeight };
      }, hash).catch(() => null);
      if (!m) { log(`ancora ${hash}: não deu para medir${erros.length ? '  ERROS: ' + erros.join(' | ') : ''}`); await page.close(); continue; }
      log(`ancora ${hash}: rolagem ${m.y} px, endereço ${m.endereco}, aba acesa ${m.aba || 'nenhuma'}, foco ${m.foco}${m.topoDoAlvo === null ? '' : `, alvo a ${m.topoDoAlvo} px do alto (barra ${m.barra})`}${erros.length ? '  ERROS: ' + erros.join(' | ') : ''}`);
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
    // Troca de tema numa seção clara: a foto mostra o tema novo por inteiro
    await irPara(page, 'duvidas', 1200);
    await page.click('.tema'); await dormir(1600);
    await page.screenshot({ path: path.join(SAIDA, 'tema-2x-duvidas.png') });
    if (erros.length) log('   erros: ' + erros.join(' | '));
    await page.close();
  },

  async mouse(browser) {
    for (const tema of ['light', 'dark']) {
      const { page, erros } = await novaPagina(browser, { largura: 1440, tema });
      await page.goto(URL, { waitUntil: 'load' }); await esperarPronto(page); await dormir(2600);
      const contraste = await page.evaluate(() => {
        const lum = (c) => { const [r, g, b] = c.match(/\d+(\.\d+)?/g).map(Number); const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
        window.__contraste = (el) => { const cs = getComputedStyle(el); const a = lum(cs.color), b = lum(cs.backgroundColor); return ((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)).toFixed(2) + ':1 (' + cs.color + ' sobre ' + cs.backgroundColor + ')'; };
        return window.__contraste(document.querySelector('.nav .btn'));
      });
      log(`mouse ${tema}: botão do cabeçalho em repouso ${contraste}`);
      await page.hover('.nav .btn'); await dormir(600);
      log(`mouse ${tema}: botão do cabeçalho com mouse ${await page.evaluate(() => window.__contraste(document.querySelector('.nav .btn')))}`);
      await page.hover('.nav a[href="#resultados"]'); await dormir(500);
      await fotoDaJanela(page, `mouse-${tema}-aba.png`, { width: 1440, height: 80 });
      await page.hover('.tema'); await dormir(700);
      await fotoDaJanela(page, `mouse-${tema}-tema.png`, { x: 1000, width: 440, height: 80 });
      // A pilha de chapas inclina com o mouse (mola): canto de cima à direita do topo
      await page.mouse.move(1300, 200); await dormir(1200);
      const inclina = await page.evaluate(() => { const p = document.querySelector('.bundle__pilha'); return { bx: p.style.getPropertyValue('--bx'), by: p.style.getPropertyValue('--by') }; });
      log(`mouse ${tema}: pilha com o mouse no canto do topo -> --bx ${inclina.bx || '(vazio)'}, --by ${inclina.by || '(vazio)'}`);
      await page.screenshot({ path: path.join(SAIDA, `mouse-${tema}-pilha.png`) });
      await page.hover('.hero__acoes .btn--contorno'); await dormir(600);
      await fotoDaJanela(page, `mouse-${tema}-botao-contorno.png`, { y: 380, width: 900, height: 300 });
      await irPara(page, 'resultados', 2000);
      await page.hover('.fichas-janela'); await dormir(900); // o carrossel para com o mouse em cima
      await page.screenshot({ path: path.join(SAIDA, `mouse-${tema}-resultado.png`) });
      await irPara(page, 'duvidas', 2000);
      await page.hover('.pergunta:nth-of-type(3) summary'); await dormir(700);
      await page.screenshot({ path: path.join(SAIDA, `mouse-${tema}-duvida.png`) });
      await irPara(page, 'agendar', 1800);
      await page.hover('.agende__acao .btn'); await dormir(700);
      log(`mouse ${tema}: botão final com mouse ${await page.evaluate(() => window.__contraste(document.querySelector('.agende__acao .btn')))}`);
      await page.screenshot({ path: path.join(SAIDA, `mouse-${tema}-agendar.png`) });
      // Mouse por coordenadas: o hover() do puppeteer rola a página para o elemento fixo
      const caixa = await (await page.$('.topo')).boundingBox();
      await page.mouse.move(caixa.x + caixa.width / 2, caixa.y + caixa.height / 2); await dormir(600);
      await fotoDaJanela(page, `mouse-${tema}-topo.png`, { x: 1240, y: 700, width: 200, height: 200 });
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
      // 3 s: a etiqueta do bundle é a última a entrar (2,4 s depois de a página ficar pronta)
      await page.goto(URL, { waitUntil: 'load' }); await esperarPronto(page); await dormir(3000);
      log(`forcado ${tema}: forced-colors ativo? ${await page.evaluate(() => matchMedia('(forced-colors: active)').matches)}`);
      // O símbolo do logo segue o fundo do sistema, e a etiqueta do bundle usa as cores dele
      log(`forcado ${tema}: ${JSON.stringify(await page.evaluate(() => {
        const cs = (el) => getComputedStyle(el);
        const [colorido, branco] = document.querySelectorAll('.logo__simbolo img');
        const etiqueta = document.querySelector('.bundle__etiqueta');
        return { simboloColorido: cs(colorido).opacity, simboloBranco: cs(branco).opacity, etiquetaFundo: cs(etiqueta).backgroundColor, etiquetaLetra: cs(etiqueta.querySelector('.bundle__codigo')).color, etiquetaOpacidade: cs(etiqueta).opacity };
      }))}`);
      await page.screenshot({ path: path.join(SAIDA, `forcado-${tema}-hero.png`) });
      for (const id of SECOES) { await irPara(page, id, 1800); await page.screenshot({ path: path.join(SAIDA, `forcado-${tema}-${id}.png`) }); }
      await page.close();
      // No celular: as três barras do botão do menu aparecem? E o menu aberto?
      const cel = await novaPagina(browser, { largura: 390, altura: 844, tema, celular: true });
      const cdpCel = await cel.page.createCDPSession();
      await cdpCel.send('Emulation.setEmulatedMedia', { features: [{ name: 'forced-colors', value: 'active' }, { name: 'prefers-color-scheme', value: tema }] });
      await cel.page.goto(URL, { waitUntil: 'load' }); await esperarPronto(cel.page); await dormir(2000);
      log(`forcado ${tema} 390px: barras do botão do menu ${await cel.page.evaluate(() => getComputedStyle(document.querySelector('.menu-toggle span')).backgroundColor)}, disco do seletor ${await cel.page.evaluate(() => getComputedStyle(document.querySelector('.tema__botao')).backgroundColor)}`);
      await cel.page.screenshot({ path: path.join(SAIDA, `forcado-${tema}-390-topo.png`) });
      await cel.page.click('.menu-toggle'); await dormir(900);
      await cel.page.screenshot({ path: path.join(SAIDA, `forcado-${tema}-390-menu.png`) });
      await cel.page.close();
    }
  },

  async reduzido(browser) {
    const { page, erros } = await novaPagina(browser, { largura: 1440, midias: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
    await page.goto(URL, { waitUntil: 'load' }); await esperarPronto(page); await dormir(600);
    await page.screenshot({ path: path.join(SAIDA, 'reduzido-hero.png') });
    log('reduzido (no topo, logo ao abrir): ' + JSON.stringify(await page.evaluate(estadoDaPagina)));
    for (const id of SECOES) { await irPara(page, id, 250); await page.screenshot({ path: path.join(SAIDA, `reduzido-${id}.png`) }); }
    log('reduzido (no fim, sem esperar): ' + JSON.stringify(await page.evaluate(estadoDaPagina)));
    await page.evaluate(() => { const s = document.querySelectorAll('.pergunta summary')[2]; s.scrollIntoView({ block: 'center' }); s.click(); }); await dormir(150);
    await page.screenshot({ path: path.join(SAIDA, 'reduzido-duvida.png') });
    // O mouse não inclina a pilha
    await page.evaluate(() => scrollTo(0, 0)); await dormir(200);
    await page.mouse.move(1300, 200); await dormir(600);
    log('reduzido: pilha com o mouse em cima -> --bx ' + (await page.evaluate(() => document.querySelector('.bundle__pilha').style.getPropertyValue('--bx')) || '(vazio, parada)'));
    if (erros.length) log('   erros: ' + erros.join(' | '));
    await page.close();
  },

  async teclado(browser) {
    const { page, erros } = await novaPagina(browser, { largura: 1440 });
    await page.goto(URL, { waitUntil: 'load' }); await esperarPronto(page); await dormir(1200);
    const foco = () => page.evaluate(() => {
      const a = document.activeElement;
      const nome = (a.getAttribute('aria-label') || a.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 34);
      // A marca do foco: contorno no próprio elemento, no ::after dele ou num filho (o trilho do seletor de tema)
      const marca = [a, ...a.querySelectorAll('*')].some((e) => getComputedStyle(e).outlineStyle !== 'none') || getComputedStyle(a, '::after').outlineStyle !== 'none';
      return `${a.tagName.toLowerCase()}.${String(a.className).split(' ')[0]}${a.id ? '#' + a.id : ''} "${nome}" marca:${marca}`;
    });
    // Tab a partir do alto: a ordem das paradas até o fim da página
    const paradas = [];
    for (let i = 0; i < 26; i++) {
      await page.keyboard.press('Tab'); await dormir(140);
      const p = await foco();
      if (paradas.length && p === paradas[paradas.length - 1]) break;
      paradas.push(p);
      if (p.startsWith('button.topo')) break;
    }
    log('teclado: ordem do Tab a partir do alto:\n   ' + paradas.join('\n   '));
    // Abrir e fechar uma dúvida pelo teclado
    await irPara(page, 'duvidas', 1800);
    await page.evaluate(() => document.querySelectorAll('.pergunta summary')[1].focus());
    log('teclado: foco na 2ª dúvida -> ' + await foco());
    await page.keyboard.press('Enter'); await dormir(900);
    log('teclado: Enter -> aberta? ' + await page.evaluate(() => document.querySelectorAll('.pergunta')[1].open) + '; foco ' + await foco());
    await page.screenshot({ path: path.join(SAIDA, 'teclado-duvida-aberta.png') });
    await page.keyboard.press('Space'); await dormir(900);
    log('teclado: Espaço -> aberta? ' + await page.evaluate(() => document.querySelectorAll('.pergunta')[1].open));
    await page.keyboard.press('Tab'); await dormir(200);
    log('teclado: Tab -> ' + await foco());
    // Enter numa aba do cabeçalho: a página rola e o foco vai para a seção
    await page.evaluate(() => { scrollTo(0, 0); document.querySelector('.nav a[href="#case"]').focus(); }); await dormir(400);
    await page.keyboard.press('Enter'); await dormir(2600);
    log('teclado: Enter na aba "Case" -> rolagem ' + await page.evaluate(() => Math.round(scrollY)) + ' px, foco ' + await foco());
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
    if (!CASOS[nome]) { log(`   caso desconhecido (existem: ${Object.keys(CASOS).join(', ')})`); continue; }
    try { await CASOS[nome](browser); } catch (e) { log(`   FALHOU: ${e.message}`); }
  }
  // Rodada de alguns casos só: o relatório completo da última rodada inteira fica guardado
  fs.writeFileSync(path.join(SAIDA, process.argv[2] ? 'relatorio-parcial.txt' : 'relatorio.txt'), linhas.join('\n'));
  await browser.close();
  srv.close();
})().catch((e) => { console.error(e); process.exit(1); });

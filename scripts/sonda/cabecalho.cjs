// Precisa do Chrome instalado e de `npm install` dentro de scripts/sonda/ (puppeteer-core).
// Rodar a partir de qualquer pasta: node scripts/sonda/cabecalho.cjs
//
// O alto da tela: a prévia do cabeçalho da Homio (cabecalho-homio/) e o índice da
// página (.indice, interface/navegacao.js e cena.js). Cada linha diz "ok" ou "REVER".
//   medidas    a prévia tem as medidas do site de verdade, no alto e rolada
//   produto    o painel "Produto" com o mouse, o toque e o teclado
//   gaveta     o painel do celular: foco, Esc, X, links, resto da página parado
//   indice     onde ele nasce, onde para, as cores dele em cada trecho, a agenda
//   abas       clicar leva à seção certa; a aba acende; o traço tem a largura do texto
//   foco       Tab e Shift+Tab: o que recebe o foco nunca fica escondido atrás das barras
//   janela     a janela estreita e alarga no meio da página: o índice some e volta suave
//   outros     sem JavaScript, "reduzir movimento", cores forçadas e papel
//
// Uso: node scripts/sonda/cabecalho.cjs [caso,caso...] [endereço]
//   sem nada, roda tudo na página desta pasta
//   com endereço, mede outra página (o site de verdade), só no caso "medidas":
//   node scripts/sonda/cabecalho.cjs medidas https://www.homio.com.br/granito
// Fotos em <projeto>/.tmp/cabecalho/.

const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');
const http = require('http');

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const RAIZ = path.resolve(__dirname, '..', '..'); // a pasta do projeto, mesmo com espaço no caminho
const SAIDA = path.join(RAIZ, '.tmp', 'cabecalho');
const PORTA = 5594;
const URL = process.argv[3] || `http://127.0.0.1:${PORTA}/index.html`;
const NO_SITE = !!process.argv[3];
fs.mkdirSync(SAIDA, { recursive: true });

const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
const servidor = () => new Promise((ok) => {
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

const dormir = (ms) => new Promise((r) => setTimeout(r, ms));
let rever = 0;
let certos = 0;
function conferir(nome, certo, visto) {
  if (certo) certos++; else rever++;
  console.log(`  ${certo ? 'ok   ' : 'REVER'} ${nome}${visto === undefined ? '' : `  (${typeof visto === 'string' ? visto : JSON.stringify(visto)})`}`);
}
const perto = (a, b, folga = 1.6) => Math.abs(a - b) <= folga;

async function abrir(browser, { largura = 1440, altura = 900, celular = false, midias = [], js = true, hash = '' } = {}) {
  const page = await browser.newPage();
  page.erros = [];
  page.on('pageerror', (e) => page.erros.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') page.erros.push(m.text()); });
  await page.setViewport({ width: largura, height: altura, isMobile: celular, hasTouch: celular });
  if (midias.length) await (await page.createCDPSession()).send('Emulation.setEmulatedMedia', { features: midias });
  if (!js) await page.setJavaScriptEnabled(false);
  await page.goto(URL + hash, { waitUntil: 'load' });
  if (js && !NO_SITE) {
    for (let t = 0; t < 100 && !(await page.evaluate(() => window.homioPronto && document.documentElement.classList.contains('pronto'))); t++) await dormir(150);
  }
  await dormir(NO_SITE ? 2500 : 2200);
  return page;
}
const rolar = async (page, y, espera = 900) => { await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), y); await dormir(espera); };
const foto = (page, nome) => page.screenshot({ path: path.join(SAIDA, nome + '.png') });
const topoDe = (page, seletor) => page.evaluate((s) => document.querySelector(s).getBoundingClientRect().top + window.scrollY, seletor);
// A caixa de um elemento, e o que ele tem de cor
const caixa = (page, seletor) => page.evaluate((s) => {
  const el = document.querySelector(s);
  if (!el) return null;
  const r = el.getBoundingClientRect();
  const c = getComputedStyle(el);
  return { x: r.left, y: r.top, w: r.width, h: r.height, fundo: c.backgroundColor, letra: c.color, vis: c.visibility, op: +c.opacity, raio: c.borderTopLeftRadius };
}, seletor);

// Os mesmos pontos na prévia e no site: o site não tem classes próprias, então lá
// se acha pelo texto e pela posição
const pontos = (page) => page.evaluate(() => {
  const barra = document.querySelector('header');
  const r = (el) => { if (!el) return null; const b = el.getBoundingClientRect(); return [b.left, b.top, b.width, b.height].map((v) => +v.toFixed(1)); };
  const comTexto = (t) => [...barra.querySelectorAll('a, button')].filter((e) => e.getBoundingClientRect().width && e.textContent.trim() === t)[0];
  const logo = [...barra.querySelectorAll('img')].find((i) => i.getBoundingClientRect().width);
  const cor = getComputedStyle(barra);
  const agendar = comTexto('Agendar demonstração') || comTexto('Agendar Demonstração');
  return {
    barra: r(barra), logo: r(logo), produto: r(comTexto('Produto')), blog: r(comTexto('Blog')), idioma: r(comTexto('EN')), entrar: r(comTexto('Entrar')), agendar: r(agendar),
    fundo: cor.backgroundColor, raio: cor.borderTopLeftRadius, fundoAgendar: agendar && getComputedStyle(agendar).backgroundColor, letraItem: comTexto('Blog') && getComputedStyle(comTexto('Blog')).color,
  };
});

const CASOS = {
  // As medidas do site, tiradas dele em 16/12/2026 (node scripts/sonda/cabecalho.cjs medidas https://www.homio.com.br/granito)
  async medidas(browser) {
    const SITE = {
      1920: { alto: { logo: [361, 25.5, 110.4, 28], agendar: [1358.6, 19.3, 200.5, 40.5], idioma: [1197.7, 24.5, 57, 30] }, rolado: { barra: [340, 14, 1240, 70], logo: [362, 35, 110.4, 28] } },
      1100: { rolado: { barra: [27.5, 14, 1045, 70] } },
      1024: { rolado: { barra: [25.6, 14, 972.8, 70] } },
    };
    for (const largura of [1920, 1440, 1100, 1024, 390]) {
      const page = await abrir(browser, { largura, altura: largura === 390 ? 844 : 900, celular: largura === 390 });
      const alto = await pontos(page);
      await foto(page, `medidas-${largura}-alto`);
      await rolar(page, 900);
      const rolado = await pontos(page);
      await foto(page, `medidas-${largura}-rolado`);
      console.log(`  ${largura} alto   ${JSON.stringify(alto)}\n  ${largura} rolado ${JSON.stringify(rolado)}`);
      const certo = SITE[largura];
      if (certo && !NO_SITE) {
        for (const [quando, lido] of [['alto', alto], ['rolado', rolado]]) {
          for (const [nome, valor] of Object.entries(certo[quando] || {})) conferir(`${largura} ${quando}: ${nome} igual ao site`, valor.every((v, i) => perto(v, lido[nome][i])), lido[nome]);
        }
      }
      if (!NO_SITE) conferir(`${largura}: a barra rolada acaba em 84 px`, perto(rolado.barra[1] + rolado.barra[3], 84, 0.5), rolado.barra);
      await page.close();
    }
  },

  async produto(browser) {
    const page = await abrir(browser);
    const aberto = () => page.evaluate(() => { const p = document.querySelector('.cabecalho__painel'); return getComputedStyle(p).visibility === 'visible' && +getComputedStyle(p).opacity > 0.9 && document.querySelector('.cabecalho__produto button').getAttribute('aria-expanded') === 'true'; });
    conferir('fechado ao abrir a página', !(await aberto()));
    await page.hover('.cabecalho__produto button'); await dormir(500);
    conferir('abre com o mouse em cima', await aberto());
    await foto(page, 'produto-aberto');
    await page.click('.cabecalho__produto button'); await dormir(300);
    conferir('clicar com o mouse não fecha na cara', await aberto());
    const painel = await caixa(page, '.cabecalho__painel');
    await page.mouse.move(painel.x + 60, painel.y + 70, { steps: 8 }); await dormir(500);
    conferir('continua aberto com o mouse no painel', await aberto());
    await page.mouse.move(700, 600, { steps: 4 }); await dormir(700);
    conferir('fecha quando o mouse sai', !(await aberto()));
    await page.focus('.cabecalho__produto button'); await page.keyboard.press('Enter'); await dormir(400);
    conferir('abre com Enter', await aberto());
    await page.keyboard.press('Tab');
    conferir('o Tab entra no painel', await page.evaluate(() => document.activeElement.textContent.trim()) === 'Gestão de Vendas');
    await page.keyboard.press('Escape'); await dormir(400);
    conferir('Esc fecha e devolve o foco', !(await aberto()) && await page.evaluate(() => document.activeElement.textContent.trim() === 'Produto'));
    await page.keyboard.press('Enter'); await dormir(300);
    for (let i = 0; i < 5; i++) await page.keyboard.press('Tab');
    await dormir(400);
    conferir('sair com o Tab fecha', !(await aberto()), await page.evaluate(() => document.activeElement.textContent.trim()));
    conferir('sem erro no console', !page.erros.length, page.erros);
    await page.close();
  },

  async gaveta(browser) {
    for (const y of [0, 1400]) {
      const page = await abrir(browser, { largura: 390, altura: 844, celular: true });
      await rolar(page, y);
      await page.tap('.cabecalho__abrir'); await dormir(600);
      const g = await caixa(page, '.gaveta');
      conferir(`rolagem ${y}: o painel cobre a tela inteira`, g && perto(g.x, 0) && perto(g.y, 0) && perto(g.w, 390) && perto(g.h, 844), g && [g.x, g.y, g.w, g.h]);
      await foto(page, `gaveta-${y}`);
      const estado = () => page.evaluate(() => ({ foco: (document.activeElement.getAttribute('aria-label') || document.activeElement.textContent.trim()).slice(0, 40), parado: document.querySelector('main').inert && document.querySelector('.cabecalho').inert, escondida: document.querySelector('.gaveta').hidden }));
      let e = await estado();
      conferir('o foco vai para o X e o resto da página para', e.foco === 'Fechar menu' && e.parado, e);
      await page.tap('.gaveta [aria-controls="gaveta-produto"]'); await dormir(400);
      conferir('"Produto" abre a lista', await page.evaluate(() => !document.getElementById('gaveta-produto').hidden));
      await foto(page, `gaveta-${y}-produto`);
      const dentro = await page.evaluate(async () => [...document.querySelectorAll('.gaveta a, .gaveta button')].filter((el) => el.getBoundingClientRect().height < 34).map((el) => el.textContent.trim() + ' ' + el.getBoundingClientRect().height));
      conferir('tudo no painel tem altura para o dedo', !dentro.length, dentro);
      await page.keyboard.press('Escape'); await dormir(600);
      e = await estado();
      conferir('Esc fecha, solta a página e devolve o foco', e.escondida && !e.parado && e.foco === 'Abrir menu', e);
      await page.tap('.cabecalho__abrir'); await dormir(600);
      await page.tap('.gaveta__agendar'); await dormir(2400);
      const ag = await caixa(page, '#agendar');
      e = await estado();
      conferir('"Agendar demonstração" fecha o painel e leva à agenda', e.escondida && !e.parado && ag.y <= 84.5 && ag.y > -600, [Math.round(ag.y), e]);
      conferir('sem erro no console', !page.erros.length, page.erros);
      await page.close();
    }
  },

  async indice(browser) {
    for (const [largura, altura, celular] of [[1440, 900, false], [1024, 768, false], [961, 620, false], [1440, 600, false], [960, 900, false], [768, 1024, true], [390, 844, true], [320, 640, true]]) {
      const page = await abrir(browser, { largura, altura, celular });
      const acompanha = largura >= 961 && altura >= 620;
      const nome = `${largura}x${altura}`;
      const virada = await topoDe(page, '#plataforma');
      const fimDoTopo = await page.evaluate(() => document.querySelector('.hero').getBoundingClientRect().bottom + window.scrollY);
      await rolar(page, Math.max(0, virada - altura / 2));
      let i = await caixa(page, '.indice');
      const meio = i.y + i.h / 2 + await page.evaluate(() => window.scrollY);
      conferir(`${nome}: nasce no meio da virada, sem empurrar nada`, perto(meio, virada, 1) && perto(fimDoTopo, virada, 0.6), { meio: Math.round(meio), virada: Math.round(virada), fimDoTopo: Math.round(fimDoTopo) });
      const estado = () => page.evaluate(() => { const el = document.querySelector('.indice'); const c = getComputedStyle(el.querySelector('.nav a:not([aria-current])')); return { escuro: el.classList.contains('cena-escura'), recolhido: el.classList.contains('recolhido'), letra: c.color }; });
      let e = await estado();
      conferir(`${nome}: claro na virada`, !e.escuro && !e.recolhido, e);
      const abas = await page.evaluate(() => [...document.querySelectorAll('.nav a')].map((a) => { const r = a.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height), a.scrollWidth <= a.clientWidth + 1]; }));
      conferir(`${nome}: abas com 42 px ou mais de altura e sem corte`, abas.every(([, h, cabe]) => h >= 42 && cabe), abas);
      // Rola até cada trecho e vê onde ele está e de que cor
      for (const [trecho, seletor, somar, escuro] of [['claro', '#plataforma', 500, false], ['case', '#case', 500, true], ['dúvidas', '#duvidas', 200, false]]) {
        await rolar(page, await topoDe(page, seletor) + somar, 1000);
        i = await caixa(page, '.indice');
        e = await estado();
        if (acompanha) conferir(`${nome}: em "${trecho}", a 92 px do alto e ${escuro ? 'escuro' : 'claro'}`, perto(i.y, 92, 0.6) && e.escuro === escuro && !e.recolhido, { y: i.y, ...e });
        else conferir(`${nome}: em "${trecho}", ficou lá em cima`, i.y < -54, Math.round(i.y));
      }
      if (acompanha) {
        await rolar(page, await topoDe(page, '#agendar'), 1000);
        e = { ...await estado(), ...await caixa(page, '.indice') };
        conferir(`${nome}: na agenda, recolhido`, e.recolhido && e.vis === 'hidden' && e.op === 0, { vis: e.vis, op: e.op });
        await rolar(page, await topoDe(page, '#duvidas') + 100, 1000);
        e = { ...await estado(), ...await caixa(page, '.indice') };
        conferir(`${nome}: subindo, volta`, !e.recolhido && e.vis === 'visible' && e.op === 1, { vis: e.vis, op: e.op });
      }
      conferir(`${nome}: sem transbordo e sem erro`, await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth) && !page.erros.length, page.erros);
      await page.close();
    }
  },

  async abas(browser) {
    for (const [largura, altura, celular] of [[1440, 900, false], [390, 844, true]]) {
      const page = await abrir(browser, { largura, altura, celular });
      for (const id of ['plataforma', 'resultados', 'case', 'duvidas']) {
        await rolar(page, Math.max(0, await topoDe(page, '#plataforma') - altura / 2), 700); // o índice à vista, no lugar dele
        await page.click(`.nav a[href="#${id}"]`); await dormir(2300);
        const m = await page.evaluate((id) => {
          const aba = document.querySelector('.nav [aria-current]');
          const ind = document.querySelector('.nav__indicador').getBoundingClientRect();
          const alcance = document.createRange(); if (aba) alcance.selectNodeContents(aba);
          const t = aba ? alcance.getBoundingClientRect() : { left: 0, right: 0 };
          return { topo: +document.getElementById(id).getBoundingClientRect().top.toFixed(1), aba: aba && aba.getAttribute('href'), foco: document.activeElement.id, traco: [ind.left - t.left, ind.right - t.right].map((v) => +v.toFixed(1)), visivel: document.querySelector('.nav__indicador').classList.contains('visivel') };
        }, id);
        conferir(`${largura}: aba ${id} leva à seção, logo abaixo do cabeçalho`, perto(m.topo, 84, 1) && m.foco === id, m);
        conferir(`${largura}: aba ${id} acesa, com o traço na largura do texto`, m.aba === '#' + id && m.visivel && m.traco.every((v) => Math.abs(v) <= 1.5), m.traco);
      }
      if (!celular) {
        await page.click('.indice__nome'); await dormir(2200);
        conferir('o nome leva ao começo, sem aba acesa', await page.evaluate(() => window.scrollY === 0 && !document.querySelector('.nav [aria-current]') && document.activeElement.id === 'topo'));
        await page.click('.cabecalho__agendar'); await dormir(2200);
        conferir('o botão do cabeçalho leva à agenda', await page.evaluate(() => document.getElementById('agendar').getBoundingClientRect().top <= 84.5 && document.activeElement.id === 'agendar'));
        await page.evaluate(() => document.querySelector('.topo').click()); await dormir(2200);
        conferir('"Voltar ao topo" volta', await page.evaluate(() => window.scrollY === 0));
      }
      await page.close();
    }
    for (const hash of ['#case', '#agendar']) {
      const page = await abrir(browser, { hash });
      await dormir(1600);
      conferir(`chegar com ${hash} leva até lá`, await page.evaluate((h) => { const t = document.querySelector(h).getBoundingClientRect().top; return t <= 84.5 && window.scrollY > 1000 && !location.hash; }, hash));
      await page.close();
    }
  },

  async foco(browser) {
    for (const [largura, altura] of [[1440, 900], [1024, 640], [800, 700]]) {
      const page = await abrir(browser, { largura, altura });
      // O que está com o foco aparece inteiro, fora de baixo do cabeçalho (84 px) e do índice (146 px, quando ele está lá)
      const visto = () => page.evaluate(() => {
        const a = document.activeElement;
        if (!a || a === document.body || a.closest('.cabecalho, .gaveta') || a.matches('.cabecalho__pular')) return null;
        const r = a.getBoundingClientRect();
        const el = document.querySelector('.indice');
        const i = el.getBoundingClientRect();
        const indiceAtivo = !el.contains(a) && !el.classList.contains('recolhido') && i.top > 0 && r.left < i.right && r.right > i.left;
        const teto = a.closest('.indice') ? 84 : indiceAtivo && i.top < 100 ? i.bottom : 84;
        return { nome: (a.getAttribute('aria-label') || a.textContent).trim().replace(/\s+/g, ' ').slice(0, 34), topo: Math.round(r.top), base: Math.round(r.bottom), teto: Math.round(teto), alto: r.height > window.innerHeight - 160 };
      });
      for (const [sentido, tecla] of [['Tab', 'Tab'], ['Shift+Tab', 'Shift']]) {
        if (sentido === 'Shift+Tab') { await rolar(page, 1e6); await page.focus('.topo'); await page.keyboard.down('Shift'); }
        const ruins = [];
        let passos = 0;
        for (let n = 0; n < 40; n++) {
          await page.keyboard.press('Tab'); await dormir(160);
          const v = await visto();
          if (!v) { if (passos > 5) break; continue; }
          passos++;
          if (!v.alto && (v.topo < v.teto - 1 || v.base > altura + 1)) ruins.push(v);
        }
        if (tecla === 'Shift') await page.keyboard.up('Shift');
        conferir(`${largura}x${altura}: ${sentido}, ${passos} paradas, nada escondido atrás das barras`, passos > 12 && !ruins.length, ruins.slice(0, 4));
      }
      await page.close();
    }
  },

  async janela(browser) {
    const page = await abrir(browser);
    await rolar(page, await topoDe(page, '#plataforma') + 900);
    const seguir = async (largura) => {
      await page.evaluate(() => {
        window.__serie = [];
        const t0 = performance.now();
        const ver = () => { const el = document.querySelector('.indice'); const r = el.getBoundingClientRect(); window.__serie.push([Math.round(performance.now() - t0), +(+getComputedStyle(el).opacity).toFixed(2), Math.round(r.top)]); if (performance.now() - t0 < 1500) requestAnimationFrame(ver); };
        requestAnimationFrame(ver);
      });
      await page.setViewport({ width: largura, height: 900 });
      await dormir(1800);
      return page.evaluate(() => window.__serie);
    };
    // Dentro da tela, a opacidade nunca pula mais do que um degrau de animação
    const pulos = (serie) => { const ruins = []; for (let n = 1; n < serie.length; n++) { const [a, b] = [serie[n - 1], serie[n]]; const na = (s) => (s[2] > -54 && s[2] < 900 ? s[1] : 0); if (Math.abs(na(a) - na(b)) > 0.55) ruins.push([a, b]); } return ruins; };
    let s = await seguir(900);
    conferir('estreitando: o índice some aos poucos', !pulos(s).length && s[s.length - 1][2] < -54, pulos(s));
    s = await seguir(1440);
    conferir('alargando: o índice volta aos poucos', !pulos(s).length && s[s.length - 1][1] === 1 && Math.abs(s[s.length - 1][2] - 92) < 2, pulos(s));
    // No topo, com a virada à vista, ele está no mesmo lugar nos dois modos: não pisca
    await rolar(page, Math.max(0, await topoDe(page, '#plataforma') - 600));
    s = await seguir(900);
    conferir('estreitando na virada: ele não pisca', s.every((q) => q[1] > 0.98), s.filter((q) => q[1] <= 0.98).slice(0, 3));
    conferir('sem erro no console', !page.erros.length, page.erros);
    await page.close();
  },

  async outros(browser) {
    // Sem JavaScript
    let page = await abrir(browser, { js: false });
    let m = await page.evaluate(() => ({ cab: getComputedStyle(document.querySelector('.cabecalho')).position, indice: getComputedStyle(document.querySelector('.indice')).opacity, pos: getComputedStyle(document.querySelector('.indice')).position, topo: getComputedStyle(document.querySelector('.titulo__linha')).opacity }));
    conferir('sem JavaScript: cabeçalho no alto da página, índice à vista', m.cab === 'absolute' && m.indice === '1' && m.pos === 'sticky' && m.topo === '1', m);
    await page.hover('.cabecalho__produto button'); await dormir(400);
    conferir('sem JavaScript: "Produto" abre com o mouse', await page.evaluate(() => getComputedStyle(document.querySelector('.cabecalho__painel')).visibility === 'visible'));
    await page.close();
    page = await abrir(browser, { js: false, largura: 390, altura: 844, celular: true });
    conferir('sem JavaScript no celular: sem botão de menu que não faria nada', await page.evaluate(() => getComputedStyle(document.querySelector('.cabecalho__abrir')).display === 'none'));
    await page.close();
    // Reduzir movimento
    page = await abrir(browser, { midias: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
    await page.click('.hero__acoes .btn--primary'); await dormir(250);
    conferir('reduzir movimento: o link leva na hora', await page.evaluate(() => document.getElementById('agendar').getBoundingClientRect().top <= 84.5));
    conferir('reduzir movimento: nada animando', await page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running').length) === 0);
    await page.close();
    // Cores forçadas
    for (const tema of ['dark', 'light']) {
      page = await abrir(browser, { midias: [{ name: 'forced-colors', value: 'active' }, { name: 'prefers-color-scheme', value: tema }] });
      await foto(page, `forcado-${tema}-alto`);
      await rolar(page, await topoDe(page, '#plataforma') + 400);
      await foto(page, `forcado-${tema}-rolado`);
      const logos = await page.evaluate(() => [...document.querySelectorAll('.cabecalho__logo img')].map((i) => getComputedStyle(i).display));
      conferir(`cores forçadas (${tema}): o logo que lê no fundo do sistema`, tema === 'dark' ? logos[0] !== 'none' && logos[1] === 'none' : logos[0] === 'none' && logos[1] !== 'none', logos);
      await page.close();
    }
    // Papel
    page = await abrir(browser);
    await rolar(page, 1500);
    await page.emulateMediaType('print'); await dormir(400);
    m = await page.evaluate(() => ({ indice: getComputedStyle(document.querySelector('.indice')).display, menu: getComputedStyle(document.querySelector('.cabecalho__menu')).display, pos: getComputedStyle(document.querySelector('.cabecalho')).position, logo: [...document.querySelectorAll('.cabecalho__logo img')].map((i) => getComputedStyle(i).display) }));
    conferir('no papel: só o logo roxo, sem menu e sem índice', m.indice === 'none' && m.menu === 'none' && m.pos === 'static' && m.logo[0] === 'none' && m.logo[1] !== 'none', m);
    await page.close();
  },
};

(async () => {
  const srv = NO_SITE ? null : await servidor();
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--window-size=1920,1080', '--no-first-run'] });
  for (const nome of process.argv[2] ? process.argv[2].split(',') : Object.keys(CASOS)) {
    console.log(`\n── ${nome}`);
    try { await CASOS[nome](browser); } catch (e) { rever++; console.log(`  REVER ${nome} parou: ${e.message.split('\n')[0]}`); }
  }
  console.log(`\n${certos} ok, ${rever} REVER`);
  await browser.close();
  if (srv) srv.close();
  process.exitCode = rever ? 1 : 0;
})();

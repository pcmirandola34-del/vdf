// Precisa do Chrome instalado e de `npm install` dentro de scripts/sonda/ (puppeteer-core).
// Rodar a partir de qualquer pasta: node scripts/sonda/cabecalho.cjs
//
// O alto da tela: a prévia do cabeçalho da Homio (cabecalho-homio/), que é o único
// menu da página desde 17/12/2026, e a virada do topo para a Plataforma, logo
// abaixo dele. Cada linha diz "ok" ou "REVER".
//   medidas    a prévia tem as medidas do site de verdade, no alto e rolada
//   produto    o painel "Produto" com o mouse, o toque e o teclado
//   gaveta     o painel do celular: foco, Esc, X, links, resto da página parado
//   virada     o pé do topo em nove telas, e nada preso no alto além do menu da Homio
//   links      os botões e os endereços com # levam à seção certa, abaixo do cabeçalho
//   foco       Tab e Shift+Tab: o que recebe o foco nunca fica escondido atrás da barra
//   janela     a janela estreita e alarga no meio da página: a barra fica firme no lugar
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

  async virada(browser) {
    for (const [largura, altura, celular] of [[1920, 1080, false], [1440, 900, false], [1024, 768, false], [961, 620, false], [1440, 600, false], [960, 900, false], [768, 1024, true], [390, 844, true], [320, 640, true]]) {
      const page = await abrir(browser, { largura, altura, celular });
      const nome = `${largura}x${altura}`;
      // O que o topo tem de texto e de desenho acaba antes da Plataforma, com respiro
      const m = await page.evaluate(() => {
        const base = (el) => el.getBoundingClientRect().bottom + window.scrollY;
        const dentro = [...document.querySelectorAll('.hero__sub, .hero__acoes, .hero__prova, .bundle')].filter((el) => el.getClientRects().length);
        return { topo: base(document.querySelector('.hero')), plataforma: document.querySelector('#plataforma').getBoundingClientRect().top + window.scrollY, conteudo: Math.max(...dentro.map(base)) };
      });
      const respiro = Math.round(m.topo - m.conteudo);
      conferir(`${nome}: o topo encosta na Plataforma, sem vão nem sobreposição`, perto(m.topo, m.plataforma, 0.6), [Math.round(m.topo), Math.round(m.plataforma)]);
      conferir(`${nome}: respiro de 40 a 180 px no pé do topo`, respiro >= 40 && respiro <= 180, respiro);
      // Rolando a página inteira: preso na tela, só o cabeçalho da Homio e o "voltar ao topo"
      const presos = await page.evaluate(async () => {
        const achados = new Set();
        const fim = document.documentElement.scrollHeight - innerHeight;
        for (let n = 0; n <= 16; n++) {
          window.scrollTo({ top: fim * n / 16, behavior: 'instant' });
          await new Promise((ok) => setTimeout(ok, 120));
          for (const el of document.querySelectorAll('body *')) {
            if (el.closest('.cabecalho, .gaveta, .topo')) continue;
            const c = getComputedStyle(el);
            const r = el.getBoundingClientRect();
            if ((c.position === 'fixed' || c.position === 'sticky') && c.visibility !== 'hidden' && +c.opacity > 0.05 && r.width > innerWidth * 0.4 && r.height && r.height < 140 && r.top >= 0 && r.top < 160) achados.add(el.className || el.tagName);
          }
        }
        return [...achados];
      });
      conferir(`${nome}: no alto da tela, só o menu da Homio`, !presos.length, presos);
      await rolar(page, Math.max(0, m.plataforma - altura / 2));
      await foto(page, `virada-${nome}`);
      conferir(`${nome}: sem transbordo e sem erro`, await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth) && !page.erros.length, page.erros);
      await page.close();
    }
  },

  async links(browser) {
    for (const [largura, altura, celular] of [[1440, 900, false], [390, 844, true]]) {
      const page = await abrir(browser, { largura, altura, celular });
      await page.click('.hero__acoes a[href="#resultados"]'); await dormir(2300);
      const m = await page.evaluate(() => ({ topo: +document.getElementById('resultados').getBoundingClientRect().top.toFixed(1), foco: document.activeElement.id }));
      conferir(`${largura}: "Ver resultados" leva à seção, logo abaixo do cabeçalho`, perto(m.topo, 84, 1) && m.foco === 'resultados', m);
      if (!celular) {
        await page.click('.cabecalho__agendar'); await dormir(2200);
        conferir('o botão do cabeçalho leva à agenda', await page.evaluate(() => document.getElementById('agendar').getBoundingClientRect().top <= 84.5 && document.activeElement.id === 'agendar'));
      }
      await page.evaluate(() => document.querySelector('.topo').click()); await dormir(2200);
      conferir(`${largura}: "Voltar ao topo" volta`, await page.evaluate(() => window.scrollY === 0));
      await page.close();
    }
    // As âncoras continuam valendo para quem chega por um link, mesmo sem menu próprio
    for (const hash of ['#plataforma', '#diferenciais', '#depoimento', '#estrutura', '#resultados', '#duvidas', '#agendar']) {
      const page = await abrir(browser, { hash });
      await dormir(1600);
      const v = await page.evaluate((h) => ({ topo: Math.round(document.querySelector(h).getBoundingClientRect().top), rolagem: Math.round(window.scrollY), endereco: location.hash }), hash);
      conferir(`chegar com ${hash} leva até lá`, v.topo <= 85 && v.rolagem > 500 && !v.endereco, v);
      await page.close();
    }
  },

  async foco(browser) {
    for (const [largura, altura] of [[1440, 900], [1024, 640], [800, 700]]) {
      const page = await abrir(browser, { largura, altura });
      // O que está com o foco aparece inteiro, fora de baixo do cabeçalho (84 px)
      const visto = () => page.evaluate(() => {
        const a = document.activeElement;
        if (!a || a === document.body || a.closest('.cabecalho, .gaveta') || a.matches('.cabecalho__pular')) return null;
        const r = a.getBoundingClientRect();
        return { nome: (a.getAttribute('aria-label') || a.textContent).trim().replace(/\s+/g, ' ').slice(0, 34), topo: Math.round(r.top), base: Math.round(r.bottom), teto: 84, alto: r.height > window.innerHeight - 160 };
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
        conferir(`${largura}x${altura}: ${sentido}, ${passos} paradas, nada escondido atrás da barra`, passos > 12 && !ruins.length, ruins.slice(0, 4));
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
        const ver = () => { const el = document.querySelector('.cabecalho'); const r = el.getBoundingClientRect(); window.__serie.push([Math.round(performance.now() - t0), +(+getComputedStyle(el).opacity).toFixed(2), +r.top.toFixed(1), +r.bottom.toFixed(1)]); if (performance.now() - t0 < 1500) requestAnimationFrame(ver); };
        requestAnimationFrame(ver);
      });
      await page.setViewport({ width: largura, height: 900 });
      await dormir(1800);
      return page.evaluate(() => window.__serie);
    };
    // A barra do site não pisca nem sai do lugar quando o menu vira botão (960 px) e volta
    const ruins = (serie) => serie.filter((q) => q[1] < 0.98 || Math.abs(q[2] - 14) > 1 || Math.abs(q[3] - 84) > 1).slice(0, 3);
    let s = await seguir(900);
    conferir('estreitando: a barra fica parada no lugar, sem piscar', s.length > 20 && !ruins(s).length, ruins(s));
    conferir('estreitando: entra o botão do menu', await page.evaluate(() => document.querySelector('.cabecalho__abrir').getClientRects().length > 0));
    s = await seguir(1440);
    conferir('alargando: a barra fica parada no lugar, sem piscar', s.length > 20 && !ruins(s).length, ruins(s));
    conferir('alargando: volta o menu por extenso', await page.evaluate(() => document.querySelector('.cabecalho__abrir').getClientRects().length === 0 && document.querySelector('.cabecalho__menu').getClientRects().length > 0));
    conferir('sem erro no console', !page.erros.length, page.erros);
    await page.close();
  },

  async outros(browser) {
    // Sem JavaScript
    let page = await abrir(browser, { js: false });
    let m = await page.evaluate(() => ({ cab: getComputedStyle(document.querySelector('.cabecalho')).position, topo: getComputedStyle(document.querySelector('.titulo__linha')).opacity }));
    conferir('sem JavaScript: cabeçalho no alto da página, título à vista', m.cab === 'absolute' && m.topo === '1', m);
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
    m = await page.evaluate(() => ({ menu: getComputedStyle(document.querySelector('.cabecalho__menu')).display, pos: getComputedStyle(document.querySelector('.cabecalho')).position, logo: [...document.querySelectorAll('.cabecalho__logo img')].map((i) => getComputedStyle(i).display) }));
    conferir('no papel: só o logo roxo, sem menu', m.menu === 'none' && m.pos === 'static' && m.logo[0] === 'none' && m.logo[1] !== 'none', m);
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

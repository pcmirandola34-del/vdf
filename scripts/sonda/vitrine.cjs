// Precisa do Chrome instalado e de `npm install` dentro de scripts/sonda/ (puppeteer-core).
// Rodar a partir de qualquer pasta: node scripts/sonda/vitrine.cjs
//
// Sonda do carrossel de ferramentas da seção Resultados (interface/vitrine.js).
// Confere, em cada largura:
//   anda        a fileira anda sozinha na velocidade combinada (uma ficha a cada
//               11 s) e sem tranco (a pior diferença entre dois quadros)
//   mouse       com o mouse em cima ela freia e para (e a posição fica inteira);
//               ao sair, volta a andar
//   arrastar    o mouse arrasta, e depois de soltar ela espera sobre o mouse
//   roda        a roda para o lado (trackpad) anda a fileira
//   teclado     com o foco ela para; a seta passa exatamente uma ficha
//   laço        passando de um jogo inteiro, volta ao começo sem salto (a ficha
//               de baixo da janela é a mesma de antes)
//   fora        com a seção fora da tela, ela não anda
//   janela      mudando a largura da janela, a ficha que se lia continua
//   dedo        (390 px) arrastar com o dedo anda a fileira, sem mexer na página,
//               e deslizar para cima rola a página
//   reduzido    com "reduzir movimento" não anda, não copia as fichas e rola de
//               lado como uma rolagem comum
//   sem-js      JavaScript desligado: rola de lado e mostra as quinze fichas
//   papel       no papel, quinze fichas (sem as cópias), sem desenhos
// Cada linha sai com "ok" ou "REVER". Fotos em .tmp/vitrine/.
//
// Uso: node vitrine.cjs [larguras] [tema]
//   node vitrine.cjs                     1440, 1024, 768, 390 e 320 no claro
//   node vitrine.cjs 1920,390 escuro

const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');
const http = require('http');

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const RAIZ = path.resolve(__dirname, '..', '..');
const SAIDA = path.join(RAIZ, '.tmp', 'vitrine');
const PORTA = 5596;
const SEGUNDOS_POR_FICHA = 11; // o mesmo de interface/vitrine.js
fs.mkdirSync(SAIDA, { recursive: true });
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.webp': 'image/webp' };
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
const [larguras = '1440,1024,768,390,320', tema = 'claro'] = process.argv.slice(2);

let ruins = 0;
const dizer = (bom, texto) => { if (!bom) ruins += 1; console.log(`${bom ? 'ok   ' : 'REVER'} ${texto}`); };
const arred = (n, c = 1) => Math.round(n * 10 ** c) / 10 ** c;

async function abrir(browser, largura, opcoes = {}) {
  const page = await browser.newPage();
  const erros = [];
  page.on('pageerror', (e) => erros.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') erros.push(m.text()); });
  await page.setViewport({ width: largura, height: largura < 700 ? 842 : 1000, hasTouch: !!opcoes.dedo, isMobile: !!opcoes.dedo });
  await page.emulateMediaFeatures([
    { name: 'prefers-color-scheme', value: tema === 'escuro' ? 'dark' : 'light' },
    { name: 'prefers-reduced-motion', value: opcoes.reduzir ? 'reduce' : 'no-preference' }]);
  if (opcoes.semJs) await page.setJavaScriptEnabled(false);
  await page.goto(`http://127.0.0.1:${PORTA}/`, { waitUntil: 'load' });
  await dormir(1500);
  await ver(page);
  return { page, erros };
}
// Põe a fileira no meio da janela
const ver = async (page) => {
  await page.evaluate(() => {
    const r = document.querySelector('.vitrine').getBoundingClientRect();
    scrollTo(0, r.top + scrollY - Math.max(80, (innerHeight - r.height) / 2));
  });
  await dormir(1500);
};
// Posição lida pelo que se vê (a transformação), e não pelo que o JavaScript diz
const lerX = (page) => page.evaluate(() => -new DOMMatrix(getComputedStyle(document.querySelector('.fichas')).transform).m41);
const estado = (page) => page.evaluate(() => ({
  x: -new DOMMatrix(getComputedStyle(document.querySelector('.fichas')).transform).m41,
  jogo: window.Homio.vitrine.jogo(), passo: window.Homio.vitrine.passo(), v: window.Homio.vitrine.velocidade(),
  passa: document.querySelector('.vitrine').classList.contains('passa'),
}));
// Mede a posição a cada quadro durante `ms`: devolve a velocidade e o pior salto
const andar = (page, ms) => page.evaluate((ms) => new Promise((ok) => {
  const m = (document.querySelector('.fichas'));
  const ler = () => -new DOMMatrix(getComputedStyle(m).transform).m41;
  const amostras = [];
  const t0 = performance.now();
  const q = (t) => { amostras.push([t, ler()]); if (t - t0 < ms) requestAnimationFrame(q); else ok(amostras); };
  requestAnimationFrame(q);
}), ms).then((a) => {
  let pior = 0; let maior = 0;
  for (let i = 1; i < a.length; i += 1) { const d = a[i][1] - a[i - 1][1]; maior = Math.max(maior, Math.abs(d)); pior = Math.max(pior, Math.abs(a[i][0] - a[i - 1][0])); }
  const dt = (a[a.length - 1][0] - a[0][0]) / 1000;
  return { v: (a[a.length - 1][1] - a[0][1]) / dt, maiorPasso: maior, quadroMaior: pior, quadros: a.length };
});
const centro = (page) => page.evaluate(() => { const r = document.querySelector('.fichas-janela').getBoundingClientRect(); return { x: r.left + r.width / 2, y: Math.min(r.top + 150, innerHeight - 20), largura: r.width }; });

(async () => {
  const srv = await servidor();
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--no-first-run'] });
  try {
    for (const largura of larguras.split(',').map(Number)) {
      console.log(`\n=== ${largura} px, ${tema}`);
      const { page, erros } = await abrir(browser, largura);
      let e = await estado(page);
      dizer(e.passa, `carrossel ligado; um jogo de ${arred(e.jogo, 0)} px, ficha de ${arred(e.passo, 0)} px`);
      const c = await page.$$eval('.ficha', (l) => ({ total: l.length, copias: l.filter((f) => f.hasAttribute('data-clone') && f.getAttribute('aria-hidden') === 'true').length, vistas: l.filter((f) => f.classList.contains('vista')).length }));
      dizer(c.total === 30 && c.copias === 15 && c.vistas === 30, `${c.total} fichas, ${c.copias} cópias escondidas do leitor de tela, ${c.vistas} com o desenho montado`);

      // Anda sozinha, na velocidade, sem tranco
      await dormir(2500); // acelera devagar até a velocidade
      const a = await andar(page, 3000);
      const esperada = e.passo / SEGUNDOS_POR_FICHA;
      dizer(Math.abs(a.v - esperada) / esperada < 0.12, `anda a ${arred(a.v)} px/s (esperado ${arred(esperada)}; uma ficha a cada ${arred(e.passo / a.v)} s)`);
      dizer(a.maiorPasso < esperada * a.quadroMaior / 1000 * 3 + 1.5, `sem tranco: o maior passo entre dois quadros foi ${arred(a.maiorPasso, 2)} px (quadro mais longo ${arred(a.quadroMaior, 0)} ms; ${a.quadros} quadros)`);
      await page.screenshot({ path: path.join(SAIDA, `${largura}-${tema}-andando.png`) });

      // Mouse em cima
      const m = await centro(page);
      await page.mouse.move(m.x, m.y); await dormir(1500);
      const p1 = await andar(page, 1200);
      e = await estado(page);
      dizer(Math.abs(p1.v) < 0.5 && Number.isInteger(arred(e.x, 3)), `mouse em cima: parou (${arred(p1.v, 2)} px/s) e a posição ficou inteira (${arred(e.x, 3)})`);
      await page.screenshot({ path: path.join(SAIDA, `${largura}-${tema}-parada.png`) });
      await page.mouse.move(m.x, 5); await dormir(3500);
      const p2 = await andar(page, 1500);
      dizer(p2.v > esperada * 0.6, `mouse fora: voltou a andar (${arred(p2.v)} px/s)`);

      // Arrastar com o mouse
      await page.mouse.move(m.x, m.y); await dormir(1200);
      const antes = (await estado(page)).x;
      await page.mouse.down();
      for (let i = 1; i <= 15; i += 1) { await page.mouse.move(m.x - i * 12, m.y); await dormir(16); }
      const durante = (await estado(page)).x;
      dizer(Math.abs(((durante - antes + e.jogo * 1.5) % e.jogo) - 180) < 3 || Math.abs(durante - antes - 180) < 3, `arrastar 180 px com o mouse: a fileira andou ${arred(durante - antes)} px`);
      await dormir(120);
      await page.mouse.up(); await dormir(1800);
      const solta = await andar(page, 1000);
      dizer(Math.abs(solta.v) < 0.8, `soltou com o mouse em cima: parada (${arred(solta.v, 2)} px/s)`);

      // Roda para o lado
      await page.mouse.move(m.x, m.y); await dormir(300);
      const antesRoda = (await estado(page)).x;
      await page.mouse.wheel({ deltaX: 300, deltaY: 0 }); await dormir(400);
      const depoisRoda = (await estado(page)).x;
      dizer(Math.abs(depoisRoda - antesRoda - 300) < 3, `roda para o lado: andou ${arred(depoisRoda - antesRoda)} px (esperado 300)`);
      await page.mouse.wheel({ deltaX: 0, deltaY: 120 }); await dormir(400);
      dizer(Math.abs((await estado(page)).x - depoisRoda) < 3, 'roda para baixo não mexe na fileira');
      await page.mouse.move(m.x, 5); await dormir(500);

      // Teclado
      await page.focus('.fichas-janela'); await dormir(1300);
      const k0 = (await estado(page)).x;
      const parada = await andar(page, 800);
      dizer(Math.abs(parada.v) < 0.8, `com o foco, parou (${arred(parada.v, 2)} px/s)`);
      await page.keyboard.press('ArrowRight'); await dormir(1800);
      const k1 = (await estado(page)).x;
      dizer(Math.abs(k1 - k0 - e.passo) < 1.5, `seta para a direita passou ${arred(k1 - k0)} px (uma ficha: ${arred(e.passo)})`);
      await page.keyboard.press('ArrowLeft'); await dormir(1800);
      dizer(Math.abs((await estado(page)).x - k0) < 1.5, 'seta para a esquerda voltou ao mesmo lugar');
      await page.evaluate(() => document.activeElement.blur());

      // O laço: andar um jogo inteiro e conferir que a ficha em cada lugar é a mesma
      await page.focus('.fichas-janela');
      const antesLaco = await page.evaluate(() => {
        const j = document.querySelector('.fichas-janela').getBoundingClientRect();
        const fichas = [...document.querySelectorAll('.ficha')];
        return fichas.map((f) => { const r = f.getBoundingClientRect(); return r.right > j.left && r.left < j.right ? [f.querySelector('h3').textContent, Math.round(r.left)] : null; }).filter(Boolean);
      });
      const passosPorTeclado = 15;
      for (let i = 0; i < passosPorTeclado; i += 1) { await page.keyboard.press('ArrowRight'); await dormir(i < 14 ? 330 : 1800); }
      const depoisLaco = await page.evaluate(() => {
        const j = document.querySelector('.fichas-janela').getBoundingClientRect();
        const fichas = [...document.querySelectorAll('.ficha')];
        return fichas.map((f) => { const r = f.getBoundingClientRect(); return r.right > j.left && r.left < j.right ? [f.querySelector('h3').textContent, Math.round(r.left)] : null; }).filter(Boolean);
      });
      const igual = JSON.stringify(antesLaco.map((x) => x[0])) === JSON.stringify(depoisLaco.map((x) => x[0]))
        && antesLaco.every((x, i) => Math.abs(x[1] - depoisLaco[i][1]) <= 2);
      dizer(igual, `um jogo inteiro depois (${passosPorTeclado} fichas): as fichas à vista e os lugares são os mesmos (${depoisLaco.length} à vista)`);
      await page.evaluate(() => document.activeElement.blur());
      await page.mouse.move(m.x, 5);

      // Janela mudando de largura, lendo a ficha de número k
      await dormir(1500);
      e = await estado(page);
      const lidas = e.x / e.passo;
      await page.setViewport({ width: largura > 700 ? 640 : 1100, height: 1000 }); await dormir(900);
      const e2 = await estado(page);
      dizer(Math.abs(e2.x / e2.passo - lidas) < 0.35, `janela para ${largura > 700 ? 640 : 1100} px: lia a ficha ${arred(lidas, 2)} e continua na ${arred(e2.x / e2.passo, 2)}`);
      await page.setViewport({ width: largura, height: largura < 700 ? 842 : 1000 }); await dormir(900);
      const sobra = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
      dizer(!sobra, 'a página não ganhou barra para o lado');

      // Fora da tela, não anda
      await page.evaluate(() => scrollTo(0, 0)); await dormir(1500);
      const f0 = (await estado(page)).x; await dormir(2500);
      dizer(Math.abs((await estado(page)).x - f0) < 0.6, 'com a seção fora da tela, a fileira não anda');

      dizer(erros.length === 0, `erros no console: ${erros.join(' | ') || 'nenhum'}`);
      await page.close();
    }

    console.log('\n=== dedo, 390 px');
    {
      const { page } = await abrir(browser, 390, { dedo: true });
      await dormir(2500);
      const cliente = await page.createCDPSession();
      const c = await page.evaluate(() => { const r = document.querySelector('.fichas-janela').getBoundingClientRect(); return Math.round(r.top + 150); });
      const deslizar = async (x, y, dx, dy, soltar = true) => {
        await cliente.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
        for (let i = 1; i <= 12; i += 1) {
          await cliente.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x + (dx * i) / 12, y: y + (dy * i) / 12 }] });
          await dormir(16);
        }
        if (soltar) await cliente.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      };
      const y0 = await page.evaluate(() => scrollY);
      const x0 = (await estado(page)).x;
      await deslizar(320, c, -240, 0, false);
      const x1 = (await estado(page)).x;
      dizer(Math.abs(x1 - x0 - 240) < 20 && (await page.evaluate(() => scrollY)) === y0, `dedo arrastando 240 px: a fileira andou ${arred(x1 - x0)} px; a página ficou parada`);
      const seguro = await andar(page, 600);
      dizer(Math.abs(seguro.v) < 5, `com o dedo nela, parada (${arred(seguro.v, 1)} px/s)`);
      await cliente.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      await dormir(1800);
      const esperando = await andar(page, 600);
      dizer(Math.abs(esperando.v) < 5, `solto há 1,8 s: ainda espera (${arred(esperando.v, 1)} px/s)`);
      await dormir(4000);
      const volta = await andar(page, 2500);
      dizer(volta.v > 0.5 * (await estado(page)).passo / SEGUNDOS_POR_FICHA, `depois de 2,5 s, volta a andar (${arred(volta.v)} px/s)`);
      const antes = await page.evaluate(() => scrollY);
      await deslizar(200, c, 0, -200);
      await dormir(900);
      const depois = await page.evaluate(() => scrollY);
      dizer(depois > antes + 50, `deslizar para cima sobre a fileira rola a página: ${antes} -> ${depois}`);
      await page.close();
    }

    console.log('\n=== reduzir movimento, 1440 px');
    {
      const { page } = await abrir(browser, 1440, { reduzir: true });
      await dormir(1500);
      const r = await page.evaluate(() => {
        const j = document.querySelector('.fichas-janela');
        const x0 = j.scrollLeft;
        j.scrollLeft = 400;
        return { fichas: document.querySelectorAll('.ficha').length, passa: document.querySelector('.vitrine').classList.contains('passa'),
          rola: j.scrollWidth > j.clientWidth, foi: j.scrollLeft - x0, vistas: [...document.querySelectorAll('.ficha')].filter((f) => f.classList.contains('vista')).length,
          transform: getComputedStyle(document.querySelector('.fichas')).transform };
      });
      dizer(!r.passa && r.fichas === 15 && r.rola && r.foi > 300 && r.vistas === 15 && r.transform === 'none', JSON.stringify(r));
      await page.screenshot({ path: path.join(SAIDA, 'reduzido.png') });
      await page.close();
    }

    console.log('\n=== sem JavaScript, 1440 px');
    {
      const page = await browser.newPage();
      await page.setViewport({ width: 1440, height: 1000 });
      await page.setJavaScriptEnabled(false);
      await page.goto(`http://127.0.0.1:${PORTA}/`, { waitUntil: 'load' });
      await dormir(1200);
      await page.evaluate(() => document.querySelector('.vitrine').scrollIntoView());
      await page.screenshot({ path: path.join(SAIDA, 'sem-js.png') });
      const e = await page.evaluate(() => {
        const j = document.querySelector('.fichas-janela');
        return { fichas: document.querySelectorAll('.ficha').length, rola: j.scrollWidth > j.clientWidth,
          escondidos: [...document.querySelectorAll('.d-entra')].filter((x) => getComputedStyle(x).opacity !== '1').length };
      });
      dizer(e.fichas === 15 && e.rola && e.escondidos === 0, JSON.stringify(e));
      await page.close();
    }

    console.log('\n=== papel, 1440 px');
    {
      const { page } = await abrir(browser, 1440);
      await page.emulateMediaType('print');
      await dormir(600);
      const e = await page.evaluate(() => {
        const visiveis = [...document.querySelectorAll('.ficha')].filter((f) => getComputedStyle(f).display !== 'none');
        return { visiveis: visiveis.length, desenhos: [...document.querySelectorAll('.desenho')].filter((d) => getComputedStyle(d).display !== 'none').length,
          transform: getComputedStyle(document.querySelector('.fichas')).transform, colunas: getComputedStyle(document.querySelector('.fichas')).gridTemplateColumns.split(' ').length,
          sobra: document.documentElement.scrollWidth > document.documentElement.clientWidth };
      });
      dizer(e.visiveis === 15 && e.desenhos === 0 && (e.transform === 'none' || e.transform === 'matrix(1, 0, 0, 1, 0, 0)') && e.colunas === 3 && !e.sobra, JSON.stringify(e));
      await page.close();
    }
    console.log(`\n${ruins ? ruins + ' linha(s) para REVER' : 'Tudo ok'}. Fotos em .tmp/vitrine/`);
  } finally {
    await browser.close();
    srv.close();
  }
})();

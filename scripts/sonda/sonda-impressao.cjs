// Precisa do Chrome instalado e de `npm install` dentro de scripts/sonda/ (puppeteer-core).
// Rodar a partir de qualquer pasta: node scripts/sonda/sonda-impressao.cjs
//
// Sonda rápida de impressão, abrindo a página direto do disco (file://): cor do
// texto e do fundo em modo print, nos dois temas, se as abas do cabeçalho seguem
// visíveis e como fica a primeira folha sem os fundos (o padrão do Chrome).
// Serve também de prova de que a página abre do disco: avisa se ela não ficou
// pronta e lista os erros do console e os arquivos que não chegaram.
// Fotos em <projeto>/.tmp/sonda2/.
const puppeteer = require('puppeteer-core');
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const RAIZ = require('path').resolve(__dirname, '..', '..');
require('fs').mkdirSync(RAIZ + '/.tmp/sonda2', { recursive: true });
const URL = 'file:///' + RAIZ.replace(/\\/g, '/').replace(/ /g, '%20') + '/index.html';
const dormir = (ms) => new Promise(r => setTimeout(r, ms));
(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--window-size=1440,900', '--no-first-run'] });
  for (const tema of ['light', 'dark']) {
    const page = await browser.newPage();
    const erros = [];
    page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) erros.push(`[${m.type()}] ${m.text()}`); });
    page.on('pageerror', (e) => erros.push('[pageerror] ' + e.message));
    page.on('requestfailed', (r) => erros.push('[requestfailed] ' + r.url()));
    await page.setViewport({ width: 1440, height: 900 });
    await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: tema }]);
    await page.goto(URL, { waitUntil: 'load' }); await dormir(2500);
    const aberta = await page.evaluate(() => ({ pronta: !!window.homioPronto && document.documentElement.classList.contains('pronto'), endereco: location.protocol, fotoDoTopo: (document.querySelector('.hero__foto') || {}).naturalWidth || 0 }));
    console.log(tema, 'aberta do disco:', JSON.stringify(aberta), erros.length ? 'ERROS: ' + erros.join(' | ') : 'sem erros no console');
    await page.emulateMediaType('print'); await dormir(600);
    const r = await page.evaluate(() => {
      const cs = (el) => getComputedStyle(el);
      const abas = [...document.querySelectorAll('.nav a')].map(a => ({ t: a.textContent.trim(), op: cs(a).opacity, vis: cs(a).visibility, cor: cs(a).color, box: a.getBoundingClientRect().width }));
      return {
        tema: document.documentElement.dataset.tema || '(navegador)',
        corTexto: cs(document.body).color, fundoBody: cs(document.body).backgroundColor, fundoHtml: cs(document.documentElement).backgroundColor,
        colorScheme: cs(document.documentElement).colorScheme,
        headerPos: cs(document.querySelector('.header')).position,
        // As cenas escuras (topo, case e cartão de agendar) saem claras no papel
        cenas: [...document.querySelectorAll('.hero, .case, .agende__cartao')].map(e => ({ el: e.className.split(' ').slice(0, 2).join('.'), fundo: cs(e).backgroundColor, texto: cs(e).color })),
        titulo: cs(document.querySelector('.titulo')).color,
        abas,
      };
    });
    console.log(tema, JSON.stringify(r, null, 1));
    await page.screenshot({ path: `${RAIZ}/.tmp/sonda2/impressao-topo-${tema}.png`, clip: { x: 0, y: 0, width: 1440, height: 120 } });
    // página inteira sem fundo (como o Chrome imprime por padrão, sem "gráficos de fundo")
    await page.addStyleTag({ content: '@media print { *, *::before, *::after { background: transparent !important; box-shadow: none !important; } html, body { background: #fff !important; } }' });
    await dormir(300);
    await page.screenshot({ path: `${RAIZ}/.tmp/sonda2/impressao-sem-fundo-${tema}.png`, clip: { x: 0, y: 0, width: 1440, height: 900 } });
    await page.close();
  }
  await browser.close();
})();

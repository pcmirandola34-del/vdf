// Precisa do Chrome instalado e de `npm install` dentro de scripts/sonda/ (puppeteer-core).
// Rodar a partir de qualquer pasta: node scripts/sonda/fluidez.cjs
//
// Fluidez do carrossel da seção Resultados: deixa a fileira andar sozinha e conta
// os quadros por segundo, com a página como está e tirando, um de cada vez, o
// que pode pesar (sombra dos desenhos, degradê das bordas, partículas do fundo).
// Serve para comparar, não como medida absoluta: aqui o Chrome roda sem janela.
//
// Uso: node fluidez.cjs [largura] [lentidão do processador, 1 = normal]
//   node fluidez.cjs 1440 4     com o processador 4 vezes mais lento

const puppeteer = require('puppeteer-core');
const path = require('path');
const { pathToFileURL } = require('url');
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const PAGINA = pathToFileURL(path.resolve(__dirname, '..', '..', 'index.html')).href;
const [largura = '1440', lento = '1'] = process.argv.slice(2);
const dormir = (ms) => new Promise((r) => setTimeout(r, ms));
const CASOS = {
  'como está': '',
  'sem sombra nos desenhos': '.d-sombra { filter: none !important; }',
  'sem degradê nas bordas': '.fichas-janela { -webkit-mask-image: none !important; mask-image: none !important; }',
  'sem partículas': '.fundo-particulas { display: none !important; }',
  'sem os três': '.d-sombra { filter: none !important; } .fichas-janela { -webkit-mask-image: none !important; mask-image: none !important; } .fundo-particulas { display: none !important; }',
};
(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true });
  for (const [nome, css] of Object.entries(CASOS)) {
    const page = await browser.newPage();
    await page.setViewport({ width: Number(largura), height: 1000 });
    if (Number(lento) > 1) await page.emulateCPUThrottling(Number(lento));
    await page.goto(PAGINA, { waitUntil: 'load' });
    if (css) await page.addStyleTag({ content: css });
    await dormir(1500);
    await page.evaluate(() => { const r = document.querySelector('.vitrine').getBoundingClientRect(); scrollTo(0, r.top + scrollY - 100); });
    await dormir(3500); // o carrossel já está andando na velocidade
    const r = await page.evaluate(() => new Promise((ok) => {
      const tempos = [];
      let ultimo = 0;
      const t0 = performance.now();
      const q = (t) => { if (ultimo) tempos.push(t - ultimo); ultimo = t; if (t - t0 < 4000) requestAnimationFrame(q); else {
        tempos.sort((a, b) => a - b);
        ok({ qps: Math.round(1000 / (tempos.reduce((a, b) => a + b, 0) / tempos.length)), pior5: Math.round(tempos[Math.floor(tempos.length * 0.95)]) });
      } };
      requestAnimationFrame(q);
    }));
    console.log(`${nome.padEnd(26)} ${r.qps} quadros por segundo; 5% piores passam de ${r.pior5} ms`);
    await page.close();
  }
  await browser.close();
})();

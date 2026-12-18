// Precisa do Chrome instalado e de `npm install` dentro de scripts/sonda/ (puppeteer-core).
// Rodar a partir de qualquer pasta: node scripts/sonda/prova-do-cortado.cjs
//
// Prova do teste "cortado" da varredura (scripts/varrer/varredura.js): o teste
// tem de deixar passar o enfeite e pegar o defeito de verdade. Abre a página
// três vezes, em 1440 px, cada vez com uma regra de CSS a mais, e roda a varredura:
//   1. o brilho do botão roxo parado do lado de fora do botão: a largura de
//      rolagem do botão dobra, mas nada está cortado (esperado: nenhum achado);
//   2. o texto do botão de agendar mais largo que o botão (esperado: 1 achado);
//   3. os três títulos dos passos do cartão numa caixa de 60 px, sem quebrar
//      (esperado: 3 achados).
// Rodar sempre que o teste "cortado" mudar. Não muda arquivo nenhum; sai com
// código 1 se algum caso der diferente do esperado.
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const RAIZ = path.resolve(__dirname, '..', '..');
const puppeteer = require('puppeteer-core');
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const CASOS = [
  ['brilho parado do lado de fora (não é defeito)', '.btn--primary::before { animation: none !important; transition: none !important; transform: translateX(230%) skewX(-15deg) !important; }', 0],
  ['texto mais largo que o botão (defeito plantado)', '.agende__acao .btn--primary { width: 150px !important; padding-inline: 8px !important; white-space: nowrap !important; justify-content: flex-start !important; }', 1],
  ['título numa caixa estreita, sem quebrar (defeito plantado)', '.agende__passos h3 { width: 60px !important; white-space: nowrap !important; overflow: hidden !important; }', 3],
];
(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--window-size=1440,900', '--no-first-run'] });
  let falhas = 0;
  try {
    for (const [nome, css, esperado] of CASOS) {
      const page = await browser.newPage();
      await page.evaluateOnNewDocument(fs.readFileSync(path.join(RAIZ, 'scripts', 'varrer', 'varredura.js'), 'utf8'));
      await page.evaluateOnNewDocument((regra) => { addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = regra; document.head.append(s); }); }, css);
      await page.setViewport({ width: 1440, height: 900 });
      await page.goto(pathToFileURL(path.join(RAIZ, 'index.html')).href, { waitUntil: 'load' });
      const rolagem = await page.evaluate(() => { const b = document.querySelector('.agende__acao .btn--primary'); return `${b.scrollWidth} em ${b.clientWidth}`; });
      const achados = (await page.evaluate(() => window.__varrer(false))).filter((a) => a.tipo === 'cortado');
      const ok = achados.length === esperado;
      if (!ok) falhas++;
      console.log(`${ok ? 'ok   ' : 'FALHA'} ${nome}: ${achados.length} "cortado" (esperado ${esperado}); botão de agendar: rolagem ${rolagem}`);
      achados.forEach((a) => console.log(`        ${a.onde}: ${a.detalhe}`));
      await page.close();
    }
  } finally { await browser.close(); }
  process.exitCode = falhas ? 1 : 0;
})();

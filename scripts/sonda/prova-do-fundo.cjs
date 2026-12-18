// Precisa do Chrome instalado e de `npm install` dentro de scripts/sonda/ (puppeteer-core).
// Rodar a partir de qualquer pasta: node scripts/sonda/prova-do-fundo.cjs
//
// Prova do fundo em camadas no teste de contraste da varredura
// (scripts/varrer/varredura.js): as camadas de um fundo pintam uma sobre a outra,
// e uma camada chapada do tamanho do fundo cobre as de baixo. O teste tem de
// deixar passar a ficha de Resultados como ela é e pegar o defeito de verdade.
// Abre a página quatro vezes, em 1440 px, cada vez com uma regra de CSS a mais
// nas fichas, e roda a varredura:
//   1. a ficha como é: a linha em degradê fica embaixo do branco (esperado:
//      nenhum achado de contraste na página);
//   2. sem o branco: o pé fica em cima do degradê da linha (esperado: 30
//      achados, o rótulo "Ferramenta" e o nome da ferramenta das quinze fichas);
//   3. um véu branco meio transparente por cima de um fundo escuro: o véu não
//      cobre (esperado: 60, título, texto, rótulo e nome das quinze);
//   4. branco chapado só num canto de 20 px, por cima do escuro: camada menor
//      que o fundo não cobre o texto (esperado: 60).
// Rodar sempre que a conta do fundo na varredura mudar. Não muda arquivo
// nenhum; sai com código 1 se algum caso der diferente do esperado.
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const RAIZ = path.resolve(__dirname, '..', '..');
const puppeteer = require('puppeteer-core');
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const CASOS = [
  ['a ficha como é: a linha em degradê embaixo do branco (não é defeito)', '', 0],
  ['sem o branco: o pé em cima do degradê da linha (defeito plantado)',
    '.ficha { background: linear-gradient(145deg, rgba(84, 23, 178, 0.45), rgba(25, 25, 25, 0.13) 24%, rgba(25, 25, 25, 0.13) 76%, rgba(20, 86, 201, 0.32)) border-box !important; }', 30],
  ['véu branco meio transparente por cima do escuro (defeito plantado)',
    '.ficha { background: linear-gradient(rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.2)), linear-gradient(#191919, #191919) !important; }', 60],
  ['branco chapado só num canto, por cima do escuro (defeito plantado)',
    '.ficha { background: linear-gradient(#fff, #fff) 0 0 / 20px 20px no-repeat, linear-gradient(#191919, #191919) !important; }', 60],
];
(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--window-size=1440,900', '--no-first-run'] });
  let falhas = 0;
  try {
    for (const [nome, css, esperado] of CASOS) {
      const page = await browser.newPage();
      await page.evaluateOnNewDocument(fs.readFileSync(path.join(RAIZ, 'scripts', 'varrer', 'varredura.js'), 'utf8'));
      if (css) await page.evaluateOnNewDocument((regra) => { addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = regra; document.head.append(s); }); }, css);
      await page.setViewport({ width: 1440, height: 900 });
      await page.goto(pathToFileURL(path.join(RAIZ, 'index.html')).href, { waitUntil: 'load' });
      const achados = (await page.evaluate(() => window.__varrer(false))).filter((a) => a.tipo === 'contraste');
      const ok = achados.length === esperado;
      if (!ok) falhas++;
      console.log(`${ok ? 'ok   ' : 'FALHA'} ${nome}: ${achados.length} de contraste (esperado ${esperado})`);
      achados.slice(0, 4).forEach((a) => console.log(`        ${a.onde}: ${a.detalhe}`));
      if (achados.length > 4) console.log(`        e mais ${achados.length - 4}`);
      await page.close();
    }
  } finally { await browser.close(); }
  process.exitCode = falhas ? 1 : 0;
})();

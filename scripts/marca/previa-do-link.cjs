// A imagem que aparece quando alguém compartilha o link da página (WhatsApp,
// LinkedIn, e-mail): o topo da própria página, em 1200 × 630 px.
//
// Abre o index.html do disco, tira da foto o que não se lê naquele tamanho (menu,
// índice, subtítulo, botões e a linha de prova), põe o logo da Homio e fotografa.
// Mudou o título ou o desenho do topo: rodar de novo. Quem aponta para ela é o
// og:image, no <head> do index.html.
//
// Uso (precisa do Chrome e de `npm install` em scripts/sonda/, que tem o puppeteer-core):
//   node scripts/marca/previa-do-link.cjs          grava assets/marca/previa-do-link.jpg

const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const puppeteer = require(path.join(__dirname, '..', 'sonda', 'node_modules', 'puppeteer-core'));

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const RAIZ = path.resolve(__dirname, '..', '..');
const SAIDA = path.join(RAIZ, 'assets', 'marca', 'previa-do-link.jpg');
const dormir = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--window-size=1200,630'] });
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1200, height: 630 });
    await page.goto(pathToFileURL(path.join(RAIZ, 'index.html')).href, { waitUntil: 'load' });
    await page.addStyleTag({ content: `
      .cabecalho, .indice, .topo, .hero__sub, .hero__acoes, .hero__prova { display: none !important; }
      .hero { box-sizing: border-box; height: 630px; padding: 96px 0 0 !important; }
      .hero__inner { height: 100%; padding-inline: 56px !important; max-width: none !important; gap: 24px !important; grid-template-columns: minmax(0, 1fr) 372px !important; }
      .tarja { font-size: 18px !important; }
      .titulo { font-size: 52px !important; line-height: 1.1 !important; }
      /* O arquivo do logo tem margem transparente: 20 px dela ficam para fora da coluna */
      #logo-da-previa { position: absolute; left: 36px; top: 52px; height: 48px; width: auto; }` });
    await page.evaluate(async () => {
      const logo = new Image();
      logo.id = 'logo-da-previa';
      logo.src = 'assets/marca/homio-logo-branco.png';
      await logo.decode();
      document.querySelector('.hero').append(logo);
      await document.fonts.ready;
    });
    // As chapas assentam uma a uma em uns 3 s
    await dormir(4000);
    // captureBeyondViewport desligado: ligado, a foto perde as chapas em 3D
    await page.screenshot({ path: SAIDA, type: 'jpeg', quality: 88, captureBeyondViewport: false });
    console.log(`${SAIDA}: 1200 × 630 px, ${(fs.statSync(SAIDA).size / 1024).toFixed(0)} KB`);
  } finally {
    await browser.close();
  }
})().catch((e) => { console.error(e); process.exit(1); });

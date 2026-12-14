// Precisa do Chrome instalado e de `npm install` dentro de scripts/sonda/ (puppeteer-core).
// Rodar a partir de qualquer pasta: node scripts/sonda/referencia.cjs <endereço> [nome] [largura] [telas do fim]
//
// Fotografa uma página de referência (o site da Homio, por exemplo) em fatias
// do tamanho da tela, para comparar o desenho dela com o da nossa página.
// Rola tudo antes, devagar, para as entradas animadas aparecerem.
//
//   node scripts/sonda/referencia.cjs https://sitenovo-gamma.vercel.app/ home 1440
//   node scripts/sonda/referencia.cjs https://sitenovo-gamma.vercel.app/ home-fim 1440 4   (só as 4 últimas telas)
//   node scripts/sonda/referencia.cjs https://sitenovo-gamma.vercel.app/granito granito-cel 390 3
//
// Fotos em <projeto>/.tmp/referencia/<nome>-NN.png, numeradas de cima para baixo.
// Não clica em nada e não envia formulário: só lê. O aviso de cookies é
// escondido na foto (sem aceitar nem recusar), porque cobre o pé da tela.

const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const RAIZ = path.resolve(__dirname, '..', '..');
const SAIDA = path.join(RAIZ, '.tmp', 'referencia');
fs.mkdirSync(SAIDA, { recursive: true });

const dormir = (ms) => new Promise((r) => setTimeout(r, ms));
const [endereco, nomeDado, larguraDada, telasDadas] = process.argv.slice(2);
if (!endereco) { console.error('uso: node scripts/sonda/referencia.cjs <endereço> [nome] [largura] [telas do fim]'); process.exit(1); }
const nome = nomeDado || 'referencia';
const largura = parseInt(larguraDada || '1440', 10);
const altura = largura <= 520 ? 844 : 900;
const telasDoFim = parseInt(telasDadas || '0', 10); // 0 = a página inteira

(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: [`--window-size=${largura},${altura}`, '--no-first-run'] });
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: largura, height: altura, deviceScaleFactor: 1, isMobile: largura <= 520, hasTouch: largura <= 520 });
    await page.goto(endereco, { waitUntil: 'networkidle2', timeout: 60000 });
    await dormir(1200);

    // Rola tudo devagar: as seções do site entram por IntersectionObserver
    await page.evaluate(async () => {
      const dormir = (ms) => new Promise((r) => setTimeout(r, ms));
      const passo = Math.round(window.innerHeight * 0.5);
      for (let y = 0; y < document.documentElement.scrollHeight; y += passo) { window.scrollTo(0, y); await dormir(180); }
      window.scrollTo(0, document.documentElement.scrollHeight); await dormir(500);
    });

    // Esconde o aviso de cookies: qualquer caixa fixa que fale de cookies
    await page.evaluate(() => {
      for (const el of document.querySelectorAll('body *')) {
        if (getComputedStyle(el).position !== 'fixed') continue;
        if (/cookies/i.test(el.textContent || '') && !el.querySelector('nav')) el.style.setProperty('display', 'none', 'important');
      }
    });

    const total = await page.evaluate(() => document.documentElement.scrollHeight);
    const fatias = Math.ceil(total / altura);
    const primeira = telasDoFim > 0 ? Math.max(0, fatias - telasDoFim) : 0;
    console.log(`${endereco}: ${largura}x${altura}, página com ${total}px (${fatias} telas); fotografando da tela ${primeira + 1} à ${fatias}`);

    for (let i = primeira; i < fatias; i++) {
      // A última fatia encosta no fim da página, para não sobrar faixa repetida no meio
      const y = Math.min(i * altura, Math.max(0, total - altura));
      await page.evaluate((yy) => window.scrollTo(0, yy), y);
      await dormir(700);
      const arquivo = path.join(SAIDA, `${nome}-${String(i + 1).padStart(2, '0')}.png`);
      await page.screenshot({ path: arquivo });
      console.log(`  ${path.basename(arquivo)}  (rolagem ${y}px)`);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => { console.error(e.message || e); process.exit(1); });

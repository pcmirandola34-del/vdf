// Precisa do Chrome instalado e de `npm install` dentro de scripts/sonda/ (puppeteer-core).
// Rodar a partir de qualquer pasta: node scripts/sonda/pdf-foto.cjs
//
// Fotos das folhas de um PDF, para ver no papel o que a página imprime. Quem
// desenha é o leitor de PDF do próprio Chrome, uma folha por foto.
// (O scripts/varrer/pdf-foto.ps1 faz o mesmo pelo leitor do Windows, mas em
// 14/12/2026 ele travou na segunda folha do PDF desta página.)
//
// Uso: node pdf-foto.cjs <arquivo.pdf> [folhas] [largura]
//   node pdf-foto.cjs .tmp/sonda2/impressao-sem-rolar.pdf        todas as folhas
//   node pdf-foto.cjs .tmp/sonda2/impressao-sem-rolar.pdf 3      só as três primeiras
//   node pdf-foto.cjs .tmp/sonda2/impressao-sem-rolar.pdf 0 1200 todas, com 1200 px de largura
// As fotos saem ao lado do PDF, com o mesmo nome e "-p1.png", "-p2.png"...
// A proporção é a do A4 em pé; a borda escura em volta é o fundo do leitor.

const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const dormir = (ms) => new Promise((r) => setTimeout(r, ms));

const [arquivo, folhasPedidas = '0', larguraPedida = '900'] = process.argv.slice(2);
if (!arquivo || !fs.existsSync(arquivo)) { console.log('Uso: node pdf-foto.cjs <arquivo.pdf> [folhas] [largura]'); process.exit(1); }
const pdf = path.resolve(arquivo);
const largura = Number(larguraPedida) || 900;
const altura = Math.round(largura * 297 / 210);

// Quantas folhas o PDF tem: conta os objetos "/Type /Page" (o Chrome grava um por folha)
const total = (fs.readFileSync(pdf, 'latin1').match(/\/Type\s*\/Page(?![a-zA-Z])/g) || []).length || 1;
const folhas = Number(folhasPedidas) > 0 ? Math.min(Number(folhasPedidas), total) : total;

(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true });
  try {
    const endereco = 'file:///' + pdf.replace(/\\/g, '/').replace(/ /g, '%20');
    const base = pdf.replace(/\.pdf$/i, '');
    for (let n = 1; n <= folhas; n++) {
      const page = await browser.newPage();
      await page.setViewport({ width: largura, height: altura, deviceScaleFactor: 1 });
      // #page abre na folha pedida; sem barra de ferramentas; a folha ocupa a largura
      await page.goto(`${endereco}#page=${n}&toolbar=0&navpanes=0&view=FitH`, { waitUntil: 'load' });
      await dormir(2500);
      const destino = `${base}-p${n}.png`;
      await page.screenshot({ path: destino });
      console.log(destino);
      await page.close();
    }
    console.log(`${folhas} de ${total} folhas de ${path.basename(pdf)}`);
  } finally {
    await browser.close();
  }
})().catch((e) => { console.error(e); process.exit(1); });

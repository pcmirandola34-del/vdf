// Homio Stones — a varredura de defeitos (varrer.ps1), em Node
//
// Para computador sem o PowerShell 7. Usa a mesma varredura.js desta pasta e os
// mesmos passos do varrer.ps1: abre a página do disco em várias larguras, rola
// tudo, lista o que achou estranho e anda com o Tab para ver a marca do foco.
// Nem tudo que aparece é defeito: ver o começo do varrer.ps1.
//
// Precisa do Chrome instalado e de `npm install` dentro de scripts/sonda/
// (puppeteer-core). Uso, de qualquer pasta:
//   node scripts/varrer/varrer.cjs                    todas as larguras
//   node scripts/varrer/varrer.cjs 390,1440           só estas
//   node scripts/varrer/varrer.cjs 667,844 375        tela baixa (celular deitado)
//
// O relatório sai no terminal e em .tmp/varrer/relatorio.txt. Sai com código 1 se achar algo.

const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const puppeteer = require(require.resolve('puppeteer-core', { paths: [path.join(__dirname, '..', 'sonda')] }));

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const RAIZ = path.resolve(__dirname, '..', '..');
const SAIDA = path.join(RAIZ, '.tmp', 'varrer');
const larguras = (process.argv[2] || '320,390,520,600,860,900,1024,1440,1920').split(',').map(Number);
const baixa = Number(process.argv[3]) || 0;
fs.mkdirSync(SAIDA, { recursive: true });

(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--window-size=1440,900', '--no-first-run'] });
  const linhas = [];
  let total = 0;
  try {
    const page = await browser.newPage();
    await page.evaluateOnNewDocument(fs.readFileSync(path.join(__dirname, 'varredura.js'), 'utf8'));
    for (const largura of larguras) {
      const celular = largura <= 520 || (baixa > 0 && baixa <= 520);
      await page.setViewport({ width: largura, height: baixa || (celular ? 844 : 900), isMobile: celular, hasTouch: celular });
      await page.goto(pathToFileURL(path.join(RAIZ, 'index.html')).href + '?v=' + largura, { waitUntil: 'load' });
      const achados = await page.evaluate((c) => window.__varrer(c), celular);
      // Foco do teclado: Tab de verdade, elemento por elemento, até dar a volta
      const vistos = new Set();
      for (let t = 0; t < 60; t++) {
        await page.keyboard.press('Tab');
        await new Promise((ok) => setTimeout(ok, 60));
        const f = await page.evaluate(() => window.__varrerFoco());
        if (!f.nome || vistos.has(f.nome)) break;
        vistos.add(f.nome);
        if (!f.marcado) achados.push({ tipo: 'foco', onde: f.nome, detalhe: 'recebe o foco do teclado sem marca visível' });
        else if (!f.naTela) achados.push({ tipo: 'foco', onde: f.nome, detalhe: 'recebe o foco fora da tela' });
      }
      for (const a of achados) { const l = `${a.tipo.padEnd(11)} ${String(largura + ' px').padEnd(8)} ${a.onde}: ${a.detalhe}`; linhas.push(l); console.log(l); }
      if (!achados.length) console.log(`${'limpo'.padEnd(11)} ${String(largura + ' px').padEnd(8)} nada (o Tab passou por ${vistos.size} elementos)`);
      total += achados.length;
    }
  } finally {
    fs.writeFileSync(path.join(SAIDA, 'relatorio.txt'), [`Varredura da Homio Stones, ${new Date().toLocaleString('pt-BR')}, ${await browser.version()}`, '', ...linhas].join('\n'));
    await browser.close();
  }
  console.log(`\n${total} achado(s). Relatório em ${SAIDA}`);
  process.exitCode = total ? 1 : 0;
})().catch((e) => { console.error(e); process.exit(1); });

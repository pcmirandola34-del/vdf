// Precisa do Chrome instalado e de `npm install` dentro de scripts/sonda/ (puppeteer-core).
//
// Compara a arte de duas cópias da página, pixel a pixel: congela as animações
// no mesmo instante, fotografa cada seção nas duas e diz quanto mudou. Serve para
// mexer no peso da página sem mudar o desenho.
//
// Uso: node scripts/sonda/comparar-arte.cjs [pasta de antes] [larguras]
//   node scripts/sonda/comparar-arte.cjs .tmp/antes 1440,390
// Para ter a cópia de antes:
//   mkdir -p .tmp/antes && git archive NOME-DO-BRANCH | tar -x -C .tmp/antes
//
// Saída: por seção, a maior diferença de cor (0 a 255) e quantos pixels passam
// de 6. Fotos em .tmp/arte/ (antes, depois e a diferença, em vermelho).

const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const RAIZ = path.resolve(__dirname, '..', '..');
const SAIDA = path.join(RAIZ, '.tmp', 'arte');
const [antes = '.tmp/antes', larguras = '1440,390'] = process.argv.slice(2);
const SECOES = ['.hero', '#plataforma', '#diferenciais', '#depoimento', '#estrutura', '#resultados', '#duvidas', '#agendar'];
// Instantes da animação em que se compara (ms): começo, e com a onda e a chapa no alto
const INSTANTES = [0, 4200];
const dormir = (ms) => new Promise((r) => setTimeout(r, ms));
fs.mkdirSync(SAIDA, { recursive: true });

async function fotografar(browser, pasta, largura, nome) {
  const page = await browser.newPage();
  await page.bringToFront();
  await page.setViewport({ width: largura, height: 900 });
  await page.goto(pathToFileURL(path.resolve(RAIZ, pasta, 'index.html')).href, { waitUntil: 'load' });
  await dormir(2500);
  // Desce a página para tudo aparecer e assentar
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += 400) { scrollTo({ top: y, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 120)); }
    scrollTo({ top: 0, behavior: 'instant' });
  });
  await dormir(3500);
  // O carrossel fica fora da comparação (cada cópia está num ponto do caminho); o que fica preso
  // na tela também: cai em lugar diferente em cada foto (.header e .indice são de cópias antigas,
  // de antes de 16 e de 17/12/2026)
  await page.addStyleTag({ content: '.vitrine, .header, .cabecalho, .indice, .topo { visibility: hidden !important; } .em-descanso, .em-descanso * { animation-play-state: running; }' });
  const fotos = {};
  for (const t of INSTANTES) {
    await page.evaluate((t) => {
      document.getAnimations().forEach((a) => {
        const tempo = a.effect.getComputedTiming();
        a.pause();
        a.currentTime = tempo.iterations === Infinity ? t + (tempo.delay || 0) : tempo.endTime;
      });
    }, t);
    await dormir(400);
    for (const s of SECOES) {
      const el = await page.$(s);
      const arquivo = path.join(SAIDA, `${largura}-${s.slice(1)}-${t}-${nome}.png`);
      // As chapas em 3D não saem na foto por bloco: no topo, a foto é a da janela
      if (s === '.hero') { await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' })); await dormir(800); await page.screenshot({ path: arquivo }); } else await el.screenshot({ path: arquivo });
      fotos[`${s} ${t}`] = arquivo;
    }
  }
  await page.close();
  return fotos;
}

(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--window-size=2000,1100', '--ignore-gpu-blocklist', '--use-angle=d3d11'] });
  try {
    const mesa = await browser.newPage();
    for (const largura of larguras.split(',').map(Number)) {
      const a = await fotografar(browser, antes, largura, 'antes');
      const d = await fotografar(browser, '.', largura, 'depois');
      console.log(`\n=== ${largura} px`);
      for (const chave of Object.keys(a)) {
        const url = (f) => `data:image/png;base64,${fs.readFileSync(f).toString('base64')}`;
        const r = await mesa.evaluate(async (ua, ud) => {
          const ler = async (u) => { const i = new Image(); i.src = u; await i.decode(); const c = new OffscreenCanvas(i.width, i.height); const x = c.getContext('2d'); x.drawImage(i, 0, 0); return x.getImageData(0, 0, i.width, i.height); };
          const [p, q] = [await ler(ua), await ler(ud)];
          if (p.width !== q.width || p.height !== q.height) return { tamanho: `${p.width}x${p.height} -> ${q.width}x${q.height}` };
          let maior = 0; let fora = 0; const marca = new ImageData(p.width, p.height);
          for (let i = 0; i < p.data.length; i += 4) {
            const dif = Math.max(Math.abs(p.data[i] - q.data[i]), Math.abs(p.data[i + 1] - q.data[i + 1]), Math.abs(p.data[i + 2] - q.data[i + 2]));
            maior = Math.max(maior, dif);
            if (dif > 6) fora += 1;
            marca.data.set(dif > 6 ? [255, 0, 0, 255] : [q.data[i], q.data[i + 1], q.data[i + 2], 90], i);
          }
          const c = document.createElement('canvas'); c.width = p.width; c.height = p.height; c.getContext('2d').putImageData(marca, 0, 0);
          return { maior, fora, total: p.width * p.height, foto: c.toDataURL('image/png') };
        }, url(a[chave]), url(d[chave]));
        if (r.tamanho) { console.log(`REVER ${chave}: mudou de tamanho, ${r.tamanho}`); continue; }
        if (r.fora) fs.writeFileSync(a[chave].replace('-antes.png', '-diferenca.png'), Buffer.from(r.foto.split(',')[1], 'base64'));
        console.log(`${r.fora ? 'REVER' : 'ok   '} ${chave.padEnd(18)} maior diferença ${String(r.maior).padStart(3)}; ${r.fora} de ${r.total} pixels passam de 6`);
      }
    }
  } finally {
    await browser.close();
  }
})();

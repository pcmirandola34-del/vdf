// Precisa do Chrome instalado e de `npm install` dentro de scripts/sonda/ (puppeteer-core).
// Rodar a partir de qualquer pasta: node scripts/sonda/video.cjs
//
// Olha um vídeo quadro a quadro, sem programa de vídeo: quem abre é o próprio
// Chrome. Serve para ler as gravações de tela que chegam como pedido (as antigas
// estão em referencias/videos/) e achar o instante de um tranco.
//
// Uso: node video.cjs <vídeo> [início] [fim] [passo] [colunas] [largura do quadro]
//   node video.cjs "referencias/videos/2026-12-08 17-38-19.mp4"            um quadro por segundo
//   node video.cjs "referencias/videos/2026-12-08 17-38-19.mp4" 4 6 0.1    de 4 a 6 s, dez por segundo
//   node video.cjs <vídeo> --quadro 4.3                 um quadro só, no tamanho do vídeo
//   node video.cjs <vídeo> --quadro 4.3 2 0 0 640 120   ampliado 2x, só o recorte (x y largura altura)
// As folhas saem em <projeto>/.tmp/video/, com o tempo escrito em cada quadro.

const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const SAIDA = path.join(path.resolve(__dirname, '..', '..'), '.tmp', 'video');
const dormir = (ms) => new Promise((r) => setTimeout(r, ms));

const args = process.argv.slice(2);
const arquivo = args.shift();
if (!arquivo || !fs.existsSync(arquivo)) { console.log('Uso: node video.cjs <vídeo> [início] [fim] [passo] [colunas] [largura do quadro]\n     node video.cjs <vídeo> --quadro <tempo> [ampliação] [x y largura altura]'); process.exit(1); }
const video = pathToFileURL(path.resolve(arquivo)).href;
const nome = path.basename(arquivo).replace(/\.[^.]+$/, '').replace(/\s+/g, '-');
const umSo = args[0] === '--quadro';
const numeros = args.filter((a) => a !== '--quadro').map(Number);
fs.mkdirSync(SAIDA, { recursive: true });

(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--allow-file-access-from-files', '--autoplay-policy=no-user-gesture-required'] });
  try {
    const page = await browser.newPage();
    // A página que segura os vídeos também mora no disco, senão o Chrome não deixa abrir o arquivo
    const mesa = path.join(SAIDA, 'mesa.html');
    fs.writeFileSync(mesa, '<!doctype html><meta charset="utf-8"><body style="margin:0;background:#222;font:14px monospace;color:#ff0"><div id="folha" style="display:grid;gap:4px;padding:4px"></div></body>');
    await page.goto(pathToFileURL(mesa).href);

    const meta = await page.evaluate((src) => new Promise((ok) => {
      const v = document.createElement('video');
      v.muted = true; v.preload = 'auto'; v.src = src;
      v.onloadedmetadata = () => ok({ duracao: v.duration, largura: v.videoWidth, altura: v.videoHeight });
      v.onerror = () => ok({ erro: v.error ? v.error.message || `código ${v.error.code}` : 'desconhecido' });
    }), video);
    if (meta.erro) throw new Error(`O Chrome não abriu o vídeo: ${meta.erro}`);
    console.log(`${path.basename(arquivo)}: ${meta.duracao.toFixed(1)} s, ${meta.largura} × ${meta.altura} px`);

    // Põe na folha um quadro por tempo pedido e espera todos chegarem ao lugar
    const montar = (tempos, colunas, l, a, comTempo) => page.evaluate(async (src, ts, cs, lq, aq, legenda) => {
      const folha = document.getElementById('folha');
      folha.style.gridTemplateColumns = `repeat(${cs}, ${lq}px)`;
      folha.innerHTML = '';
      await Promise.all(ts.map((t) => new Promise((ok) => {
        const caixa = document.createElement('div');
        caixa.style.position = 'relative';
        const v = document.createElement('video');
        v.muted = true; v.preload = 'auto';
        v.style.cssText = `width:${lq}px;height:${aq}px;display:block;background:#000`;
        v.onloadeddata = () => { v.currentTime = t; };
        v.onseeked = ok; v.onerror = ok;
        v.src = src;
        caixa.append(v);
        if (legenda) {
          const marca = document.createElement('div');
          marca.textContent = t.toFixed(2) + ' s';
          marca.style.cssText = 'position:absolute;left:4px;top:2px;background:#000c;padding:1px 4px';
          caixa.append(marca);
        }
        folha.append(caixa);
      })));
    }, video, tempos, colunas, l, a, comTempo);

    if (umSo) {
      const [tempo = 0, vezes = 1, x, y, w, h] = numeros;
      const l = Math.round(meta.largura * vezes), a = Math.round(meta.altura * vezes);
      await page.setViewport({ width: l + 8, height: a + 8 });
      await montar([tempo], 1, l, a, false);
      await dormir(300);
      const destino = path.join(SAIDA, `${nome}-${tempo.toFixed(2)}s.png`);
      const clip = h ? { x: 4 + x * vezes, y: 4 + y * vezes, width: w * vezes, height: h * vezes } : { x: 4, y: 4, width: l, height: a };
      await page.screenshot({ path: destino, clip });
      console.log(destino);
      return;
    }

    const [inicio = 0, fim = 0, passo = 1, colunas = 3, largura = 640] = numeros;
    const ate = Math.min(fim || meta.duracao, meta.duracao - 0.05);
    const tempos = [];
    for (let t = inicio; t <= ate + 1e-6; t += passo) tempos.push(Number(t.toFixed(3)));
    const altura = Math.round(largura * meta.altura / meta.largura);
    const porFolha = colunas * Math.max(1, Math.floor(1400 / (altura + 4)));
    for (let f = 0; f * porFolha < tempos.length; f++) {
      const lote = tempos.slice(f * porFolha, (f + 1) * porFolha);
      await page.setViewport({ width: colunas * (largura + 4) + 4, height: Math.ceil(lote.length / colunas) * (altura + 4) + 4 });
      await montar(lote, colunas, largura, altura, true);
      await dormir(300);
      const destino = path.join(SAIDA, `${nome}-${String(f).padStart(2, '0')}.png`);
      await page.screenshot({ path: destino });
      console.log(`${destino}  de ${lote[0]} a ${lote[lote.length - 1]} s`);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => { console.error(e.message); process.exit(1); });

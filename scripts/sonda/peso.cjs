// Precisa do Chrome instalado e de `npm install` dentro de scripts/sonda/ (puppeteer-core).
//
// Quanto a página pesa em cada seção: para em cada uma, deixa tudo que anda
// sozinho andar, e mede por 4 s. Depois rola a página inteira e mede de novo.
// Serve para comparar antes e depois de uma mudança, no mesmo computador; não é
// medida absoluta (o Chrome roda sem janela à vista).
//
// Uso: node scripts/sonda/peso.cjs [largura] [lentidão] [pasta]
//   node scripts/sonda/peso.cjs                     1440 px, processador normal, esta pasta
//   node scripts/sonda/peso.cjs 1440 4              processador 4 vezes mais lento
//   node scripts/sonda/peso.cjs 1440 4 .tmp/antes   outra cópia da página, para comparar
// Para ter a cópia de antes:
//   mkdir -p .tmp/antes && git archive NOME-DO-BRANCH | tar -x -C .tmp/antes
//
// Colunas:
//   qps      quadros por segundo (60 é o teto)
//   pior     5% dos quadros demoram mais que isto, em ms (16,7 é o ideal)
//   js, estilo, layout, pintura, raster, gpu
//            milissegundos de trabalho por segundo de página, por tipo (gpu é
//            montar e entregar o quadro para a placa de vídeo)
//   anim     animações rodando / quantas delas estão fora da tela (trabalho à toa)
//   nós      elementos na página

const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const RAIZ = path.resolve(__dirname, '..', '..');
const [largura = '1440', lento = '1', pasta = '.'] = process.argv.slice(2);
const PAGINA = pathToFileURL(path.resolve(RAIZ, pasta, 'index.html')).href;
const PARADAS = ['topo', 'plataforma', 'diferenciais', 'depoimento', 'resultados', 'duvidas', 'agendar'];
const MEDIR = 4000;
const dormir = (ms) => new Promise((r) => setTimeout(r, ms));

const TIPOS = {
  js: ['FunctionCall', 'EvaluateScript', 'FireAnimationFrame', 'TimerFire', 'EventDispatch'],
  estilo: ['UpdateLayoutTree', 'RecalculateStyles'],
  layout: ['Layout'],
  pintura: ['Paint', 'PrePaint', 'Layerize', 'Commit'],
  raster: ['RasterTask'],
  gpu: ['DirectRenderer::DrawFrame', 'SkiaOutputSurfaceImplOnGpu::SwapBuffers'],
};

// Soma a duração dos eventos de cada tipo, sem contar duas vezes os que estão um dentro do outro
function somar(eventos) {
  const total = {};
  for (const [tipo, nomes] of Object.entries(TIPOS)) {
    const porLinha = {};
    for (const e of eventos) {
      if (e.ph !== 'X' || !nomes.includes(e.name)) continue;
      (porLinha[`${e.pid}/${e.tid}`] = porLinha[`${e.pid}/${e.tid}`] || []).push([e.ts, e.ts + (e.dur || 0)]);
    }
    let soma = 0;
    for (const lista of Object.values(porLinha)) {
      lista.sort((a, b) => a[0] - b[0]);
      let fim = -Infinity;
      for (const [a, b] of lista) { soma += Math.max(0, b - Math.max(a, fim)); fim = Math.max(fim, b); }
    }
    total[tipo] = soma / 1000;
  }
  return total;
}

// Conta os quadros na página durante `ms`; com `rolar`, desce a página inteira enquanto conta
const quadros = (page, ms, rolar) => page.evaluate((ms, rolar) => new Promise((ok) => {
  const tempos = [];
  let ultimo = 0;
  const t0 = performance.now();
  const alto = document.documentElement.scrollHeight - innerHeight;
  const q = (t) => {
    if (ultimo) tempos.push(t - ultimo);
    ultimo = t;
    if (rolar) scrollTo({ top: alto * Math.min(1, (t - t0) / ms), behavior: 'instant' });
    if (t - t0 < ms) requestAnimationFrame(q);
    else {
      const soma = tempos.reduce((a, b) => a + b, 0);
      tempos.sort((a, b) => a - b);
      ok({ qps: 1000 / (soma / tempos.length), pior: tempos[Math.floor(tempos.length * 0.95)], s: soma / 1000 });
    }
  };
  requestAnimationFrame(q);
}), ms, rolar);

const animacoes = (page) => page.evaluate(() => {
  const l = document.getAnimations().filter((a) => a.playState === 'running' && a.effect && a.effect.target);
  const fora = l.filter((a) => { const r = a.effect.target.getBoundingClientRect(); return r.bottom < -50 || r.top > innerHeight + 50; });
  return { total: l.length, fora: fora.length };
});

(async () => {
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: true,
    // A janela tem de caber a página: o que passa dela (800 px, se não se diz nada) o Chrome nem desenha
    args: [`--window-size=${Number(largura) + 40},1100`, '--no-first-run', '--ignore-gpu-blocklist', '--enable-gpu-rasterization', '--use-angle=d3d11'],
  });
  try {
    const page = await browser.newPage();
    const altura = Number(largura) < 700 ? 842 : 900;
    await page.setViewport({ width: Number(largura), height: altura });
    await page.goto(PAGINA, { waitUntil: 'load' });
    const placa = await page.evaluate(() => {
      const g = document.createElement('canvas').getContext('webgl');
      const d = g && g.getExtension('WEBGL_debug_renderer_info');
      return d ? g.getParameter(d.UNMASKED_RENDERER_WEBGL) : 'sem placa';
    });
    console.log(`${pasta === '.' ? 'esta pasta' : pasta}, ${largura} px, processador ${lento}x mais lento, placa: ${placa}`);
    if (Number(lento) > 1) await page.emulateCPUThrottling(Number(lento));
    const cabeca = ['parada', 'qps', 'pior', 'js', 'estilo', 'layout', 'pintura', 'raster', 'gpu', 'anim', 'nós'];
    const linha = (c) => console.log(c.map((v, i) => (i ? String(v).padStart(8) : String(v).padEnd(12))).join(''));
    linha(cabeca);
    const arquivo = path.join(RAIZ, '.tmp', 'peso-trace.json');
    fs.mkdirSync(path.dirname(arquivo), { recursive: true });

    const medir = async (nome, rolar) => {
      const an = await animacoes(page);
      await page.tracing.start({ path: arquivo, categories: ['devtools.timeline', 'disabled-by-default-devtools.timeline', 'viz', 'gpu'] });
      const q = await quadros(page, rolar ? 8000 : MEDIR, rolar);
      await page.tracing.stop();
      const t = somar(JSON.parse(fs.readFileSync(arquivo, 'utf8')).traceEvents);
      const por = (v) => (v / q.s).toFixed(1);
      const nos = await page.evaluate(() => document.querySelectorAll('*').length);
      linha([nome, q.qps.toFixed(0), q.pior.toFixed(1), por(t.js), por(t.estilo), por(t.layout), por(t.pintura), por(t.raster), por(t.gpu), rolar ? '' : `${an.total}/${an.fora}`, nos]);
    };

    await dormir(4500); // a entrada do topo termina
    for (const id of PARADAS) {
      await page.evaluate((id) => {
        const el = document.getElementById(id);
        scrollTo({ top: id === 'topo' ? 0 : el.getBoundingClientRect().top + scrollY - 60, behavior: 'instant' });
      }, id);
      await dormir(id === 'topo' ? 500 : 3500); // os elementos aparecem e assentam
      await medir(id, false);
    }
    await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
    await dormir(1500);
    await medir('rolando', true);
    fs.unlinkSync(arquivo);
  } finally {
    await browser.close();
  }
})();

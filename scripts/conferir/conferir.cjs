// Homio Stones — a conferência da página (conferir.ps1), em Node
//
// Para computador sem o PowerShell 7. São o mesmo roteiro (roteiro.js, nesta
// pasta) e os mesmos itens do conferir.ps1, na mesma ordem: mudou um item lá,
// mude aqui também. O que cada item confere está no começo do conferir.ps1.
//
// Precisa do Chrome instalado e de `npm install` dentro de scripts/sonda/
// (puppeteer-core). Uso, de qualquer pasta:
//   node scripts/conferir/conferir.cjs
//
// O relatório sai no terminal e em .tmp/conferir/relatorio.txt; as fotos dos
// momentos principais, em .tmp/conferir/. Sai com código 1 se algo falhar.

const fs = require('fs');
const path = require('path');
const http = require('http');
const { pathToFileURL } = require('url');
const puppeteer = require(require.resolve('puppeteer-core', { paths: [path.join(__dirname, '..', 'sonda')] }));

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const RAIZ = path.resolve(__dirname, '..', '..');
const SAIDA = path.join(RAIZ, '.tmp', 'conferir');
const PORTA = 5599;
const SITE = `http://localhost:${PORTA}/index.html`;
fs.mkdirSync(SAIDA, { recursive: true });

const dormir = (ms) => new Promise((r) => setTimeout(r, ms));
const TIPOS = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
const servidor = http.createServer((req, res) => {
  const arquivo = path.resolve(RAIZ, '.' + decodeURIComponent(req.url.split('?')[0]).replace(/\/$/, '/index.html'));
  if (!arquivo.startsWith(RAIZ + path.sep) || !fs.existsSync(arquivo) || fs.statSync(arquivo).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': TIPOS[path.extname(arquivo).toLowerCase()] || 'application/octet-stream' });
  fs.createReadStream(arquivo).pipe(res);
});

const resultados = [];
function anotar(item, onde, r) {
  resultados.push({ item, onde, ...r });
  console.log(`${r.ok ? 'ok    ' : 'FALHOU'}  ${item.padEnd(28)} ${onde.padEnd(26)} ${r.detalhe}`);
}

(async () => {
  await new Promise((ok) => servidor.listen(PORTA, ok));
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--window-size=1440,900', '--no-first-run'] });
  try {
    const page = await browser.newPage();
    await page.evaluateOnNewDocument(fs.readFileSync(path.join(__dirname, 'roteiro.js'), 'utf8'));
    const tamanho = (largura, altura, celular) => page.setViewport({ width: largura, height: altura, isMobile: celular, hasTouch: celular });
    const abrir = (url) => page.goto(url, { waitUntil: 'load' });
    const rodar = (nome, ...args) => page.evaluate((n, a) => window.__conferir[n](...a), nome, args);
    const conferir = async (item, onde, nome, ...args) => {
      let r;
      try { r = await rodar(nome, ...args); } catch (e) { r = { ok: false, detalhe: 'parou: ' + e.message.split('\n')[0] }; }
      anotar(item, onde, r);
    };
    const foto = (nome) => page.screenshot({ path: path.join(SAIDA, nome + '.png') });

    // ── No computador ──
    await tamanho(1440, 900, false);
    let onde = 'claro, 1440 px';
    await abrir(SITE);
    // A ordem importa: o "+40" conta uma vez só por carga, então os Diferenciais
    // vêm antes de quem rola a página inteira (botões, rolagem e menu)
    await conferir('Abrir pelo servidor', onde, 'carregou');
    await conferir('Entrada do topo', onde, 'topo');
    await foto('topo-claro');
    await conferir('Mouse inclina a pilha', onde, 'pilha');
    await conferir('Cabeçalho e anel', onde, 'cabecalho');
    await foto('cabecalho-claro');
    await conferir('Catálogo único', onde, 'catalogoUnico');
    await foto('catalogo-claro');
    await conferir('Diferenciais', onde, 'diferenciais');
    await foto('diferenciais-claro');
    await conferir('Problema e solução', onde, 'depoimento');
    await foto('depoimento-claro');
    await conferir('Resultados', onde, 'resultados');
    await foto('resultados-claro');
    await conferir('Dúvidas abrem e fecham', onde, 'duvidas');
    await foto('duvidas-claro');
    await conferir('Botões de agendar e topo', onde, 'agendar');
    await foto('agendar-claro');
    await conferir('Rolagem até a seção e roda', onde, 'rolagem');
    await conferir('Só o menu da Homio', onde, 'menuSo');
    await conferir('Sem erro de JavaScript', onde, 'semErros');

    // ── Recarregar no meio da página ──
    await abrir(SITE);
    await rodar('irPara', 1500);
    await page.reload({ waitUntil: 'load' });
    await conferir('Recarregar no meio', onde, 'recarregou');

    // ── Janela mudando de tamanho, como quem arrasta a borda ──
    async function redimensionar(nome) {
      await tamanho(1440, 900, false);
      await abrir(SITE);
      await rodar('prepararLeitura');
      const marca = await rodar('marcarLeitura');
      let maior = 0;
      const layouts = {};
      const larguras = [];
      for (let l = 1440; l >= 400; l -= 40) larguras.push(l);
      for (let l = 440; l <= 1440; l += 40) larguras.push(l);
      for (const l of larguras) {
        await tamanho(l, 900, false);
        await dormir(70);
        maior = Math.max(maior, (await rodar('desvio')).desvio);
        if ([1000, 920, 840, 480].includes(l) && !layouts[l]) {
          // Os blocos deslizam até o lugar novo em até 0,9 s (interface/adaptacao.js): só se mede depois
          await dormir(900);
          layouts[l] = await rodar('layout');
        }
      }
      await dormir(1200);
      const final = (await rodar('desvio')).desvio;
      // As quebras da página: 960 px (a pilha sai, o carrossel com duas fichas por tela), 860 px (a solução
      // embaixo do problema e as dúvidas numa coluna, no modelo de duas colunas) e 520 px (uma ficha)
      const por = (campo) => [1000, 920, 840, 480].map((l) => layouts[l][campo]).join('/');
      const certo = por('resultados') === '3/2/2/1' && por('duvidas') === (layouts[1000].duvidasCentro ? '1/1/1/1' : '2/2/1/1') && por('pilha') === 'true/false/false/false' && por('ouvimos') === '2/2/1/1';
      anotar('Janela mudando de tamanho', nome, { ok: marca.ok && maior <= 6 && final <= 3 && certo,
        detalhe: `${marca.detalhe}; arrastando de 1440 a 400 px e de volta, a leitura saiu no máximo ${maior} px do lugar e terminou a ${final} px; em 1000, 920, 840 e 480 px: fichas por tela ${por('resultados')}, colunas das dúvidas ${por('duvidas')}, pilha de chapas ${por('pilha')}, colunas do problema e da solução ${por('ouvimos')}` });
    }
    await redimensionar('claro, 1440 → 400 → 1440');

    // ── Celular ──
    await tamanho(390, 844, true);
    onde = 'claro, 390 px';
    await abrir(SITE);
    await conferir('Entrada do topo', onde, 'topo');
    await foto('celular-topo');
    await conferir('Catálogo único', onde, 'catalogoUnico');
    await foto('celular-catalogo');
    await conferir('Diferenciais', onde, 'diferenciais');
    await foto('celular-diferenciais');
    await conferir('Problema e solução', onde, 'depoimento');
    await foto('celular-depoimento');
    await conferir('Resultados', onde, 'resultados');
    await conferir('Dúvidas abrem e fecham', onde, 'duvidas');
    await conferir('Menu no celular', onde, 'menuCelular');
    await foto('celular-agendar');
    await conferir('Sem erro de JavaScript', onde, 'semErros');

    // ── Link direto para uma seção ──
    await tamanho(1440, 900, false);
    await abrir(`${SITE}?direto#diferenciais`);
    await conferir('Link direto para uma seção', '#diferenciais', 'linkDireto', 'diferenciais');

    // ── Reduzir movimento ──
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    await abrir(SITE);
    await conferir('Reduzir movimento', 'claro, 1440 px', 'reduzido');
    await redimensionar('reduzir movimento');
    await page.emulateMediaFeatures([]);

    // ── Direto do disco, sem servidor ──
    await abrir(pathToFileURL(path.join(RAIZ, 'index.html')).href);
    await conferir('Abrir direto do arquivo', 'file://', 'arquivo');
  } finally {
    const versao = await browser.version();
    await browser.close();
    servidor.close();
    const falhas = resultados.filter((r) => !r.ok).length;
    fs.writeFileSync(path.join(SAIDA, 'relatorio.txt'), [`Conferência da Homio Stones, ${new Date().toLocaleString('pt-BR')}, ${versao}`, '',
      ...resultados.map((r) => `${r.ok ? 'ok    ' : 'FALHOU'}  ${r.item} (${r.onde}): ${r.detalhe}`)].join('\n'));
    console.log(`\n${resultados.length - falhas} de ${resultados.length} itens passaram. Relatório e fotos em ${SAIDA}`);
    process.exitCode = falhas ? 1 : 0;
  }
})().catch((e) => { console.error(e); process.exit(1); });

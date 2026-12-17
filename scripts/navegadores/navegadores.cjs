// Homio Stones — a página no Firefox e no motor do Safari (WebKit), em Node
//
// Chrome, Opera e Edge são parentes; o Firefox e o Safari, não. O que passa nas
// outras ferramentas e quebra aqui é defeito que o Chrome esconde. Roda o roteiro
// da conferência (scripts/conferir/roteiro.js) e a varredura de defeitos
// (scripts/varrer/varredura.js), e fotografa cada seção.
//
// O WebKit daqui é o motor do Safari montado para Windows pelo Playwright. Acha o
// que o Safari não entende, mas não é um iPhone: a barra de endereço que encolhe, o
// toque e a letra de verdade só se veem no aparelho. Ele também não faz 3D: a pilha
// de chapas do topo sai achatada nas fotos, como sai um cubo simples de teste. Não é
// defeito da página; a pilha no Safari se confere num Mac, num iPad ou num iPhone.
//
// Preparar, uma vez (ocupa uns 550 MB dentro desta pasta, fora do git; nada é
// instalado no computador):
//   npm install --prefix scripts/navegadores
//   node scripts/navegadores/navegadores.cjs --baixar
//
// Uso, de qualquer pasta:
//   node scripts/navegadores/navegadores.cjs                   os dois, tudo
//   node scripts/navegadores/navegadores.cjs webkit            só um navegador
//   node scripts/navegadores/navegadores.cjs firefox varredura só uma parte:
//                                                              roteiro, varredura ou fotos
//
// O relatório sai no terminal e em .tmp/navegadores/relatorio.txt; as fotos, na
// mesma pasta. Sai com código 1 se algo falhar.

const fs = require('fs');
const http = require('http');
const path = require('path');
const { pathToFileURL } = require('url');
const { spawnSync } = require('child_process');

// Os navegadores ficam dentro de node_modules, e não na pasta do usuário
process.env.PLAYWRIGHT_BROWSERS_PATH = '0';
const CORE = path.join(__dirname, 'node_modules', 'playwright-core');
if (!fs.existsSync(CORE)) { console.error('Falta preparar: npm install --prefix scripts/navegadores'); process.exit(1); }
const args = process.argv.slice(2);
if (args.includes('--baixar')) process.exit(spawnSync(process.execPath, [path.join(CORE, 'cli.js'), 'install', 'firefox', 'webkit'], { stdio: 'inherit' }).status);

const motores = require(CORE);
const RAIZ = path.resolve(__dirname, '..', '..');
const SAIDA = path.join(RAIZ, '.tmp', 'navegadores');
const PORTA = 5601;
const SITE = `http://localhost:${PORTA}/index.html`;
const ler = (caminho) => fs.readFileSync(path.join(RAIZ, 'scripts', caminho), 'utf8');
fs.mkdirSync(SAIDA, { recursive: true });

const pedidos = ['firefox', 'webkit'].filter((n) => args.includes(n));
const navegadores = pedidos.length ? pedidos : ['firefox', 'webkit'];
const escolhidas = ['roteiro', 'varredura', 'fotos'].filter((p) => args.includes(p));
const faz = (parte) => !escolhidas.length || escolhidas.includes(parte);

const dormir = (ms) => new Promise((ok) => setTimeout(ok, ms));
const TIPOS = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
const servidor = http.createServer((req, res) => {
  const arquivo = path.resolve(RAIZ, '.' + decodeURIComponent(req.url.split('?')[0]).replace(/\/$/, '/index.html'));
  if (!arquivo.startsWith(RAIZ + path.sep) || !fs.existsSync(arquivo) || fs.statSync(arquivo).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': TIPOS[path.extname(arquivo).toLowerCase()] || 'application/octet-stream' });
  fs.createReadStream(arquivo).pipe(res);
});

const resultados = [];
function anotar(nome, item, onde, r) {
  resultados.push({ ok: r.ok, linha: `${r.ok ? 'ok    ' : 'FALHOU'}  ${nome}  ${item} (${onde}): ${r.detalhe}` });
  console.log(`${r.ok ? 'ok    ' : 'FALHOU'}  ${nome.padEnd(8)} ${item.padEnd(26)} ${onde.padEnd(20)} ${r.detalhe}`);
}

// Uma janela nova, com um roteiro posto antes dos scripts da página. O Firefox do
// Playwright não imita celular: ali, o celular é só a largura
async function janela(navegador, nome, largura, altura, roteiro, opcoes = {}) {
  const celular = largura <= 520;
  const contexto = await navegador.newContext({ viewport: { width: largura, height: altura }, ...(celular ? { hasTouch: true, ...(nome === 'webkit' ? { isMobile: true } : {}) } : {}), ...opcoes });
  if (roteiro) await contexto.addInitScript(roteiro);
  return { contexto, page: await contexto.newPage() };
}

async function rodarRoteiro(navegador, nome) {
  const roteiro = ler('conferir/roteiro.js');
  const abrirCom = async (largura, altura, opcoes) => {
    const { contexto, page } = await janela(navegador, nome, largura, altura, roteiro, opcoes);
    const chamar = (funcao, ...a) => page.evaluate(([n, x]) => window.__conferir[n](...x), [funcao, a]);
    const conferir = async (item, onde, funcao, ...a) => {
      let r;
      try { r = await chamar(funcao, ...a); } catch (e) { r = { ok: false, detalhe: 'parou: ' + e.message.split('\n')[0] }; }
      anotar(nome, item, onde, r);
    };
    return { contexto, page, chamar, conferir };
  };

  // ── No computador ── (a ordem é a do conferir.cjs: o "+40" conta uma vez por carga)
  {
    const { contexto, page, chamar, conferir } = await abrirCom(1440, 900);
    await page.goto(SITE);
    const itens = [['Abrir pelo servidor', 'carregou'], ['Entrada do topo', 'topo'], ['Mouse inclina a pilha', 'pilha'], ['Cabeçalho e anel', 'cabecalho'],
      ['Catálogo único', 'catalogoUnico'], ['Diferenciais', 'diferenciais'], ['Problema e solução', 'depoimento'], ['Resultados', 'resultados'], ['Dúvidas abrem e fecham', 'duvidas'], ['Botões de agendar e topo', 'agendar'],
      ['Rolagem até a seção e roda', 'rolagem'], ['Só o menu da Homio', 'menuSo'], ['Sem erro de JavaScript', 'semErros']];
    for (const [item, funcao] of itens) await conferir(item, '1440 px', funcao);

    await page.goto(SITE);
    await chamar('irPara', 1500);
    await page.reload();
    await conferir('Recarregar no meio', '1440 px', 'recarregou');

    // A janela estreita e alarga, como quem arrasta a borda: a leitura fica no lugar?
    await page.goto(SITE);
    await chamar('prepararLeitura');
    const marca = await chamar('marcarLeitura');
    let maior = 0;
    const larguras = [];
    for (let l = 1440; l >= 400; l -= 80) larguras.push(l);
    for (let l = 480; l <= 1440; l += 80) larguras.push(l);
    for (const l of larguras) {
      await page.setViewportSize({ width: l, height: 900 });
      await dormir(120);
      maior = Math.max(maior, (await chamar('desvio')).desvio);
    }
    await dormir(1200);
    const final = (await chamar('desvio')).desvio;
    anotar(nome, 'Janela mudando de tamanho', '1440 → 400 → 1440', { ok: marca.ok && maior <= 6 && final <= 3, detalhe: `${marca.detalhe}; a leitura saiu no máximo ${maior} px do lugar e terminou a ${final} px` });
    await page.goto(`${SITE}?direto#diferenciais`);
    await conferir('Link direto para uma seção', '#diferenciais', 'linkDireto', 'diferenciais');
    await page.goto(pathToFileURL(path.join(RAIZ, 'index.html')).href);
    await conferir('Abrir direto do arquivo', 'file://', 'arquivo');
    await contexto.close();
  }
  // ── Celular ──
  {
    const { contexto, page, conferir } = await abrirCom(390, 844);
    await page.goto(SITE);
    for (const [item, funcao] of [['Entrada do topo', 'topo'], ['Catálogo único', 'catalogoUnico'], ['Diferenciais', 'diferenciais'], ['Problema e solução', 'depoimento'], ['Resultados', 'resultados'], ['Dúvidas abrem e fecham', 'duvidas'], ['Menu no celular', 'menuCelular'], ['Sem erro de JavaScript', 'semErros']]) await conferir(item, '390 px', funcao);
    await contexto.close();
  }
  // ── Reduzir movimento ──
  {
    const { contexto, page, conferir } = await abrirCom(1440, 900, { reducedMotion: 'reduce' });
    await page.goto(SITE);
    await conferir('Reduzir movimento', '1440 px', 'reduzido');
    await contexto.close();
  }
}

async function rodarVarredura(navegador, nome) {
  const roteiro = ler('varrer/varredura.js');
  for (const largura of [320, 390, 768, 1024, 1440]) {
    const { contexto, page } = await janela(navegador, nome, largura, largura <= 520 ? 844 : 900, roteiro);
    await page.goto(SITE);
    const achados = await page.evaluate((celular) => window.__varrer(celular), largura <= 520);
    if (!achados.length) anotar(nome, 'Varredura', `${largura} px`, { ok: true, detalhe: 'nada' });
    for (const a of achados) anotar(nome, 'Varredura', `${largura} px`, { ok: false, detalhe: `${a.tipo}: ${a.onde}: ${a.detalhe}` });
    await contexto.close();
  }
}

async function fotografar(navegador, nome) {
  const onde = ['#topo', '.frentes > .frente:first-child', '.frentes > .frente:nth-child(2)', '#diferenciais', '.difs--par', '.difs--grade', '#depoimento', '#estrutura', '#resultados', '#duvidas', '#agendar'];
  for (const largura of [1440, 390]) {
    const { contexto, page } = await janela(navegador, nome, largura, largura <= 520 ? 844 : 900, null);
    await page.goto(SITE);
    await dormir(4500);
    for (const [i, seletor] of onde.entries()) {
      const achou = await page.evaluate((s) => { const el = document.querySelector(s); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - (s === '#topo' ? 400 : 110), behavior: 'instant' }); return !!el; }, seletor);
      if (!achou) { anotar(nome, 'Fotos', `${largura} px`, { ok: false, detalhe: `não achei ${seletor}` }); continue; }
      await dormir(2800);
      await page.screenshot({ path: path.join(SAIDA, `${nome}-${largura}-${i}-${seletor.replace(/[^a-z0-9_]/gi, '')}.png`) });
    }
    await contexto.close();
  }
}

(async () => {
  await new Promise((ok, falha) => servidor.once('error', falha).listen(PORTA, ok));
  const versoes = [];
  try {
    for (const nome of navegadores) {
      const navegador = await motores[nome].launch();
      versoes.push(`${nome} ${navegador.version()}`);
      console.log(`── ${nome} ${navegador.version()}`);
      try {
        if (faz('roteiro')) await rodarRoteiro(navegador, nome);
        if (faz('varredura')) await rodarVarredura(navegador, nome);
        if (faz('fotos')) await fotografar(navegador, nome);
      } finally { await navegador.close(); }
    }
  } finally { servidor.close(); }
  const falhas = resultados.filter((r) => !r.ok).length;
  fs.writeFileSync(path.join(SAIDA, 'relatorio.txt'), [`A página em outros navegadores, ${new Date().toLocaleString('pt-BR')}: ${versoes.join(', ')}`, '', ...resultados.map((r) => r.linha)].join('\n'));
  console.log(`\n${resultados.length - falhas} de ${resultados.length} itens passaram. Relatório e fotos em ${SAIDA}`);
  process.exitCode = falhas ? 1 : 0;
})().catch((e) => { console.error(e); process.exit(1); });

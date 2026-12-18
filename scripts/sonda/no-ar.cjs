// Precisa do Chrome instalado e de `npm install` dentro de scripts/sonda/ (puppeteer-core).
// Rodar a partir de qualquer pasta: node scripts/sonda/no-ar.cjs
//
// A página que está NO AR é a do último commit? Para rodar depois de um envio à
// main, que a Vercel publica sozinha em menos de um minuto.
//   1. Cada arquivo que sobe (o que está no git, menos o que o .vercelignore
//      barra) é igual, byte a byte, ao do commit.
//   2. Os cabeçalhos que deixam a página fora da busca estão lá, e documento e
//      ferramenta do projeto não abrem por lá.
//   3. A página abre em 1440 e em 390 px sem erro no console e sem arquivo
//      faltando, com o JavaScript ligado ("js pronto"), as seções do index.html
//      na mesma ordem e sem passar da largura da tela, no alto e no fim.
//
// Uso: node no-ar.cjs [endereço]
//   sem endereço, confere https://homiostones.vercel.app/
// Cada linha diz "ok" ou "REVER"; sai com 1 se houver REVER. Fotos do alto e do
// fim da página em <projeto>/.tmp/vercel/. Só lê: nada é enviado.

const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { createHash } = require('crypto');

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const RAIZ = path.resolve(__dirname, '..', '..'); // a pasta do projeto, mesmo com espaço no caminho
const SAIDA = path.join(RAIZ, '.tmp', 'vercel');
const ENDERECO = (process.argv[2] || 'https://homiostones.vercel.app/').replace(/\/*$/, '/');
fs.mkdirSync(SAIDA, { recursive: true });

const git = (...args) => execFileSync('git', ['-c', 'core.quotepath=off', ...args], { cwd: RAIZ, maxBuffer: 256 * 1024 * 1024 });
const linhas = (saida) => saida.toString('utf8').split('\n').filter(Boolean);
const marca = (dados) => createHash('sha256').update(dados).digest('hex').slice(0, 12);
const dormir = (ms) => new Promise((r) => setTimeout(r, ms));

let rever = 0;
const conferir = (o_que, ok, detalhe = '') => {
  if (!ok) rever++;
  console.log(`  ${ok ? 'ok   ' : 'REVER'} ${o_que}${detalhe ? `  (${detalhe})` : ''}`);
};
// Pedido sem cópia guardada no caminho: o endereço muda a cada vez
const buscar = (caminho, opcoes) => fetch(`${ENDERECO}${encodeURI(caminho)}?conferir=${Date.now()}`, { redirect: 'follow', ...opcoes });

(async () => {
  const commit = git('rev-parse', '--short', 'HEAD').toString().trim();
  console.log(`\n${ENDERECO} contra o commit ${commit}\n`);

  // O envio: o que está no ar só pode ser o commit daqui se ele já subiu
  let enviado = false;
  try { enviado = git('rev-parse', 'HEAD').toString() === git('rev-parse', 'origin/main').toString(); } catch { /* sem origin/main */ }
  conferir('o último commit já foi enviado à main', enviado, enviado ? '' : 'origin/main está em outro commit: envie, ou rode git fetch');

  // 1. Os arquivos. A escrita do .vercelignore é a do .gitignore: o próprio git diz o que ele barra
  const deConfiguracao = ['.gitignore', '.vercelignore', 'vercel.json'];
  const barrados = new Set(fs.existsSync(path.join(RAIZ, '.vercelignore')) ? linhas(git('ls-files', '-ci', '--exclude-from=.vercelignore')) : []);
  const sobem = linhas(git('ls-files')).filter((a) => !barrados.has(a) && !deConfiguracao.includes(a));
  const diferentes = [];
  let bytes = 0;
  for (const arquivo of sobem) {
    const daqui = git('show', `HEAD:${arquivo}`);
    bytes += daqui.length;
    let dela;
    try {
      const r = await buscar(arquivo);
      dela = r.ok ? Buffer.from(await r.arrayBuffer()) : `resposta ${r.status}`;
    } catch (e) { dela = `sem resposta: ${e.message}`; }
    if (typeof dela === 'string') diferentes.push(`${arquivo} (${dela})`);
    else if (marca(dela) !== marca(daqui)) diferentes.push(`${arquivo} (${daqui.length} bytes aqui, ${dela.length} lá)`);
  }
  conferir(`os ${sobem.length} arquivos que sobem (${Math.round(bytes / 1024)} KB) são os do commit, byte a byte`, !diferentes.length, diferentes.join('; '));

  // 2. Fora da busca, e só a página sobe
  const cabecalhos = (await buscar('', { method: 'HEAD' })).headers;
  const robos = cabecalhos.get('x-robots-tag') || '';
  conferir('a página está fora da busca', /noindex/.test(robos), `X-Robots-Tag: ${robos || 'não veio'}`);
  const deDentro = ['ENTREGA.md', 'TAREFAS.md', 'scripts/sonda/no-ar.cjs', 'site-novo/LEIA-ME.md'].filter((a) => barrados.has(a));
  const abertos = [];
  for (const arquivo of deDentro) if ((await buscar(arquivo)).status !== 404) abertos.push(arquivo);
  conferir(`documento e ferramenta não abrem por lá (${deDentro.length} tentados)`, deDentro.length > 0 && !abertos.length, abertos.join(', '));

  // 3. A página, no navegador
  const secoesDaqui = [...git('show', 'HEAD:index.html').toString('utf8').matchAll(/<section\b[^>]*?\bid="([^"]+)"/g)].map((m) => m[1]).join(' > ');
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox', '--hide-scrollbars'] });
  try {
    for (const [L, A, celular] of [[1440, 900, false], [390, 844, true]]) {
      const page = await browser.newPage();
      const erros = [];
      page.on('pageerror', (e) => erros.push(String(e)));
      page.on('console', (m) => { if (m.type() === 'error') erros.push(m.text()); });
      page.on('response', (r) => { if (r.status() >= 400) erros.push(`${r.status()} ${r.url()}`); });
      page.on('requestfailed', (r) => erros.push(`não veio: ${r.url()}`));
      await page.setViewport({ width: L, height: A, isMobile: celular, hasTouch: celular });
      await page.setCacheEnabled(false);
      await page.goto(ENDERECO, { waitUntil: 'networkidle2', timeout: 60000 });
      await dormir(2500);
      const passa = () => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      const noAlto = await page.evaluate(() => ({
        classes: document.documentElement.className,
        secoes: [...document.querySelectorAll('section[id]')].map((s) => s.id).join(' > '),
      }));
      const passaNoAlto = await passa();
      await page.screenshot({ path: path.join(SAIDA, `no-ar-${L}-alto.png`) });
      await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
      await dormir(2500);
      const passaNoFim = await passa();
      await page.screenshot({ path: path.join(SAIDA, `no-ar-${L}-fim.png`) });
      const ligado = /\bjs\b/.test(noAlto.classes) && /\bpronto\b/.test(noAlto.classes);
      conferir(`${L} px: nenhum erro no console nem arquivo faltando`, !erros.length, erros.join(' | '));
      conferir(`${L} px: o JavaScript ligou`, ligado, `classes "${noAlto.classes}"`);
      conferir(`${L} px: as seções do index.html, na mesma ordem`, noAlto.secoes === secoesDaqui && secoesDaqui.length > 0, noAlto.secoes === secoesDaqui ? noAlto.secoes : `aqui ${secoesDaqui}; lá ${noAlto.secoes}`);
      conferir(`${L} px: não passa da largura da tela, no alto e no fim`, passaNoAlto <= 0 && passaNoFim <= 0, `${passaNoAlto} e ${passaNoFim} px`);
      await page.close();
    }
  } finally { await browser.close(); }

  console.log(`\n${rever ? `${rever} a REVER` : 'Tudo certo: o que está no ar é o commit ' + commit}. Fotos em .tmp/vercel/\n`);
  process.exit(rever ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });

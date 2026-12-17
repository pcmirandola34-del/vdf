// Põe a landing do Homio Stones dentro do site da Homio (repositório sitenovo).
//
//   node instalar.cjs <pasta do site> --conferir    só mostra o que faria
//   node instalar.cjs <pasta do site>               instala em /stones e /en/stones
//   node instalar.cjs <pasta do site> --rota nome   instala em outro endereço
//   node instalar.cjs <pasta do site> --por-cima    instala mesmo sobre arquivo editado
//
// O que faz: copia os arquivos de arquivos/ e acrescenta três trechos no site (no
// App.tsx, o import da página e a rota; no scripts/rotas.js, a página no mapa do
// site). Rodar de novo atualiza a landing e não repete os trechos.
//
// Se um arquivo da landing foi editado no site, ele para e diz qual: gravar por cima
// apagaria a edição. Sabe disso pelo instalados.json, que guarda a marca de cada
// versão que já saiu daqui; entra no git junto com o pacote.
//
// O que não faz: não apaga nada, não usa o git e não publica. Tudo é calculado
// antes da primeira gravação: se algo não estiver como esperado, ele para, diz o
// que faltou e o site fica como estava.

const fs = require('fs');
const path = require('path');
const { createHash } = require('crypto');

const PACOTE = path.join(__dirname, 'arquivos');
const REGISTRO = path.join(__dirname, 'instalados.json');
const PAGINA = 'HomioStonesPage';
const DA_LANDING = 'components/homio-stones';

function parar(mensagem) {
  console.error(`\nNada foi mudado no site.\n\n${mensagem}\n`);
  process.exit(1);
}

/* ── O que foi pedido ────────────────────────────────────────────── */

const pedido = process.argv.slice(2);
const soConferir = pedido.includes('--conferir');
const porCima = pedido.includes('--por-cima');
const iRota = pedido.indexOf('--rota');
const rota = iRota === -1 ? 'stones' : (pedido[iRota + 1] || '').replace(/^\//, '');
const soltos = pedido.filter((a, i) => !a.startsWith('--') && (iRota === -1 || i !== iRota + 1));

if (soltos.length !== 1) parar('Diga a pasta do site da Homio:\n  node instalar.cjs "C:\\caminho\\do\\sitenovo"');
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(rota)) parar('O endereço tem só letras minúsculas, números e hífen:\n  --rota homio-stones');

const SITE = path.resolve(soltos[0]);
const noSite = (nome) => path.join(SITE, nome);

/* ── É mesmo o site? ─────────────────────────────────────────────── */

const ESPERADOS = ['package.json', 'App.tsx', 'scripts/rotas.js', 'i18n/index.tsx', 'components/Header.tsx', 'components/Footer.tsx', 'pages', 'public'];
const faltam = ESPERADOS.filter((nome) => !fs.existsSync(noSite(nome)));
if (faltam.length) parar(`${SITE}\nnão parece ser a pasta do site da Homio. Faltam: ${faltam.join(', ')}.`);

/* ── Os arquivos do site, com o fim de linha que cada um já usa ──── */

function abrir(nome) {
  const cru = fs.readFileSync(noSite(nome), 'utf8');
  const crlf = cru.includes('\r\n');
  return {
    linhas: cru.replace(/\r\n/g, '\n').split('\n'),
    gravar: (linhas) => fs.writeFileSync(noSite(nome), linhas.join(crlf ? '\r\n' : '\n')),
  };
}

const recuoDe = (linha) => linha.match(/^\s*/)[0];
const acrescentar = (linhas, onde, novas) => [...linhas.slice(0, onde), ...novas, ...linhas.slice(onde)];

/* ── App.tsx: o import e a rota ──────────────────────────────────── */

const IMPORTA = `const ${PAGINA} = lazy(() => import('./pages/${PAGINA}'));`;
const ROTA = `<Route path="${rota}" element={<${PAGINA} />} />`;

function mudarApp(linhas) {
  const texto = linhas.join('\n');
  const importa = texto.includes(`import('./pages/${PAGINA}')`);
  const nossa = texto.match(new RegExp(`<Route\\s+path="([^"]+)"\\s+element={<${PAGINA}\\b`));
  if (importa && nossa) {
    if (nossa[1] !== rota) parar(`A landing já está no site em /${nossa[1]}. Para atualizar lá mesmo:\n  --rota ${nossa[1]}\nPara mudar o endereço, troque no App.tsx e no scripts/rotas.js.`);
    return null;
  }
  const aMao = `No App.tsx, com as outras páginas:\n  ${IMPORTA}\ne com as outras rotas:\n  ${ROTA}`;
  if (importa || nossa) parar(`O App.tsx só tem metade do que a landing precisa. Deixe os dois trechos:\n${aMao}`);
  if (new RegExp(`<Route\\s+path="${rota}"`).test(texto)) {
    parar(`O endereço /${rota} já é de outra página deste site. Escolha outro:\n  --rota homio-stones\nou tire a outra página antes, se esta é a que vai substituí-la.`);
  }

  // Junto das outras páginas de segmento. Sem elas, depois da última da lista
  const ultima = (padrao) => linhas.reduce((achado, linha, i) => (padrao.test(linha) ? i : achado), -1);
  const ehPagina = (nome) => new RegExp(`^const ${nome} = lazy\\(\\(\\) => import\\('\\./pages/[^']+'\\)\\);\\s*$`);
  const doImport = [ultima(ehPagina('ConstrutoraPage')), ultima(ehPagina('\\w+'))].find((i) => i !== -1);
  const antesDe = linhas.findIndex((l) => /^\s*<Route path="agendar-demo" /.test(l));
  if (doImport === undefined || antesDe === -1 || antesDe < doImport) parar(`Não reconheci a lista de páginas do App.tsx. Ponha à mão e rode de novo:\n${aMao}`);

  const comRota = acrescentar(linhas, antesDe, [recuoDe(linhas[antesDe]) + ROTA]);
  return acrescentar(comRota, doImport + 1, [IMPORTA]);
}

/* ── scripts/rotas.js: o mapa do site, o título e a descrição ────── */

const NO_MAPA = `  {
    /* Homio Stones, o produto para quem vende pedra natural. Indexável, no
       sitemap e fora do menu, como as páginas de segmento. */
    caminho: '/${rota}',
    indexavel: true,
    prioridade: '0.8',
    frequencia: 'monthly',
    migalha: { pt: 'Homio Stones', en: 'Homio Stones' },
    pt: {
      titulo: 'Homio Stones | Catálogo online do seu estoque de pedra',
      descricao:
        'O Homio Stones lê o estoque do seu ERP e monta um catálogo online com a foto real de cada bundle, preço por cliente e reserva.',
    },
    en: {
      titulo: 'Homio Stones | An online catalog of your stone inventory',
      descricao:
        'Homio Stones reads the inventory in your ERP and builds an online catalog with the real photo of every bundle, pricing per customer and reservations.',
    },
  },`.split('\n');

function mudarMapa(linhas, jaInstalada) {
  const tem = linhas.some((l) => new RegExp(`^\\s*caminho: '/${rota}',`).test(l));
  if (tem) {
    if (!jaInstalada) parar(`O endereço /${rota} já está no scripts/rotas.js, para outra página. Escolha outro com --rota.`);
    return null;
  }
  // Antes da página de agendar, que vem depois das de segmento
  const caminho = linhas.findIndex((l) => /^\s*caminho: '\/agendar-demo',/.test(l));
  let abre = caminho - 1;
  while (abre > 0 && caminho - abre < 15 && !/^  \{\s*$/.test(linhas[abre])) abre--;
  if (caminho === -1 || !/^  \{\s*$/.test(linhas[abre]) || !/^  \},\s*$/.test(linhas[abre - 1])) {
    parar(`Não reconheci a lista do scripts/rotas.js. Ponha à mão, dentro de ROTAS, e rode de novo:\n${NO_MAPA.join('\n')}`);
  }
  return acrescentar(linhas, abre, NO_MAPA);
}

/* ── Os arquivos da landing ──────────────────────────────────────── */

const listar = (pasta) => (!fs.existsSync(pasta) ? [] : fs.readdirSync(pasta, { withFileTypes: true }).flatMap((d) => {
  const aqui = path.join(pasta, d.name);
  return d.isDirectory() ? listar(aqui) : [aqui];
}));
const relativo = (base, arquivo) => path.relative(base, arquivo).replace(/\\/g, '/');
const EH_TEXTO = /\.(tsx?|js|css)$/;

// O git do Windows troca o fim das linhas: isso não conta como diferença
const conteudo = (arquivo) => {
  const cru = fs.readFileSync(arquivo);
  return EH_TEXTO.test(arquivo) ? Buffer.from(cru.toString('utf8').replace(/\r\n/g, '\n')) : cru;
};

const nomes = listar(PACOTE).map((f) => relativo(PACOTE, f));
if (!nomes.includes(`pages/${PAGINA}.tsx`)) parar(`O pacote está incompleto: falta ${PACOTE}. No repositório da landing, rode:\n  node scripts/site-novo/gerar.cjs`);

const copias = nomes.map((nome) => {
  const novo = conteudo(path.join(PACOTE, nome));
  const atual = fs.existsSync(noSite(nome)) ? conteudo(noSite(nome)) : null;
  return { nome, novo, atual, existe: !!atual, muda: !atual || !atual.equals(novo) };
});
const antigos = listar(noSite(DA_LANDING)).map((f) => relativo(SITE, f)).filter((f) => !nomes.includes(f));

/* ── Calcular tudo e só então gravar ─────────────────────────────── */

const app = abrir('App.tsx');
const mapa = abrir('scripts/rotas.js');
const appNovo = mudarApp(app.linhas);
const mapaNovo = mudarMapa(mapa.linhas, !appNovo);

// Primeira instalação: um arquivo com o mesmo nome e outro conteúdo não é nosso
const deOutro = appNovo ? copias.filter((c) => c.existe && c.muda) : [];
if (deOutro.length) parar(`Estes arquivos já existem no site e não são desta landing:\n  ${deOutro.map((c) => c.nome).join('\n  ')}`);

// Nas outras vezes: o que não é nenhuma das versões que saíram daqui foi editado lá
const marca = (dados) => createHash('sha256').update(dados).digest('hex').slice(0, 16);
const registro = fs.existsSync(REGISTRO) ? JSON.parse(fs.readFileSync(REGISTRO, 'utf8')) : {};
const conhecida = (nome, dados) => (registro[nome] || []).includes(marca(dados));
const editados = appNovo ? [] : copias.filter((c) => c.existe && c.muda && !conhecida(c.nome, c.atual));
if (editados.length && !porCima) {
  parar(`Estes arquivos da landing foram editados no site:\n  ${editados.map((c) => c.nome).join('\n  ')}\nInstalar por cima apagaria as edições. Leve a mudança à mão ou, se elas não\ninteressam, rode de novo com --por-cima.`);
}

const aGravar = copias.filter((c) => c.muda);
if (!soConferir) {
  for (const { nome, novo } of aGravar) {
    fs.mkdirSync(path.dirname(noSite(nome)), { recursive: true });
    fs.writeFileSync(noSite(nome), novo);
  }
  if (mapaNovo) mapa.gravar(mapaNovo);
  if (appNovo) app.gravar(appNovo);
  for (const { nome, novo } of copias) if (!conhecida(nome, novo)) registro[nome] = [...(registro[nome] || []), marca(novo)];
  fs.writeFileSync(REGISTRO, JSON.stringify(registro, null, 2) + '\n');
}

/* ── O que aconteceu ─────────────────────────────────────────────── */

const novos = aGravar.filter((c) => !c.existe).length;
console.log(`
Homio Stones em ${SITE}${soConferir ? '\n(só conferindo: nada foi gravado)' : ''}

  arquivos da landing   ${novos} novos, ${aGravar.length - novos} atualizados, ${copias.length - aGravar.length} já iguais
  App.tsx               ${appNovo ? `a página e a rota /${rota}` : 'já tinha a página'}
  scripts/rotas.js      ${mapaNovo ? `/${rota} no mapa do site, em português e inglês` : 'já tinha a página'}`);
if (antigos.length) console.log(`\nNão são mais usados pela landing e podem ser apagados:\n  ${antigos.join('\n  ')}`);
if (!soConferir) {
  console.log(`
Para conferir, na pasta do site:
  npm run build            tipos, páginas prontas e a lista de rotas
  npm run acessibilidade
  npm run dev              e abrir /${rota} e /en/${rota}

Antes de publicar, ver "Antes de ir ao ar" no LEIA-ME.md deste pacote.`);
}

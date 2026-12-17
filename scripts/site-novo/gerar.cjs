// Gera o pacote da landing para o site oficial da Homio (site-novo/arquivos/).
//
//   node scripts/site-novo/gerar.cjs              refaz o pacote
//   node scripts/site-novo/gerar.cjs --conferir   só diz se o pacote está em dia
//                                                 (sai com 1 se não estiver)
//
// Na primeira vez neste computador:  npm install --prefix scripts/site-novo
//
// A landing é escrita uma vez só, aqui (index.html, tema/, css/, interface/). O
// site da Homio é em React; este programa converte:
//   index.html        → components/homio-stones/*.tsx   (html.cjs)
//   os textos         → i18n/homioStones.ts, PT e EN    (textos.cjs)
//   tema + css + ...  → components/homio-stones/estilo.css (css.cjs)
//   interface/*.js    → components/homio-stones/interface/ (js.cjs)
//   moldes/           → a página e o que liga os módulos, escritos à mão
// Mudou a landing: rodar de novo. Mudou um texto: mudar também em textos.cjs.
//
// Não editar site-novo/arquivos/ à mão: a próxima rodada desfaz. O instalador e
// o LEIA-ME de site-novo/ são escritos à mão e este programa não mexe neles.
// Por que assim: decisoes/site-da-homio.md

const fs = require('fs');
const path = require('path');
const html = require('./html.cjs');
const css = require('./css.cjs');
const js = require('./js.cjs');
const TEXTOS = require('./textos.cjs');

const RAIZ = path.resolve(__dirname, '..', '..');
const SAIDA = path.join(RAIZ, 'site-novo', 'arquivos');
const ler = (nome) => fs.readFileSync(path.join(RAIZ, nome), 'utf8').replace(/\r\n/g, '\n');

const COMPONENTES = [
  ['Topo', '#topo', 'O topo: título, subtítulo, os dois botões e, no computador, o bundle em 3D.\n *\n * A pilha de chapas é enfeite, feita com CSS; a etiqueta dela é um exemplo.'],
  ['Plataforma', '#plataforma', 'A plataforma em quatro frentes, com um desenho ao lado de cada uma.\n *\n * O da primeira mostra o catálogo único, que a Homio faz para toda empresa: os depósitos\n * entram no catálogo, que alimenta o site. Os desenhos são enfeite (aria-hidden): não\n * trazem dado real.'],
  ['Diferenciais', '#diferenciais', 'Os diferenciais, numa faixa escura: o que é feito para rochas, as integrações e a operação.\n *\n * Os desenhos são enfeite (aria-hidden). O "+40" conta do zero ao aparecer.'],
  ['Depoimento', '#depoimento', 'O problema, na fala de um parceiro da Homio, e a solução, em três respostas.\n *\n * A fala é dele, palavra por palavra: não mudar o texto em português.'],
  ['Fecho', '#estrutura', 'O que a empresa ganha com essa estrutura, em pílulas.'],
  ['Resultados', '#resultados', 'Quinze ferramentas num carrossel que passa de lado sozinho (interface/vitrine.js).\n *\n * Com o mouse em cima ele para, e as duas setas passam uma ficha por vez. Sem JavaScript, ou\n * com "reduzir movimento", é uma fileira que rola de lado.'],
  ['Duvidas', '#duvidas', 'As dúvidas, em <details> do navegador: abrem e fecham também sem JavaScript.'],
  ['Agendar', '#agendar', 'O cartão final: o convite, o botão para a agenda do site e o WhatsApp.'],
  ['VoltarAoTopo', '.topo', 'O botão de voltar ao topo. O anel em volta mostra quanto da página já foi lido.'],
];

const PARTES = ['nucleo', 'fisica', 'rolagem', 'cena', 'bundle', 'adaptacao', 'vitrine', 'descanso', 'duvidas', 'revelar'];

/* ── Componentes ─────────────────────────────────────────────────── */

function componente([nome, seletor, doc], achar) {
  const { secao, textos } = TEXTOS[nome];
  const { corpo, usa, problemas } = html.converter(achar(seletor), { nome, textos });
  const doI18n = [usa.link && 'useCaminho', usa.t && 'useTextos'].filter(Boolean).join(', ');
  const arquivo = [
    '// Gerado do index.html do repositório vdf (scripts/site-novo/gerar.cjs).',
    '',
    "import React from 'react';",
    usa.link && "import { Link } from 'react-router-dom';",
    `import { ${doI18n} } from '../../i18n';`,
    "import { HOMIO_STONES } from '../../i18n/homioStones';",
    '',
    doc.includes('\n') ? `/**\n * ${doc}\n */` : `/** ${doc} */`,
    `const ${nome}: React.FC = () => {`,
    `  const t = useTextos(HOMIO_STONES).${secao};`,
    usa.link && '  const comIdioma = useCaminho();',
    '',
    '  return (',
    corpo,
    '  );',
    '};',
    '',
    `export default ${nome};`,
    '',
  ].filter((linha) => linha !== false).join('\n');
  return { arquivo, problemas };
}

/* ── Textos ──────────────────────────────────────────────────────── */

function arvore(coluna) {
  const tudo = {};
  for (const { secao, textos } of Object.values(TEXTOS)) {
    tudo[secao] = {};
    for (const linha of textos) {
      const passos = linha[0].split('.');
      let no = tudo[secao];
      passos.forEach((p, i) => {
        if (i === passos.length - 1) {
          if (no[p] !== undefined) throw new Error(`textos.cjs: ${secao}.${linha[0]} está repetido.`);
          no[p] = linha[coluna];
        } else {
          no = no[p] = no[p] || (/^\d+$/.test(passos[i + 1]) ? [] : {});
        }
      });
    }
  }
  return tudo;
}

function literal(valor, recuo = '') {
  if (typeof valor === 'string') {
    return `'${valor.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/ /g, '\\u00a0')}'`;
  }
  const dentro = recuo + '  ';
  if (Array.isArray(valor)) {
    if ([...valor.keys()].some((i) => valor[i] === undefined)) throw new Error('textos.cjs: lista com número pulado.');
    return `[\n${valor.map((v) => `${dentro}${literal(v, dentro)},\n`).join('')}${recuo}]`;
  }
  return `{\n${Object.entries(valor).map(([k, v]) => `${dentro}${k}: ${literal(v, dentro)},\n`).join('')}${recuo}}`;
}

function textos() {
  for (const [nome, { textos: linhas }] of Object.entries(TEXTOS)) {
    for (const [chave, pt, en] of linhas) {
      if (!pt || !en) throw new Error(`textos.cjs: ${nome}.${chave} sem um dos idiomas.`);
      if (/[—–]/.test(pt + en)) throw new Error(`textos.cjs: ${nome}.${chave} tem travessão.`);
    }
  }
  return `import { Dicionario } from './index';

/**
 * Homio Stones, a landing do produto para quem vende pedra natural.
 *
 * Gerado de scripts/site-novo/textos.cjs do repositório vdf. O português é o da
 * página avulsa; o inglês é proposta. Os dois ainda esperam a aprovação final.
 *
 * Regra de copy da casa: sem travessão. Vírgula ou ponto no lugar.
 */
const pt = ${literal(arvore(1))};

const en: typeof pt = ${literal(arvore(2))};

export const HOMIO_STONES: Dicionario<typeof pt> = { pt, en };
`;
}

/* ── Tudo junto ──────────────────────────────────────────────────── */

function montar() {
  const pacote = new Map();
  const pasta = 'components/homio-stones';
  const achar = html.abrir(ler('index.html'));
  const problemas = [];
  for (const c of COMPONENTES) {
    const feito = componente(c, achar);
    problemas.push(...feito.problemas);
    pacote.set(`${pasta}/${c[0]}.tsx`, feito.arquivo);
  }
  if (problemas.length) throw new Error(`Textos a acertar em scripts/site-novo/textos.cjs:\n  ${problemas.join('\n  ')}`);

  pacote.set('i18n/homioStones.ts', textos());
  pacote.set(`${pasta}/estilo.css`, css.converter(
    ['tema/tema.css', 'css/style.css', 'interface/interface.css'].map(ler), { foto: html.FOTO_LA }));
  for (const nome of PARTES) pacote.set(`${pasta}/interface/${nome}.js`, js.converter(nome, ler(`interface/${nome}.js`)));
  pacote.set(`${pasta}/interface/index.js`, ler('scripts/site-novo/moldes/index.js'));
  pacote.set('pages/HomioStonesPage.tsx', ler('scripts/site-novo/moldes/HomioStonesPage.tsx'));
  pacote.set(`public${html.FOTO_LA}`, fs.readFileSync(path.join(RAIZ, html.FOTO_DAQUI)));

  // Arquivo novo em interface/ que ninguém pôs na lista (o chegada.js é só daqui)
  const daqui = fs.readdirSync(path.join(RAIZ, 'interface')).filter((f) => f.endsWith('.js')).map((f) => f.slice(0, -3));
  const faltam = daqui.filter((f) => f !== 'chegada' && !PARTES.includes(f));
  if (faltam.length) throw new Error(`Arquivo de interface/ fora do pacote: ${faltam.join(', ')}. Pôr em PARTES (gerar.cjs) e em moldes/index.js.`);
  return pacote;
}

const listar = (pasta) => (!fs.existsSync(pasta) ? [] : fs.readdirSync(pasta, { withFileTypes: true, recursive: true })
  .filter((d) => d.isFile())
  .map((d) => path.relative(SAIDA, path.join(d.parentPath || d.path, d.name)).replace(/\\/g, '/')));

// O git do Windows pode ter trocado o fim das linhas: não conta como diferença
const igual = (arquivo, conteudo) => {
  const la = fs.readFileSync(arquivo);
  return typeof conteudo === 'string' ? la.toString('utf8').replace(/\r\n/g, '\n') === conteudo : la.equals(conteudo);
};

try {
  const pacote = montar();
  const sobram = listar(SAIDA).filter((f) => !pacote.has(f));
  const mudam = [...pacote].filter(([f, c]) => {
    const arquivo = path.join(SAIDA, f);
    return !fs.existsSync(arquivo) || !igual(arquivo, c);
  });

  if (process.argv.includes('--conferir')) {
    if (mudam.length || sobram.length) {
      mudam.forEach(([f]) => console.log(`atrasado: ${f}`));
      sobram.forEach((f) => console.log(`sobrando: ${f}`));
      console.log('O pacote não está em dia. Rodar: node scripts/site-novo/gerar.cjs');
      process.exitCode = 1;
    } else {
      console.log(`Pacote em dia (${pacote.size} arquivos).`);
    }
  } else {
    for (const [f, c] of mudam) {
      const arquivo = path.join(SAIDA, f);
      fs.mkdirSync(path.dirname(arquivo), { recursive: true });
      fs.writeFileSync(arquivo, c);
      console.log(`gravado: ${f}`);
    }
    for (const f of sobram) {
      fs.unlinkSync(path.join(SAIDA, f));
      console.log(`apagado: ${f}`);
    }
    console.log(`Pacote em site-novo/arquivos/: ${pacote.size} arquivos, ${mudam.length} mudaram.`);
  }
} catch (erro) {
  console.error(erro.message);
  process.exitCode = 1;
}

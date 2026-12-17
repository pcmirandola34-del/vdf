// Das três folhas de estilo da landing para uma só, no site da Homio. Usado pelo
// gerar.cjs.
//
// Lá, a landing divide a página com o CSS do site. Por isso, aqui:
//   - toda regra ganha ".homio-stones" na frente: nada nosso vale fora da landing;
//   - :root, html e body viram a própria .homio-stones;
//   - a entrada do topo não espera a classe "pronto" (a letra já está carregada);
//   - rem vira px: no site o rem vale 14 px, e aqui, 16;
//   - os quadros-chave ganham "hs-" no nome, para não trocar com os do site;
//   - o texto sai compacto (sem comentários, uma regra por linha), porque vai
//     inteiro dentro do HTML. Os comentários estão nas folhas daqui.

const postcss = require('postcss');
const seletores = require('postcss-selector-parser');

const CAIXA = '.homio-stones';
const PREFIXO = 'hs-';

const ABERTURA = `/* HOMIO STONES: os estilos da landing.
   Gerado de tema/, css/ e interface/ do repositório vdf por scripts/site-novo/gerar.cjs.
   As explicações de cada parte estão lá. Tudo vale só dentro de .homio-stones. */`;

// O que só existe por causa do site da Homio
const DO_SITE = `
/* ─── Dentro do site da Homio ─── */
/* A caixa da landing: letra de 16 px (a do site é 14) e camadas próprias. O
   voltar ao topo (z-index 40) fica sempre abaixo do menu do site */
.homio-stones { position: relative; z-index: 0; isolation: isolate; font-size: 16px; }
/* Desfaz o que o site pede para todo p, h1, h2 e h3 (o peso 500 dos parágrafos é o
   mesmo aqui e lá). O :where não pesa: qualquer regra da landing continua ganhando destas */
:where(.homio-stones) p { line-height: inherit; }
:where(.homio-stones) :is(h1, h2, h3) { font-weight: 700; line-height: inherit; letter-spacing: inherit; }
`;

const NO_FIM = `
/* ─── Por cima das regras do site ─── */
/* O brilho do fundo acompanha a tela só dentro da landing. O trilho tem a altura
   dela: preso na tela (fixed), o brilho acenderia por cima do rodapé do site */
.homio-stones .fundo-trilho { position: absolute; inset: 0; pointer-events: none; }
.homio-stones .fundo-brilho { position: sticky; inset: 0 auto auto; height: 100vh; }
/* O site desenha o contorno do foco com !important */
.homio-stones [tabindex="-1"]:focus { outline: none !important; }
.homio-stones .fichas-janela:focus-visible { outline-offset: -2px !important; }
/* Só no instante em que o JavaScript assume a página pronta (HomioStonesPage.tsx) */
.homio-stones.ligando *,
.homio-stones.ligando *::before,
.homio-stones.ligando *::after { transition: none !important; }
`;

// Não vão para o site: a seleção de texto e o rodapé de lá são os dele
const FORA = /::selection|\.rodape|\.js:not\(\.pronto\)/;

function escopo(seletor) {
  return seletores((raiz) => {
    raiz.each((sel) => {
      const primeiro = sel.first;
      const texto = String(primeiro).trim();
      const resto = () => sel.nodes.slice(1);
      const proximo = sel.nodes[1];

      if (texto === ':root' || texto === 'body') {
        primeiro.replaceWith(seletores.className({ value: 'homio-stones' }));
        return;
      }
      if (texto === 'html') { // html:not(.js) X
        primeiro.replaceWith(seletores.className({ value: 'homio-stones' }));
        return;
      }
      if (texto === '.js' || texto === '.pronto') {
        if (!proximo || proximo.type !== 'combinator') throw new Error(`Seletor que não sei converter: ${sel}`);
        // A entrada do topo e a luz do fundo são só CSS: valem desde o primeiro quadro
        const sempre = texto === '.pronto' || /^\s*\.fundo-brilho/.test(resto().slice(1).join(''));
        const caixa = seletores.className({ value: 'homio-stones' });
        primeiro.replaceWith(caixa);
        if (!sempre) sel.insertAfter(caixa, seletores.className({ value: 'js' }));
        return;
      }
      sel.prepend(seletores.combinator({ value: ' ' }));
      sel.prepend(seletores.className({ value: 'homio-stones' }));
      sel.nodes[2].spaces.before = '';
    });
  }).processSync(seletor, { lossless: true }).replace(/\s*\n\s*/g, ' ').trim();
}

function umaLinha(texto) {
  return texto.replace(/\s*\n\s*/g, ' ').trim();
}

function escrever(nos, recuo = '') {
  let saida = '';
  for (const no of nos) {
    if (no.type === 'comment') {
      // Só o título de cada parte: "─── Botões ───"
      const titulo = no.text.match(/^\s*([─═]{3})\s+(.+?)\s+[─═]{3}/);
      if (titulo && !recuo) saida += `\n/* ─── ${titulo[2].replace(' em tema/tema.css,', ' no começo,')} ─── */\n`;
    } else if (no.type === 'decl') {
      saida += `${recuo}${no.prop}: ${umaLinha(no.value)}${no.important ? ' !important' : ''};\n`;
    } else if (no.type === 'rule') {
      const decls = no.nodes.filter((n) => n.type === 'decl')
        .map((d) => `${d.prop}: ${umaLinha(d.value)}${d.important ? ' !important' : ''};`).join(' ');
      if (no.nodes.some((n) => n.type === 'rule')) throw new Error(`Regra dentro de regra: ${no.selector}`);
      saida += `${recuo}${no.selectors.map(umaLinha).join(`,\n${recuo}`)} { ${decls} }\n`;
    } else if (no.type === 'atrule') {
      const abre = `${recuo}@${no.name} ${umaLinha(no.params)}`;
      if (!no.nodes) saida += `${abre};\n`;
      else if (no.nodes.every((n) => n.type === 'decl')) saida += `${abre} { ${no.nodes.map((d) => `${d.prop}: ${d.value};`).join(' ')} }\n`;
      else saida += `${abre} {\n${escrever(no.nodes, recuo + '  ')}${recuo}}\n`;
    }
  }
  return saida;
}

/** folhas: os textos de tema.css, style.css e interface.css, nesta ordem. */
function converter(folhas, { foto }) {
  const raiz = postcss.root();
  folhas.forEach((folha) => raiz.append(postcss.parse(folha).nodes));

  const nomes = new Set();
  raiz.walkAtRules('keyframes', (r) => { nomes.add(r.params); r.params = PREFIXO + r.params; });
  const animacao = new RegExp(`(^|[\\s,])(${[...nomes].join('|')})(?=$|[\\s,])`, 'g');

  raiz.walkRules((regra) => {
    if (regra.parent.type === 'atrule' && regra.parent.name === 'keyframes') return;
    const ficam = regra.selectors.filter((s) => !FORA.test(s));
    if (!ficam.length || (regra.selector === 'html:not(.js)')) { regra.remove(); return; }
    regra.selectors = ficam.flatMap((s) => {
      const novo = escopo(s);
      // "*" também alcançava o html: a caixa entra junto
      return s === '*' ? [CAIXA, novo] : [novo];
    });
  });

  raiz.walkDecls((d) => {
    d.value = d.value
      .replace(/(-?\d*\.?\d+)rem\b/g, (_, n) => `${Number((n * 16).toFixed(3))}px`)
      .replace(/url\((['"]?)\.\.\/assets\/pedra\/pedra-900\.webp\1\)/g, `url('${foto}')`);
    if (/^animation(-name)?$/.test(d.prop)) d.value = d.value.replace(animacao, `$1${PREFIXO}$2`);
    if (/url\((?!')/.test(d.value) || d.value.includes('../')) throw new Error(`Endereço que não vai no pacote: ${d}`);
  });

  // Blocos que ficaram vazios (os :hover do rodapé)
  raiz.walkAtRules((r) => { if (r.nodes && !r.nodes.some((n) => n.type !== 'comment')) r.remove(); });

  const texto = ABERTURA + '\n' + DO_SITE + escrever(raiz.nodes) + NO_FIM;

  // Última conferência: nenhuma regra escapa da caixa
  postcss.parse(texto).walkRules((regra) => {
    if (regra.parent.type === 'atrule' && regra.parent.name === 'keyframes') return;
    regra.selectors.forEach((s) => {
      if (!/^(\.homio-stones(?![\w-])|:where\(\.homio-stones\) )/.test(s)) throw new Error(`Regra fora da landing: ${s}`);
    });
  });
  return texto;
}

module.exports = { converter };

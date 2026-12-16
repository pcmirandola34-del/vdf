// Dos arquivos de interface/ para módulos do site da Homio. Usado pelo gerar.cjs.
//
// O código não muda: só a primeira e a última linha de cada arquivo (ver o começo
// do interface/nucleo.js) e, no núcleo, a raiz, que aqui é o <html> e lá é a caixa
// da landing. Quem liga e desliga todos é o moldes/index.js.

const ABRE = "(() => {\n  'use strict';\n\n  const H = window.Homio;\n";
const ABRE_NUCLEO = "(() => {\n  'use strict';\n\n  const H = (window.Homio = { raiz: document.documentElement });\n";
const FECHA = '})();\n';

function converter(nome, fonte) {
  const texto = fonte.replace(/\r\n/g, '\n').trimEnd() + '\n';
  const nucleo = nome === 'nucleo';
  const abre = nucleo ? ABRE_NUCLEO : ABRE;
  const partes = texto.split(abre);
  if (partes.length !== 2 || !texto.endsWith(FECHA)) {
    throw new Error(`interface/${nome}.js não começa e termina como os outros (ver interface/nucleo.js).`);
  }
  const [comentario, corpo] = partes;
  const miolo = corpo.slice(0, -FECHA.length);
  const saida = nucleo
    ? `${comentario}export default function nucleo(raiz) {\n  const H = { raiz };\n${miolo}\n  return H;\n}\n`
    : `${comentario}export default function ${nome}(H) {\n${miolo.replace(/^\n/, '')}}\n`;
  // Só o código conta: os comentários podem falar da página avulsa
  if (/window\.[Hh]omio/.test(miolo.replace(/^\s*\/\/.*$/gm, ''))) throw new Error(`interface/${nome}.js ainda usa uma variável global.`);
  return `// Gerado de interface/${nome}.js do repositório vdf (scripts/site-novo/gerar.cjs).\n//\n${saida}`;
}

module.exports = { converter };

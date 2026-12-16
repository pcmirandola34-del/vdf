// Despeja o texto visível do index.html, uma linha por bloco, para ler a página
// como texto corrido, contar palavras e achar frases que se repetem.
//
// Uso (da raiz do repositório):
//   node scripts/texto/texto-da-pagina.cjs            escreve em .tmp/texto-da-pagina.txt e mostra o resumo
//   node scripts/texto/texto-da-pagina.cjs --stdout   imprime o texto na tela, sem gravar
//
// Marcas na saída: [TARJA] é o rótulo pequeno em cima de um título, [H1] a [H3]
// são os títulos, "=== SEÇÃO #id ===" separa as seções. Os desenhos (SVG) e os
// comentários do HTML ficam de fora; o texto dos desenhos aria-hidden (nomes de
// colunas, horários de exemplo) entra, porque está na tela.
// O resumo conta palavras por seção, os rótulos (tarjas) e quantas vezes
// "comercial" aparece: serve de linha de base para o plano de
// decisoes/plano-redesign-topicos.md (16/12/2026: 1445 palavras contando as marcas, 8 tarjas, 27x "comercial").
const fs = require('fs');
const path = require('path');

const RAIZ = path.resolve(__dirname, '..', '..');
let h = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8').replace(/\r\n/g, '\n');
h = h.replace(/<!--[\s\S]*?-->/g, '').replace(/<svg[\s\S]*?<\/svg>/g, '')
  .replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '');
h = h.replace(/<p class="tarja"[^>]*>/g, '\n[TARJA] ')
  .replace(/<h([1-3])[^>]*>/g, (m, n) => `\n[H${n}] `)
  .replace(/<section[^>]*id="([^"]+)"[^>]*>/g, '\n\n=== SEÇÃO #$1 ===\n')
  .replace(/<\/?(p|li|div|ul|ol|summary|button|a|span|strong|em|b|i|section|header|nav|footer|main|details|figure|figcaption)\b[^>]*>/g,
    (m) => (/^<\/?(li|p|summary|div|button|a)\b/.test(m) ? '\n' : ' '))
  .replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
const linhas = h.split('\n').map((l) => l.replace(/\s+/g, ' ').trim()).filter(Boolean);
const texto = linhas.join('\n') + '\n';

if (process.argv.includes('--stdout')) {
  process.stdout.write(texto);
} else {
  const pasta = path.join(RAIZ, '.tmp');
  fs.mkdirSync(pasta, { recursive: true });
  fs.writeFileSync(path.join(pasta, 'texto-da-pagina.txt'), texto);
  const palavras = (s) => (s.match(/\S+/g) || []).length;
  console.log(`Gravado em .tmp/texto-da-pagina.txt: ${linhas.length} linhas, ${palavras(texto)} palavras`);
  const secoes = texto.split(/^=== SEÇÃO #/m);
  secoes.slice(1).forEach((s) => console.log(`  #${s.split(' ')[0].padEnd(11)} ${String(palavras(s)).padStart(4)} palavras`));
  console.log(`Rótulos (tarjas): ${linhas.filter((l) => l.startsWith('[TARJA]')).map((l) => l.slice(8)).join(' | ')}`);
  console.log(`"comercial" e "comerciais": ${(texto.match(/comerciai?s?l?/gi) || []).length} vezes`);
}

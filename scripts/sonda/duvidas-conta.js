// Conta para o scripts/sonda/medir.cjs: as dúvidas abrindo e fechando com mola
// (interface/duvidas.js). Mede a altura da terceira caixa quadro a quadro.
//
// Uso: node scripts/sonda/medir.cjs 1440,390c claro scripts/sonda/duvidas-conta.js 1500
//
// O certo: abre e fecha sem salto (maior passo bem menor que a resposta), o
// clique no meio do caminho inverte de onde está, no fim nenhum estilo sobra na
// caixa, e abrir sem clique (como a busca da página faz) também funciona.
const esperar = (ms) => new Promise((ok) => setTimeout(ok, ms));
const caixa = document.querySelectorAll('.pergunta')[2];
const pergunta = caixa.querySelector('summary');
caixa.scrollIntoView({ block: 'center' });
await esperar(1800);

async function seguir(ms) {
  const alturas = [];
  const t0 = performance.now();
  while (performance.now() - t0 < ms) {
    alturas.push(caixa.getBoundingClientRect().height);
    await new Promise(requestAnimationFrame);
  }
  return alturas;
}
const maiorPasso = (a) => Math.round(Math.max(...a.slice(1).map((v, i) => Math.abs(v - a[i]))) * 10) / 10;
const limpo = () => !caixa.getAttribute('style') && !caixa.querySelector('.pergunta__resposta').getAttribute('style') && !caixa.classList.contains('fechando');

const saida = {};
const fechada = caixa.getBoundingClientRect().height;
pergunta.click();
const abrindo = await seguir(1200);
const aberta = caixa.getBoundingClientRect().height;
saida.abrir = { de: Math.round(fechada), para: Math.round(aberta), quadros: new Set(abrindo.map((v) => v.toFixed(1))).size, maiorPasso: maiorPasso(abrindo), aberta: caixa.open, limpo: limpo() };
pergunta.click();
const fechando = await seguir(1200);
saida.fechar = { para: Math.round(caixa.getBoundingClientRect().height), maiorPasso: maiorPasso(fechando), aberta: caixa.open, limpo: limpo() };
pergunta.click();
const ida = await seguir(150);
pergunta.click();
const volta = await seguir(1200);
saida.inverter = { chegouA: Math.round(Math.max(...ida)), saltoNaVirada: Math.round(Math.abs(volta[0] - ida[ida.length - 1]) * 10) / 10, terminou: Math.round(caixa.getBoundingClientRect().height), aberta: caixa.open, limpo: limpo() };
caixa.open = true;
await esperar(400);
saida.semClique = { altura: Math.round(caixa.getBoundingClientRect().height), limpo: limpo() };
pergunta.click();
await esperar(1200);
saida.depoisFechou = !caixa.open;
return JSON.stringify(saida);

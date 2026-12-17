// Gerado de interface/descanso.js do repositório vdf (scripts/site-novo/gerar.cjs).
//
// Homio Stones — sistema de interface: descanso
//
// As animações sem fim (a pilha de chapas flutuando, os pontos verdes, o botão
// que reserva sozinho, os fios do catálogo único, os desenhos dos diferenciais e o
// brilho do cartão de agendar) só andam enquanto o bloco delas está na tela. Fora
// dela o bloco ganha a classe "em-descanso" (estilo.css), que pausa
// tudo dentro dele; na volta, cada uma continua de onde estava. Antes disto, 9 das
// 11 animações rodavam sem ninguém ver e a página trabalhava 60 vezes por segundo
// até parada nas dúvidas.
//
// Animação sem fim nova: pôr o bloco dela em BLOCOS. Para conferir se alguma
// ficou de fora: node scripts/sonda/peso.cjs (coluna "anim").

export default function descanso(H) {
  const BLOCOS = '.hero, .frente, .dif, .agende__cartao';
  if (!('IntersectionObserver' in window)) return; // sem ele, tudo anda sempre

  // A folga de 100 px acorda o bloco pouco antes de ele aparecer
  const blocos = H.acharTodos(BLOCOS);
  const observador = H.observar(new IntersectionObserver((entradas) => {
    entradas.forEach((e) => e.target.classList.toggle('em-descanso', !e.isIntersecting));
  }, { rootMargin: '100px 0px' }));
  blocos.forEach((b) => observador.observe(b));

  H.aoSair(() => blocos.forEach((b) => b.classList.remove('em-descanso')));
}

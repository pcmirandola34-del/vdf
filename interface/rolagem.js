// Homio Stones — sistema de interface: rolagem
//
//   - Recarregar a página sempre começa do topo (o <head> desliga a volta
//     automática do navegador; aqui garante).
//   - Voltar pelo navegador ("Voltar" ou "Avançar") continua de onde a leitura
//     estava. Como a volta automática está desligada, quem guarda o lugar é
//     este arquivo: ao sair, a rolagem vai para a memória da aba, com a chave
//     da entrada do histórico.
//   - Links para #seções rolam com curva própria, mais macia que a do navegador.
//     Mexer na roda, na tela ou nas setas interrompe e devolve o controle.
//   - Quem chega por um link com #seção é levado até ela, com animação.
//
// Usado pelos outros arquivos: H.irPara(elemento).
// Avisos: "rolagem:inicio" { alvo }, "rolagem:fim" { alvo }, "rolagem:livre"
// (o visitante assumiu a rolagem no meio do caminho).

(() => {
  'use strict';

  const H = window.Homio;
  const raiz = document.documentElement;
  const header = document.querySelector('.header');

  // Sai devagar, acelera no meio e chega devagar
  const curva = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  /* ── Chegada: do topo, ou de onde a leitura estava ───────────────── */

  const navegacao = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0]) || {};
  const GUARDADO = 'homio-stones:rolagem:';

  // Cada entrada do histórico ganha uma chave, para o lugar de uma não valer para outra
  let entrada = null;
  try {
    entrada = history.state && history.state.homioEntrada;
    if (!entrada) {
      entrada = Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
      history.replaceState(Object.assign({}, history.state, { homioEntrada: entrada }), '');
    }
  } catch (e) {
    entrada = null;
  }
  window.addEventListener('pagehide', () => {
    if (!entrada) return;
    try { sessionStorage.setItem(GUARDADO + entrada, String(Math.round(window.scrollY))); } catch (e) { /* sem memória da aba: a volta começa do topo */ }
  });

  // Só "Voltar" e "Avançar" retomam; chegar de novo e recarregar começam do topo
  let retomar = 0;
  if (entrada && navegacao.type === 'back_forward') {
    try { retomar = parseFloat(sessionStorage.getItem(GUARDADO + entrada)) || 0; } catch (e) { retomar = 0; }
  }
  if (retomar > 0) {
    // As alturas ainda mudam um pouco até as fontes chegarem: repõe o lugar a
    // cada etapa, a não ser que o visitante já tenha mexido na página
    let mexeu = false;
    const largar = () => { mexeu = true; };
    ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((tipo) =>
      window.addEventListener(tipo, largar, { passive: true, once: true }));
    const repor = () => {
      if (!mexeu && Math.abs(window.scrollY - retomar) > 1) window.scrollTo(0, retomar);
    };
    repor();
    window.addEventListener('load', repor, { once: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(repor, () => {});
  } else if (window.scrollY !== 0) {
    window.scrollTo(0, 0);
  }

  let quadro = 0;

  // Posição de rolagem que deixa o elemento logo abaixo do cabeçalho
  function posicaoDe(el) {
    const y = el.getBoundingClientRect().top + window.scrollY - (header ? header.offsetHeight : 0);
    return H.limitar(y, 0, raiz.scrollHeight - window.innerHeight);
  }

  function cancelar() {
    if (!quadro) return;
    cancelAnimationFrame(quadro);
    quadro = 0;
    H.estado.rolagemAutomatica = false;
  }

  // O visitante assumiu a rolagem: a animação para onde estiver
  function interromper() {
    if (!quadro) return;
    cancelar();
    H.avisar('rolagem:livre');
  }

  // destino: função que devolve o y (recalculada a cada quadro, caso algo mude de altura no caminho)
  function rolarAte(destino, aoTerminar) {
    cancelar();
    const inicio = window.scrollY;
    const distancia = Math.abs(destino() - inicio);
    if (distancia < 2 || H.midia.reduzir.matches) {
      window.scrollTo(0, destino());
      if (aoTerminar) aoTerminar();
      return;
    }
    // Perto: rápido. Longe: um pouco mais de tempo, sem passar de 1,3 s.
    const duracao = H.limitar(380 + distancia * 0.3, 520, 1300);
    const t0 = performance.now();
    H.estado.rolagemAutomatica = true;
    const passo = (agora) => {
      const t = H.limitar((agora - t0) / duracao, 0, 1);
      window.scrollTo(0, inicio + (destino() - inicio) * curva(t));
      if (t < 1) {
        quadro = requestAnimationFrame(passo);
      } else {
        quadro = 0;
        H.estado.rolagemAutomatica = false;
        if (aoTerminar) aoTerminar();
      }
    };
    quadro = requestAnimationFrame(passo);
  }

  window.addEventListener('wheel', interromper, { passive: true });
  window.addEventListener('touchstart', interromper, { passive: true });
  window.addEventListener('keydown', (e) => {
    if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(e.key)) interromper();
  });

  H.irPara = function irPara(el) {
    H.avisar('rolagem:inicio', { alvo: el });
    rolarAte(() => posicaoDe(el), () => {
      // Quem navega pelo teclado continua a partir do destino
      if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
      el.focus({ preventScroll: true });
      H.avisar('rolagem:fim', { alvo: el });
    });
  };

  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const alvo = H.porId(link.getAttribute('href'));
    if (!alvo) return;
    e.preventDefault();
    H.irPara(alvo);
  });

  // Chegou por um link com #seção (não um recarregar, nem uma volta que retoma
  // a leitura): rola até lá depois da entrada
  const ancora = H.porId(window.homioAncora);
  if (ancora && navegacao.type !== 'reload' && !retomar) {
    setTimeout(() => H.irPara(ancora), H.midia.reduzir.matches ? 0 : 900);
  }
})();

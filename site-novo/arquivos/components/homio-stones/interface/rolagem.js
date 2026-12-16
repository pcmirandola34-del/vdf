// Gerado de interface/rolagem.js do repositório vdf (scripts/site-novo/gerar.cjs).
//
// Homio Stones — sistema de interface: rolagem
//
// Links para #seções rolam com curva própria, mais macia que a do navegador.
// Mexer na roda, na tela ou nas setas interrompe e devolve o controle. (Recarregar
// e voltar pelo navegador são com o chegada.js.)
//
// Usado pelos outros arquivos: H.irPara(elemento).
// Avisos: "rolagem:inicio" { alvo }, "rolagem:fim" { alvo }, "rolagem:livre"
// (o visitante assumiu a rolagem no meio do caminho).

export default function rolagem(H) {
  const pagina = document.documentElement;

  // Sai devagar, acelera no meio e chega devagar
  const curva = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  let quadro = 0;

  // Posição de rolagem que deixa o elemento logo abaixo do cabeçalho
  function posicaoDe(el) {
    const y = el.getBoundingClientRect().top + window.scrollY - H.fixo();
    return H.limitar(y, 0, pagina.scrollHeight - window.innerHeight);
  }

  function cancelar() {
    if (!quadro) return;
    H.semQuadro(quadro);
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
      H.rolarPara(destino());
      if (aoTerminar) aoTerminar();
      return;
    }
    // Perto: rápido. Longe: um pouco mais de tempo, sem passar de 1,3 s.
    const duracao = H.limitar(380 + distancia * 0.3, 520, 1300);
    const t0 = performance.now();
    H.estado.rolagemAutomatica = true;
    const passo = (agora) => {
      const t = H.limitar((agora - t0) / duracao, 0, 1);
      H.rolarPara(inicio + (destino() - inicio) * curva(t));
      if (t < 1) {
        quadro = H.noQuadro(passo);
      } else {
        quadro = 0;
        H.estado.rolagemAutomatica = false;
        if (aoTerminar) aoTerminar();
      }
    };
    quadro = H.noQuadro(passo);
  }

  H.escutar(window, 'wheel', interromper, { passive: true });
  H.escutar(window, 'touchstart', interromper, { passive: true });
  H.escutar(window, 'keydown', (e) => {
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

  H.escutar(H.raiz, 'click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const alvo = H.porId(link.getAttribute('href'));
    if (!alvo) return;
    e.preventDefault();
    H.irPara(alvo);
  });
}

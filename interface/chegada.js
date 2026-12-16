// Homio Stones — sistema de interface: chegada
//
// Só desta página avulsa, e sempre o último arquivo do sistema. No site da Homio
// quem cuida do começo da página e do endereço é o próprio site, e a letra já
// está carregada: este arquivo não vai no pacote (site-novo/).
//
//   - Recarregar a página sempre começa do topo (o <head> desliga a volta
//     automática do navegador; aqui garante).
//   - Voltar pelo navegador ("Voltar" ou "Avançar") continua de onde a leitura
//     estava. Como a volta automática está desligada, quem guarda o lugar é
//     este arquivo: ao sair, a rolagem vai para a memória da aba, com a chave
//     da entrada do histórico.
//   - Quem chega por um link com #seção é levado até ela, com animação.
//   - Entrada da página: o topo (título, subtítulo, bundle) e o índice entram só
//     depois que a letra carregou (classe "pronto"), para ela não trocar no meio
//     da animação. Espera no máximo 1 s.
//
// Ao terminar, avisa o <head> que deu tudo certo. Se algo falhar antes disso, a
// página mostra tudo parado e visível.

(() => {
  'use strict';

  const H = window.Homio;

  /* ── Do topo, ou de onde a leitura estava ────────────────────────── */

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
  H.escutar(window, 'pagehide', () => {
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
      H.escutar(window, tipo, largar, { passive: true, once: true }));
    const repor = () => {
      if (!mexeu && Math.abs(window.scrollY - retomar) > 1) H.rolarPara(retomar);
    };
    repor();
    H.escutar(window, 'load', repor, { once: true });
    H.comFontes(repor);
  } else if (window.scrollY !== 0) {
    H.rolarPara(0);
  }

  // Chegou por um link com #seção (não um recarregar, nem uma volta que retoma
  // a leitura): rola até lá depois da entrada
  const ancora = H.porId(window.homioAncora);
  if (ancora && navegacao.type !== 'reload' && !retomar) {
    H.depois(() => H.irPara(ancora), H.midia.reduzir.matches ? 0 : 900);
  }

  /* ── A entrada ───────────────────────────────────────────────────── */

  const liberar = () => H.noQuadro(() => H.raiz.classList.add('pronto'));
  if (document.fonts && document.fonts.load) {
    Promise.race([
      Promise.all([
        document.fonts.load('800 1em Montserrat'), // título
        document.fonts.load('500 1em Montserrat'), // subtítulo
        document.fonts.load('700 1em Montserrat'), // tarja e botões
      ]),
      new Promise((ok) => H.depois(ok, 1000)),
    ]).then(liberar, liberar);
  } else {
    liberar();
  }

  window.homioPronto = true;
})();

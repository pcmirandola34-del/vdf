// Cabeçalho da Homio (prévia): comportamento
//
// Réplica do cabeçalho do site, para ver a landing como ela fica lá dentro. Não
// faz parte da landing e não vai no pacote de site-novo/: ver cabecalho.css.
// Não depende do sistema de interface (interface/), nem ele deste arquivo.
//
//   - Depois de 20 px de rolagem, a faixa transparente vira a barra escura solta.
//   - "Produto" abre um painel com o mouse em cima (50 ms para abrir, 150 ms para
//     fechar, como lá), com um toque ou com Enter. Esc, clicar fora e sair com
//     o Tab fecham.
//   - Abaixo de 1024 px, o botão abre um painel de tela cheia. Enquanto ele está
//     aberto, o resto da página não recebe foco; Esc e o X fecham e devolvem o
//     foco ao botão.

(() => {
  'use strict';

  const cabecalho = document.querySelector('.cabecalho');
  if (!cabecalho) return;

  /* ── A barra ── */

  const pintar = () => cabecalho.classList.toggle('rolou', window.scrollY > 20);
  window.addEventListener('scroll', pintar, { passive: true });
  window.addEventListener('pageshow', pintar);
  pintar();

  /* ── Produto ── */

  const produto = cabecalho.querySelector('.cabecalho__produto');
  const botaoProduto = produto.querySelector('button');
  let espera = 0;

  const aberto = () => produto.classList.contains('aberto');
  function mostrar(sim) {
    clearTimeout(espera);
    produto.classList.toggle('aberto', sim);
    botaoProduto.setAttribute('aria-expanded', String(sim));
  }
  const daquiA = (sim, ms) => { clearTimeout(espera); espera = setTimeout(() => mostrar(sim), ms); };

  produto.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') daquiA(true, 50); });
  produto.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') daquiA(false, 150); });
  // Com o mouse o painel já abriu ao passar: o clique não o fecha na cara de quem clicou
  botaoProduto.addEventListener('click', (e) => mostrar(e.pointerType === 'mouse' ? true : !aberto()));
  produto.addEventListener('focusout', (e) => { if (!produto.contains(e.relatedTarget)) mostrar(false); });
  document.addEventListener('pointerdown', (e) => { if (aberto() && !produto.contains(e.target)) mostrar(false); });

  /* ── O painel do celular ── */

  const gaveta = document.getElementById('cabecalho-gaveta');
  const abrir = cabecalho.querySelector('.cabecalho__abrir');
  const fechar = gaveta.querySelector('.gaveta__fechar');
  const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)');
  const DURACAO = { duration: 300, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' };

  const resto = [...document.body.children].filter((el) => el !== gaveta && el.tagName !== 'SCRIPT');
  let saindo = null;

  function abrirGaveta() {
    if (saindo) saindo.cancel();
    saindo = null;
    gaveta.hidden = false;
    gaveta.scrollTop = 0;
    resto.forEach((el) => { el.inert = true; });
    abrir.setAttribute('aria-expanded', 'true');
    if (!semMovimento.matches) gaveta.animate([{ transform: 'translateX(100%)' }, { transform: 'none' }], DURACAO);
    fechar.focus({ preventScroll: true });
  }

  function fecharGaveta(devolverFoco) {
    if (gaveta.hidden || saindo) return;
    resto.forEach((el) => { el.inert = false; });
    abrir.setAttribute('aria-expanded', 'false');
    if (devolverFoco) abrir.focus({ preventScroll: true });
    if (semMovimento.matches) { gaveta.hidden = true; return; }
    saindo = gaveta.animate([{ transform: 'none' }, { transform: 'translateX(100%)' }], { ...DURACAO, fill: 'forwards' });
    saindo.onfinish = () => {
      gaveta.hidden = true;
      saindo.cancel();
      saindo = null;
    };
  }

  abrir.addEventListener('click', abrirGaveta);
  fechar.addEventListener('click', () => fecharGaveta(true));
  // Um link do painel leva para outro lugar (ou para o fim desta página): ele sai da frente
  gaveta.addEventListener('click', (e) => { if (e.target.closest('a')) fecharGaveta(false); });

  const subProduto = document.getElementById('gaveta-produto');
  const botaoSub = gaveta.querySelector('[aria-controls="gaveta-produto"]');
  botaoSub.addEventListener('click', () => {
    subProduto.hidden = !subProduto.hidden;
    botaoSub.setAttribute('aria-expanded', String(!subProduto.hidden));
    if (!subProduto.hidden && !semMovimento.matches) {
      subProduto.animate([{ opacity: 0, transform: 'translateY(-6px)' }, { opacity: 1, transform: 'none' }], { ...DURACAO, duration: 200 });
    }
  });

  // Alargou a janela: o menu voltou para a barra
  window.matchMedia('(min-width: 1024px)').addEventListener('change', (e) => { if (e.matches) fecharGaveta(false); });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (aberto()) {
      const dentro = produto.contains(document.activeElement);
      mostrar(false);
      if (dentro) botaoProduto.focus({ preventScroll: true });
    }
    fecharGaveta(true);
  });
})();

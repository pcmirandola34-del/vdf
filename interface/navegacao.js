// Homio Stones — sistema de interface: navegação
//
//   - Menu do celular: desce se desenhando, com os links entrando um a um;
//     Esc ou tocar fora fecha. Pelo teclado, abrir leva o foco à primeira aba,
//     e sair do cabeçalho com o Tab fecha o menu.
//   - A aba da seção que está na tela acende, e um traço roxo desliza até ela
//     (estica no caminho e se acomoda: ver .nav__indicador no CSS).
//   - Durante a rolagem automática até uma seção, a aba vai direto para o
//     destino, sem acender as seções do caminho.

(() => {
  'use strict';

  const H = window.Homio;
  const header = document.querySelector('.header');
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.getElementById('menu');
  if (!header || !menu) return;
  const indicador = menu.querySelector('.nav__indicador');
  const compacto = H.midia.menuCompacto;

  /* ── Menu do celular ─────────────────────────────────────────────── */

  // Ordem de entrada dos links quando o menu abre
  [...menu.querySelectorAll('a')].forEach((a, i) => a.style.setProperty('--i', i));

  function definirMenu(aberto, devolverFoco) {
    if (toggle) {
      toggle.setAttribute('aria-expanded', String(aberto));
      toggle.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
    }
    menu.classList.toggle('aberto', aberto);
    header.classList.toggle('menu-aberto', aberto);
    // Em tela baixa o menu rola por dentro (css/style.css): abre sempre do começo
    if (aberto) menu.scrollTop = 0;
    if (!aberto && devolverFoco && toggle) toggle.focus();
  }
  const menuAberto = () => menu.classList.contains('aberto');

  if (toggle) {
    toggle.addEventListener('click', (e) => {
      definirMenu(!menuAberto());
      // Aberto pelo teclado (Enter ou espaço: o clique chega com detail 0), o
      // foco vai para a primeira aba. O botão vem depois das abas no HTML: sem
      // isso, o Tab seguinte sairia do menu, que ficaria aberto para trás.
      if (menuAberto() && e.detail === 0) {
        const primeira = menu.querySelector('a');
        if (primeira) primeira.focus({ preventScroll: true });
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuAberto()) definirMenu(false, true);
    // Tab com o menu aberto: se o foco foi parar fora do cabeçalho, o menu fecha
    // (confere depois de o navegador mover o foco)
    if (e.key === 'Tab' && menuAberto()) {
      setTimeout(() => {
        if (menuAberto() && !header.contains(document.activeElement)) definirMenu(false);
      }, 0);
    }
  });

  // Tocar fora do cabeçalho fecha o menu
  document.addEventListener('pointerdown', (e) => {
    if (menuAberto() && !header.contains(e.target)) definirMenu(false);
  });

  /* ── Aba da seção na tela ────────────────────────────────────────── */

  const secoes = [...menu.querySelectorAll('a[href^="#"]')]
    .map((aba) => ({ aba, el: H.porId(aba.getAttribute('href')), botao: aba.classList.contains('btn') }))
    .filter((s) => s.el);

  let abaAtual = null;   // seção acesa (null = nenhuma, no hero)
  let abaTravada = null; // durante a rolagem automática, fica no destino

  function secaoDoElemento(el) {
    return secoes.find((s) => s.el === el || s.el.contains(el)) || null;
  }

  // A seção "na tela" é a última cujo topo já passou de 40% da área visível
  function secaoNaTela() {
    const raiz = document.documentElement;
    const linha = header.offsetHeight + (window.innerHeight - header.offsetHeight) * 0.4;
    let atual = null;
    for (const s of secoes) {
      if (s.el.getBoundingClientRect().top <= linha) atual = s;
    }
    // No fim da página, a última seção acende mesmo sendo curta
    if (window.scrollY + window.innerHeight >= raiz.scrollHeight - 2) atual = secoes[secoes.length - 1];
    return atual;
  }

  function marcarAba(secao) {
    if (secao === abaAtual) return;
    const anterior = abaAtual;
    abaAtual = secao;
    for (const s of secoes) {
      if (s === secao) s.aba.setAttribute('aria-current', 'true');
      else s.aba.removeAttribute('aria-current');
    }
    moverIndicador(anterior, secao);
  }

  // Onde fica o traço embaixo de uma aba (só a largura do texto, sem o respiro)
  function medidasDaAba(aba) {
    const respiro = parseFloat(getComputedStyle(aba).paddingLeft) || 0;
    const esquerda = aba.offsetLeft + respiro;
    const largura = aba.offsetWidth - respiro * 2;
    return {
      esquerda,
      direita: menu.clientWidth - esquerda - largura,
      meio: esquerda + largura / 2,
      topo: aba.offsetTop + aba.offsetHeight - 7,
    };
  }

  function posicionarTraco(esquerda, direita, topo) {
    indicador.style.left = esquerda + 'px';
    indicador.style.right = direita + 'px';
    if (topo !== undefined) indicador.style.top = topo + 'px';
  }

  // Põe o traço num lugar sem animar (o navegador assume este ponto como partida)
  function saltarTraco(esquerda, direita, topo) {
    indicador.style.transition = 'none';
    posicionarTraco(esquerda, direita, topo);
    void indicador.offsetWidth;
    indicador.style.transition = '';
  }

  function moverIndicador(anterior, atual) {
    if (!indicador || compacto.matches) return;
    const ehAba = (s) => s && !s.botao;
    const largura = menu.clientWidth;

    if (!ehAba(atual)) {
      // Hero ou contato: o traço encolhe até o meio da aba e some
      if (ehAba(anterior)) {
        const m = medidasDaAba(anterior.aba);
        indicador.removeAttribute('data-direcao');
        posicionarTraco(m.meio, largura - m.meio);
      }
      indicador.classList.remove('visivel');
      return;
    }

    const m = medidasDaAba(atual.aba);
    if (!ehAba(anterior)) {
      // Aparecendo: nasce do meio da aba e se abre
      indicador.removeAttribute('data-direcao');
      saltarTraco(m.meio, largura - m.meio, m.topo);
    } else {
      // De uma aba para outra: estica no caminho
      indicador.dataset.direcao = atual.aba.offsetLeft > anterior.aba.offsetLeft ? 'direita' : 'esquerda';
    }
    indicador.classList.add('visivel');
    posicionarTraco(m.esquerda, m.direita, m.topo);
  }

  // Depois de mudar o tamanho da janela ou de a fonte carregar: reposiciona sem animar
  function reposicionarIndicador() {
    if (!indicador || compacto.matches || !abaAtual || abaAtual.botao) return;
    const m = medidasDaAba(abaAtual.aba);
    saltarTraco(m.esquerda, m.direita, m.topo);
  }

  // Voltando à barra completa, as abas entram uma a uma (50ms entre elas: ver a
  // troca de modo em adaptacao.js). O traço espera a aba dele chegar e só então
  // nasce do meio dela; enquanto isso, a rolagem não acende nenhuma aba.
  let esperaDoTraco = 0;
  compacto.addEventListener('change', () => {
    definirMenu(false);
    const atual = abaAtual;
    abaAtual = null;
    if (indicador) indicador.classList.remove('visivel');
    clearTimeout(esperaDoTraco);
    esperaDoTraco = 0;
    if (compacto.matches || H.midia.reduzir.matches || document.hidden) {
      marcarAba(atual);
      return;
    }
    const ordem = atual ? secoes.indexOf(atual) : 0;
    esperaDoTraco = setTimeout(() => {
      esperaDoTraco = 0;
      // No meio de uma rolagem automática, o traço vai direto para o destino
      if (abaTravada) marcarAba(abaTravada === 'nenhuma' ? null : abaTravada);
      else H.quadro.pedir();
    }, 140 + ordem * 50);
  });

  /* ── Rolagem automática: a aba vai direto para o destino ─────────── */

  H.ouvir('rolagem:inicio', ({ alvo }) => {
    if (menuAberto()) definirMenu(false);
    const secao = secaoDoElemento(alvo);
    abaTravada = secao || 'nenhuma';
    marcarAba(secao);
  });
  const destravar = () => {
    abaTravada = null;
    H.quadro.pedir();
  };
  H.ouvir('rolagem:fim', destravar);
  H.ouvir('rolagem:livre', destravar);

  /* ── A cada quadro de rolagem ────────────────────────────────────── */

  H.quadro.registrar({
    ler: () => (abaTravada ? undefined : secaoNaTela()),
    escrever: (secao) => {
      if (!abaTravada && !esperaDoTraco) marcarAba(secao);
    },
  });

  window.addEventListener('resize', reposicionarIndicador);
  window.addEventListener('load', reposicionarIndicador);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(reposicionarIndicador);
})();

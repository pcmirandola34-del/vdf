// Homio Stones — sistema de interface: revelar
//
//   - Entrada da página: o cabeçalho desce e o topo (título, subtítulo, bundle)
//     entra só depois que a fonte carregou (classe "pronto"), para a letra não
//     trocar no meio da animação. Espera no máximo 1 s.
//   - data-revelar: o elemento aparece ao entrar na tela. Valores: (vazio) sobe;
//     "esquerda" vem da esquerda; "zoom" cresce; "desfoque" sai do borrado.
//     Vizinhos que chegam juntos entram em sequência, de cima para baixo e da
//     esquerda para a direita. (Estilos em interface/interface.css.)
//   - data-contar: o número conta do zero quando o bloco dele (o data-revelar
//     mais próximo) aparece. Só se o texto tiver número de verdade: "4.368",
//     "617", "+32%", "15 min"; "XX" fica como está. Lê e escreve número do
//     jeito brasileiro: ponto separa o milhar ("4.368" é quatro mil e tanto) e
//     vírgula separa as casas ("1,5").
//
// É o último arquivo do sistema: ao terminar, avisa o <head> que deu tudo
// certo. Se algo falhar antes disso, a página mostra tudo parado e visível.

(() => {
  'use strict';

  const H = window.Homio;
  const raiz = document.documentElement;
  const reduzir = H.midia.reduzir;
  const curvaContagem = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
  // "4.368" → "", "4.368", sem casas, ""   |   "+32%" → "+", "32", sem casas, "%"
  // "1,5 h" → "", "1", "5", " h"
  const NUMERO = /^(\D*?)(\d{1,3}(?:\.\d{3})+|\d+)(?:,(\d+))?(.*)$/;

  /* ── Entrada da página ───────────────────────────────────────────── */

  function liberarEntrada() {
    requestAnimationFrame(() => raiz.classList.add('pronto'));
  }
  if (document.fonts && document.fonts.load) {
    Promise.race([
      Promise.all([
        document.fonts.load('800 1em Montserrat'), // título
        document.fonts.load('500 1em Montserrat'), // subtítulo
        document.fonts.load('700 1em Montserrat'), // tarja e botões
      ]),
      new Promise((ok) => setTimeout(ok, 1000)),
    ]).then(liberarEntrada, liberarEntrada);
  } else {
    liberarEntrada();
  }

  /* ── Aparecer ao entrar na tela ──────────────────────────────────── */

  const revelaveis = [...document.querySelectorAll('[data-revelar]')];

  function revelar(el, atraso) {
    if (atraso) el.style.setProperty('--atraso', atraso + 'ms');
    el.classList.add('visivel');
    // Cada número conta quando o bloco dele aparece, e não quando a seção em
    // volta desponta na tela
    el.querySelectorAll('[data-contar]').forEach((n) => {
      if (n.closest('[data-revelar]') === el) setTimeout(() => contar(n), atraso + 250);
    });
    // Terminada a entrada, tira o atraso: os efeitos de hover respondem na hora
    setTimeout(() => el.style.removeProperty('--atraso'), atraso + 1400);
  }

  if (reduzir.matches || !('IntersectionObserver' in window)) {
    revelaveis.forEach((el) => el.classList.add('visivel'));
  } else {
    const observador = new IntersectionObserver((entradas) => {
      const chegando = entradas
        .filter((e) => e.isIntersecting)
        .sort((a, b) =>
          (a.boundingClientRect.top - b.boundingClientRect.top) ||
          (a.boundingClientRect.left - b.boundingClientRect.left));
      chegando.forEach((e, i) => {
        observador.unobserve(e.target);
        revelar(e.target, Math.min(i, 6) * 90);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
    revelaveis.forEach((el) => observador.observe(el));
  }

  /* ── Números contando ────────────────────────────────────────────── */

  function contar(el) {
    if (el.dataset.contado) return;
    const texto = el.textContent.trim();
    const partes = texto.match(NUMERO);
    if (!partes) return;
    el.dataset.contado = '1';
    const [, antes, inteiro, decimais = '', depois] = partes;
    const comMilhar = inteiro.includes('.');
    const casas = decimais.length;
    const final = parseFloat(inteiro.replace(/\./g, '') + (casas ? '.' + decimais : ''));
    if (reduzir.matches) return;

    // O valor do meio do caminho, escrito como o final: "1.024", "0,5"
    const escrever = (valor) => {
      const [i, d] = valor.toFixed(casas).split('.');
      const milhares = comMilhar ? i.replace(/\B(?=(\d{3})+(?!\d))/g, '.') : i;
      return antes + (d ? milhares + ',' + d : milhares) + depois;
    };

    // Leitor de tela lê o valor final; o que conta é só visual
    el.textContent = '';
    const visivel = document.createElement('span');
    visivel.setAttribute('aria-hidden', 'true');
    const lido = document.createElement('span');
    lido.className = 'visualmente-oculto';
    lido.textContent = texto;
    el.append(visivel, lido);

    const duracao = 1800;
    const t0 = performance.now();
    const passo = (agora) => {
      const t = H.limitar((agora - t0) / duracao, 0, 1);
      visivel.textContent = escrever(final * curvaContagem(t));
      if (t < 1) requestAnimationFrame(passo);
      else el.textContent = texto;
    };
    visivel.textContent = escrever(0);
    requestAnimationFrame(passo);
  }

  window.homioPronto = true;
})();

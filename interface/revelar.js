// Homio Stones — sistema de interface: revelar
//
//   - Entrada da página: o cabeçalho desce e o título sobe só depois que a
//     fonte do título carregou (classe "pronto"), para a letra não trocar no
//     meio da animação. Espera no máximo 1 s.
//   - data-revelar: o elemento aparece ao entrar na tela. Valores: (vazio) sobe;
//     "esquerda" vem da esquerda; "zoom" cresce; "desfoque" sai do borrado.
//     Vizinhos que chegam juntos entram em sequência, de cima para baixo e da
//     esquerda para a direita. (Estilos em interface/interface.css.)
//   - data-contar: o número do case conta do zero quando o bloco dele (o
//     data-revelar mais próximo) aparece (só se o texto tiver número de
//     verdade: "87%", "+32%", "15 min"; "XX" fica como está).
//     O valor final também vai para --n na .metrica: é o que o desenho ao lado
//     (anel, barras, relógio) usa para se completar junto com a contagem. Basta
//     trocar o número no texto que o desenho acompanha.
//
// É o último arquivo do sistema: ao terminar, avisa o <head> que deu tudo
// certo. Se algo falhar antes disso, a página mostra tudo parado e visível.

(() => {
  'use strict';

  const H = window.Homio;
  const raiz = document.documentElement;
  const reduzir = H.midia.reduzir;
  const curvaContagem = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
  const NUMERO = /^(\D*?)(\d+(?:[.,]\d+)?)(.*)$/; // "+32%" → "+", "32", "%"

  // O desenho de cada número do case lê o valor final do próprio texto
  document.querySelectorAll('[data-contar]').forEach((el) => {
    const partes = el.textContent.trim().match(NUMERO);
    const metrica = el.closest('.metrica');
    if (partes && metrica) metrica.style.setProperty('--n', parseFloat(partes[2].replace(',', '.')));
  });

  /* ── Entrada da página ───────────────────────────────────────────── */

  function liberarEntrada() {
    requestAnimationFrame(() => raiz.classList.add('pronto'));
  }
  if (document.fonts && document.fonts.load) {
    Promise.race([
      Promise.all([
        document.fonts.load('500 1em "Playfair Display"'),
        document.fonts.load('italic 500 1em "Playfair Display"'),
        document.fonts.load('500 1em Montserrat'),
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
    // Cada número conta quando o bloco dele aparece (a .metrica), junto com o
    // desenho ao lado, e não quando o cartão em volta desponta na tela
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
    const [, antes, numero, depois] = partes;
    const virgula = numero.includes(',');
    const casas = (numero.split(/[.,]/)[1] || '').length;
    const final = parseFloat(numero.replace(',', '.'));
    if (reduzir.matches) return;

    // Leitor de tela lê o valor final; o que conta é só visual
    el.textContent = '';
    const visivel = document.createElement('span');
    visivel.setAttribute('aria-hidden', 'true');
    const lido = document.createElement('span');
    lido.className = 'visualmente-oculto';
    lido.textContent = texto;
    el.append(visivel, lido);

    const duracao = 1600;
    const t0 = performance.now();
    const passo = (agora) => {
      const t = H.limitar((agora - t0) / duracao, 0, 1);
      let valor = (final * curvaContagem(t)).toFixed(casas);
      if (virgula) valor = valor.replace('.', ',');
      visivel.textContent = antes + valor + depois;
      if (t < 1) requestAnimationFrame(passo);
      else el.textContent = texto;
    };
    requestAnimationFrame(passo);
  }

  window.homioPronto = true;
})();

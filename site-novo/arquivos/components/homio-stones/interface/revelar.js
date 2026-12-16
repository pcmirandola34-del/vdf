// Gerado de interface/revelar.js do repositório vdf (scripts/site-novo/gerar.cjs).
//
// Homio Stones — sistema de interface: revelar
//
//   - data-revelar: o elemento aparece ao entrar na tela. Valores: (vazio) sobe;
//     "esquerda" vem da esquerda; "zoom" cresce; "desfoque" sai do borrado.
//     Vizinhos que chegam juntos entram em sequência, de cima para baixo e da
//     esquerda para a direita. (Estilos em interface/interface.css.)
//   - data-contar: o número conta do zero quando o bloco dele (o data-revelar
//     mais próximo) aparece. Só se o texto tiver número de verdade: "4.368",
//     "617", "+32%", "15 min"; "XX" fica como está. Lê e escreve o número do
//     jeito do idioma da página: em português, ponto separa o milhar ("4.368" é
//     quatro mil e tanto) e vírgula separa as casas ("1,5"); em inglês, o
//     contrário.
//
// A entrada do topo (título, subtítulo, bundle) é só CSS: ver .pronto em
// css/style.css e o chegada.js.

export default function revelar(H) {
  const reduzir = H.midia.reduzir;
  const curvaContagem = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
  // "4.368" → "", "4.368", sem casas, ""   |   "+32%" → "+", "32", sem casas, "%"
  // "1,5 h" → "", "1", "5", " h"
  const PORTUGUES = { numero: /^(\D*?)(\d{1,3}(?:\.\d{3})+|\d+)(?:,(\d+))?(.*)$/, milhar: '.', casas: ',' };
  const INGLES = { numero: /^(\D*?)(\d{1,3}(?:,\d{3})+|\d+)(?:\.(\d+))?(.*)$/, milhar: ',', casas: '.' };

  /* ── Aparecer ao entrar na tela ──────────────────────────────────── */

  // Quem já chegou à vista fica como está: no site da Homio o texto vem pronto do
  // servidor, e o que a pessoa já está lendo não some para entrar de novo
  const revelaveis = H.acharTodos('[data-revelar]').filter((el) => !el.classList.contains('visivel'));

  function revelar(el, atraso) {
    if (atraso) el.style.setProperty('--atraso', atraso + 'ms');
    el.classList.add('visivel');
    // Cada número conta quando o bloco dele aparece, e não quando a seção em
    // volta desponta na tela
    el.querySelectorAll('[data-contar]').forEach((n) => {
      if (n.closest('[data-revelar]') === el) H.depois(() => contar(n), atraso + 250);
    });
    // Terminada a entrada, tira o atraso: os efeitos de hover respondem na hora
    H.depois(() => el.style.removeProperty('--atraso'), atraso + 1400);
  }

  if (reduzir.matches || !('IntersectionObserver' in window)) {
    revelaveis.forEach((el) => el.classList.add('visivel'));
  } else {
    const observador = H.observar(new IntersectionObserver((entradas) => {
      const chegando = entradas
        .filter((e) => e.isIntersecting)
        .sort((a, b) =>
          (a.boundingClientRect.top - b.boundingClientRect.top) ||
          (a.boundingClientRect.left - b.boundingClientRect.left));
      chegando.forEach((e, i) => {
        observador.unobserve(e.target);
        revelar(e.target, Math.min(i, 6) * 90);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' }));
    revelaveis.forEach((el) => observador.observe(el));
  }

  /* ── Números contando ────────────────────────────────────────────── */

  function contar(el) {
    if (el.dataset.contado) return;
    const idioma = /^en/i.test(document.documentElement.lang) ? INGLES : PORTUGUES;
    const texto = el.textContent.trim();
    const partes = texto.match(idioma.numero);
    if (!partes) return;
    el.dataset.contado = '1';
    const [, antes, inteiro, decimais = '', depois] = partes;
    const comMilhar = inteiro.includes(idioma.milhar);
    const casas = decimais.length;
    const final = parseFloat(inteiro.split(idioma.milhar).join('') + (casas ? '.' + decimais : ''));
    if (reduzir.matches) return;

    // O valor do meio do caminho, escrito como o final: "1.024", "0,5"
    const escrever = (valor) => {
      const [i, d] = valor.toFixed(casas).split('.');
      const milhares = comMilhar ? i.replace(/\B(?=(\d{3})+(?!\d))/g, idioma.milhar) : i;
      return antes + (d ? milhares + idioma.casas + d : milhares) + depois;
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
      if (t < 1) H.noQuadro(passo);
      else el.textContent = texto;
    };
    visivel.textContent = escrever(0);
    H.noQuadro(passo);

    H.aoSair(() => { if (el.contains(visivel)) el.textContent = texto; });
  }
}

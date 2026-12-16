// Gerado de interface/navegacao.js do repositório vdf (scripts/site-novo/gerar.cjs).
//
// Homio Stones — sistema de interface: navegação
//
// O índice da página (.indice): as abas Plataforma, Resultados, Case e Dúvidas.
//
//   - A aba da seção que está na tela acende, e um traço roxo desliza até ela
//     (estica no caminho e se acomoda: ver .nav__indicador no CSS). No topo e na
//     agenda, que não têm aba, nenhuma fica acesa.
//   - Durante a rolagem automática até uma seção, a aba vai direto para o
//     destino, sem acender as seções do caminho.

export default function navegacao(H) {
  const pagina = document.documentElement;
  const menu = H.achar('.nav');
  if (!menu) return;
  const indicador = menu.querySelector('.nav__indicador');

  // As seções da página, em ordem, cada uma com a aba dela (ou sem aba)
  const abas = [...menu.querySelectorAll('a[href^="#"]')];
  const secoes = H.acharTodos('main > section[id]').map((el) => ({
    el,
    aba: abas.find((a) => H.porId(a.getAttribute('href')) === el) || null,
  }));
  const abaDoElemento = (el) => (secoes.find((s) => s.el === el || s.el.contains(el)) || {}).aba || null;

  let abaAtual = null;    // a aba acesa (null = nenhuma)
  let travada = false;    // durante a rolagem automática, fica no destino

  // A seção "na tela" é a última cujo topo já passou de 40% da área visível
  function abaNaTela() {
    const linha = H.fixo() + (window.innerHeight - H.fixo()) * 0.4;
    let atual = null;
    for (const s of secoes) {
      if (s.el.getBoundingClientRect().top <= linha) atual = s;
    }
    // No fim da página, vale a última seção, mesmo sendo curta
    if (window.scrollY + window.innerHeight >= pagina.scrollHeight - 2) atual = secoes[secoes.length - 1];
    return atual ? atual.aba : null;
  }

  function marcarAba(aba) {
    if (aba === abaAtual) return;
    const anterior = abaAtual;
    abaAtual = aba;
    if (anterior) anterior.removeAttribute('aria-current');
    if (aba) aba.setAttribute('aria-current', 'true');
    moverIndicador(anterior, aba);
  }

  /* ── O traço ─────────────────────────────────────────────────────── */

  // Onde fica o traço embaixo de uma aba (só a largura do texto, sem o respiro)
  function medidasDaAba(aba) {
    const texto = document.createRange();
    texto.selectNodeContents(aba);
    const largura = texto.getBoundingClientRect().width / escala(aba);
    const meio = aba.offsetLeft + aba.offsetWidth / 2;
    return {
      esquerda: meio - largura / 2,
      direita: menu.clientWidth - meio - largura / 2,
      meio,
      topo: aba.offsetTop + aba.offsetHeight - 7,
    };
  }

  // Com o mouse em cima a aba encolhe um pouco (css/style.css): desconta, senão o
  // traço nasceria mais curto que o texto
  const escala = (aba) => aba.getBoundingClientRect().width / aba.offsetWidth || 1;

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
    if (!indicador) return;
    const largura = menu.clientWidth;

    if (!atual) {
      // Topo ou agenda: o traço encolhe até o meio da aba e some
      if (anterior) {
        const m = medidasDaAba(anterior);
        indicador.removeAttribute('data-direcao');
        posicionarTraco(m.meio, largura - m.meio);
      }
      indicador.classList.remove('visivel');
      return;
    }

    const m = medidasDaAba(atual);
    if (!anterior) {
      // Aparecendo: nasce do meio da aba e se abre
      indicador.removeAttribute('data-direcao');
      saltarTraco(m.meio, largura - m.meio, m.topo);
    } else {
      // De uma aba para outra: estica no caminho
      indicador.dataset.direcao = atual.offsetLeft > anterior.offsetLeft ? 'direita' : 'esquerda';
    }
    indicador.classList.add('visivel');
    posicionarTraco(m.esquerda, m.direita, m.topo);
  }

  // Depois de mudar o tamanho da janela ou de a fonte carregar: reposiciona sem animar
  function reposicionarIndicador() {
    if (!indicador || !abaAtual) return;
    const m = medidasDaAba(abaAtual);
    saltarTraco(m.esquerda, m.direita, m.topo);
  }

  /* ── Rolagem automática: a aba vai direto para o destino ─────────── */

  H.ouvir('rolagem:inicio', ({ alvo }) => {
    travada = true;
    marcarAba(abaDoElemento(alvo));
  });
  const destravar = () => {
    travada = false;
    H.quadro.pedir();
  };
  H.ouvir('rolagem:fim', destravar);
  H.ouvir('rolagem:livre', destravar);

  /* ── A cada quadro de rolagem ────────────────────────────────────── */

  H.quadro.registrar({
    ler: () => (travada ? undefined : abaNaTela()),
    escrever: (aba) => { if (!travada && aba !== undefined) marcarAba(aba); },
  });

  H.escutar(window, 'resize', reposicionarIndicador);
  H.escutar(window, 'load', reposicionarIndicador);
  H.comFontes(reposicionarIndicador);

  H.aoSair(() => {
    if (abaAtual) abaAtual.removeAttribute('aria-current');
    if (indicador) indicador.classList.remove('visivel');
  });
}

// Homio Stones — tema claro e escuro
//
// Carregado no <head>, antes de a página aparecer: o primeiro quadro já sai
// no tema certo, sem piscar o errado.
//
//   - Sem escolha guardada, a página segue o tema do sistema/navegador e
//     acompanha se ele mudar com a página aberta.
//   - Quem usa o seletor do cabeçalho tem a escolha guardada neste navegador.
//     Escolher de novo o mesmo tema do sistema apaga a escolha: a página volta
//     a seguir o sistema.
//   - Na troca pelo seletor, o tema novo se abre num círculo a partir dele
//     (navegadores com View Transitions); nos outros, as cores passam de uma
//     para a outra. Quem pede "menos movimento" vê a troca direto.
//   - Um círculo por vez: um pedido feito no meio do círculo (outro clique no
//     seletor, por exemplo) espera ele terminar, e vale o último. Durante o
//     círculo a página é uma foto e os cliques caem no <html>: o que cai em
//     cima do seletor é entregue a ele.
//   - Outras abas com a página aberta trocam junto.
//
// O tema fica no atributo data-tema do <html> ("claro" ou "escuro"); as cores
// de cada um estão em tema/tema.css. A cada troca, o document recebe o evento
// "homio:tema" (o fundo de partículas usa para mudar de cor).
//
// No HTML, o seletor é qualquer botão com data-tema-alternar (role="switch").

(() => {
  'use strict';

  const raiz = document.documentElement;
  const CHAVE = 'homio-stones:tema';
  // Barra do navegador no celular: o alto da página é a cena escura do topo nos dois temas
  const COR_DA_BARRA = { claro: '#0a0a12', escuro: '#0a0a12' };
  const CIRCULO = { duracao: 850, curva: 'cubic-bezier(0.65, 0, 0.35, 1)' };

  const sistemaEscuro = window.matchMedia('(prefers-color-scheme: dark)');
  const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)');

  const temaDoSistema = () => (sistemaEscuro.matches ? 'escuro' : 'claro');
  const temaAtual = () => raiz.dataset.tema;

  function escolhaGuardada() {
    try {
      const valor = localStorage.getItem(CHAVE);
      return valor === 'claro' || valor === 'escuro' ? valor : null;
    } catch (e) {
      return null; // armazenamento bloqueado: segue o sistema
    }
  }

  function guardarEscolha(tema) {
    try {
      if (tema) localStorage.setItem(CHAVE, tema);
      else localStorage.removeItem(CHAVE);
    } catch (e) {
      // Sem armazenamento: a escolha vale enquanto a página estiver aberta
    }
  }

  const temaDesejado = () => escolhaGuardada() || temaDoSistema();

  /* ── Aplicar ── */

  function atualizarSeletor(botao) {
    const escuro = temaAtual() === 'escuro';
    botao.setAttribute('aria-checked', String(escuro));
    botao.title = escuro ? 'Mudar para o tema claro' : 'Mudar para o tema escuro';
  }

  // imediato: true quando as cores devem trocar de uma vez (círculo ou menos movimento)
  function aplicar(tema, imediato) {
    raiz.dataset.tema = tema;
    const escuro = tema === 'escuro';
    // Barra do navegador no celular e controles nativos (rolagem, formulários)
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute('content', COR_DA_BARRA[tema]));
    const esquema = document.querySelector('meta[name="color-scheme"]');
    if (esquema) esquema.setAttribute('content', escuro ? 'dark' : 'light');
    document.querySelectorAll('[data-tema-alternar]').forEach(atualizarSeletor);
    document.dispatchEvent(new CustomEvent('homio:tema', { detail: { tema, imediato: !!imediato } }));
  }

  /* ── Trocar ── */

  let emCurso = null;  // tema para onde o círculo em andamento está indo
  let pedido = null;   // pedido feito no meio do círculo: { tema, origem } (vale o último)
  let circulo = 0;     // número do círculo em andamento (um aviso atrasado de outro não o encerra)
  let prazo = 0;

  // O círculo terminou (ou foi interrompido): atende o pedido que ficou esperando
  function liberar(numero) {
    if (!emCurso || numero !== circulo) return;
    clearTimeout(prazo);
    emCurso = null;
    raiz.classList.remove('tema-trocando');
    const p = pedido;
    pedido = null;
    if (p) trocar(p.tema, p.origem);
  }

  // origem: o botão de onde o círculo sai (sem origem, as cores só passam de uma para outra)
  function trocar(tema, origem) {
    // Um círculo por vez: começar outro no meio interrompe o primeiro com as
    // cores a meio caminho. O pedido espera, e o seletor continua respondendo.
    if (emCurso) {
      pedido = { tema, origem };
      return;
    }
    if (tema === temaAtual()) return;

    const comCirculo = origem &&
      typeof document.startViewTransition === 'function' &&
      !reduzir.matches &&
      !document.hidden;

    if (!comCirculo) {
      aplicar(tema, reduzir.matches);
      return;
    }

    // Centro do círculo: o meio do seletor. Raio: até o canto mais longe da tela.
    const r = origem.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const raio = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    raiz.classList.add('tema-trocando');
    let transicao;
    try {
      transicao = document.startViewTransition(() => aplicar(tema, true));
    } catch (e) {
      raiz.classList.remove('tema-trocando');
      aplicar(tema, false);
      return;
    }
    emCurso = tema;
    const numero = ++circulo;
    const fim = () => liberar(numero);
    transicao.ready.then(() => {
      raiz.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${raio}px at ${x}px ${y}px)`] },
        { duration: CIRCULO.duracao, easing: CIRCULO.curva, pseudoElement: '::view-transition-new(root)' }
      );
    }).catch(() => {});
    transicao.finished.then(fim, fim);
    // Se o navegador nunca avisar o fim, o seletor não fica preso
    prazo = setTimeout(fim, CIRCULO.duracao + 2000);
  }

  function alternar(botao) {
    // Parte do tema para onde a página está indo: no meio do círculo, é o último pedido
    const base = (pedido && pedido.tema) || emCurso || temaAtual();
    const novo = base === 'escuro' ? 'claro' : 'escuro';
    // Igual ao do sistema: não precisa guardar (volta a seguir o sistema)
    guardarEscolha(novo === temaDoSistema() ? null : novo);
    trocar(novo, botao);
  }

  /* ── Começo: antes de a página aparecer ── */

  aplicar(temaDesejado(), true);

  // Os seletores existem depois que o HTML terminou de chegar
  function ligarSeletores() {
    document.querySelectorAll('[data-tema-alternar]').forEach((botao) => {
      atualizarSeletor(botao);
      botao.addEventListener('click', () => alternar(botao));
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ligarSeletores);
  else ligarSeletores();

  // Enquanto o círculo abre, a página inteira é uma foto: os elementos não
  // recebem clique, e ele cai no <html>. Um clique em cima do seletor nesse
  // meio-tempo conta como clique nele (fica guardado até o círculo terminar).
  document.addEventListener('click', (e) => {
    if (!emCurso || e.target !== raiz) return;
    const botao = [...document.querySelectorAll('[data-tema-alternar]')].find((b) => {
      const r = b.getBoundingClientRect();
      return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    });
    if (botao) alternar(botao);
  });

  // O sistema mudou de tema com a página aberta: segue, se não houver escolha guardada
  sistemaEscuro.addEventListener('change', () => {
    if (!escolhaGuardada()) trocar(temaDoSistema());
  });

  // Escolha feita em outra aba
  window.addEventListener('storage', (e) => {
    if (e.key === CHAVE || e.key === null) trocar(temaDesejado());
  });

  // Voltando pelo histórico (página guardada pelo navegador): confere se mudou algo
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) trocar(temaDesejado());
  });
})();

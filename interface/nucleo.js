// Homio Stones — sistema de interface: núcleo
//
// Base comum aos arquivos desta pasta. A ordem de carregamento importa:
//
//   particulas.js  fundo de partículas (roda à parte, logo no começo do <body>)
//   nucleo.js      esta base: pontos de quebra, curvas, quadro compartilhado, avisos
//   fisica.js      molas: movimento que segue o alvo com impulso e balanço (H.mola)
//   rolagem.js     começo da página e rolagem suave até as seções
//   navegacao.js   menu do celular, aba da seção na tela e traço que desliza
//   cena.js        o que acompanha a rolagem (cabeçalho e as cores dele, topo, fundo)
//   bundle.js      a pilha de chapas em 3D do topo, que o mouse inclina
//   adaptacao.js   janela mudando de tamanho sem trancos
//   toque.js       luz que segue o mouse e botão ímã
//   vitrine.js     a fileira de ferramentas que passa de lado sozinha, em laço (carrossel)
//   revelar.js     entrada da página e elementos que aparecem ao entrar na tela
//
// Tudo fica em window.Homio. Os estilos do sistema estão em interface/interface.css.

(() => {
  'use strict';

  const H = (window.Homio = window.Homio || {});

  /* ── Pontos de quebra e preferências (os mesmos do CSS) ── */
  H.midia = {
    reduzir: window.matchMedia('(prefers-reduced-motion: reduce)'),
    comMouse: window.matchMedia('(hover: hover) and (pointer: fine)'),
    // Até esta largura as abas não cabem na barra: o menu vira botão (css/style.css)
    menuCompacto: window.matchMedia('(max-width: 960px)'),
  };

  /* ── Curvas de movimento (as mesmas do CSS) ── */
  H.curva = {
    saida: 'cubic-bezier(0.16, 1, 0.3, 1)',    // a do site da Homio: sai rápido, chega macio
    mola: 'cubic-bezier(0.34, 1.56, 0.64, 1)', // passa um pouco do ponto e volta
    suave: 'cubic-bezier(0.65, 0, 0.35, 1)',   // começa e termina devagar
  };

  H.limitar = (v, min, max) => Math.min(max, Math.max(min, v));

  // "#secao" de um link → o elemento (aceita acentos codificados no endereço).
  // Um # malformado (link colado pela metade, como "#%E0%A4%A") não acha nada, sem erro.
  H.porId = (hash) => {
    let id = (hash || '').replace(/^#/, '');
    try { id = decodeURIComponent(id); } catch (e) { return null; }
    return id ? document.getElementById(id) : null;
  };

  /* ── Estado que mais de um arquivo consulta ── */
  H.estado = {
    rolagemAutomatica: false, // a página está rolando sozinha até uma seção
  };

  /* ── Avisos entre os arquivos ──
     H.avisar('rolagem:fim', { alvo }) → quem fez H.ouvir('rolagem:fim', fn) recebe { alvo } */
  const canal = new EventTarget();
  H.ouvir = (nome, fn) => canal.addEventListener(nome, (e) => fn(e.detail || {}));
  H.avisar = (nome, detalhe) => canal.dispatchEvent(new CustomEvent(nome, { detail: detalhe }));

  /* ── Quadro compartilhado ──
     Cada arquivo registra o que precisa medir (ler) e o que muda na tela (escrever).
     A cada quadro, todas as leituras rodam antes de todas as escritas: o navegador
     calcula o layout uma vez só, em vez de recalcular a cada medida. */
  const tarefas = [];
  let pedido = 0;

  function rodar() {
    pedido = 0;
    const lidas = tarefas.map((t) => {
      try { return t.ler ? t.ler() : undefined; } catch (e) { console.error(e); return undefined; }
    });
    tarefas.forEach((t, i) => {
      try { if (t.escrever) t.escrever(lidas[i]); } catch (e) { console.error(e); }
    });
  }

  H.quadro = {
    registrar(tarefa) {
      tarefas.push(tarefa);
      H.quadro.pedir();
    },
    pedir() {
      if (!pedido) pedido = requestAnimationFrame(rodar);
    },
  };

  window.addEventListener('scroll', H.quadro.pedir, { passive: true });
  window.addEventListener('resize', H.quadro.pedir);
  window.addEventListener('load', H.quadro.pedir);
  // Voltando para a página pelo histórico (guardada pelo navegador): sincroniza tudo
  window.addEventListener('pageshow', (e) => { if (e.persisted) H.quadro.pedir(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(H.quadro.pedir);
})();

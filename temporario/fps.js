// TEMPORÁRIO: marcador de quadros por segundo (FPS)
//
// Ferramenta de quem está fazendo a página, não de quem visita. Para tirar:
//   1. apagar a pasta temporario/ inteira;
//   2. apagar, no fim do index.html, o <script src="temporario/fps.js"> e o
//      comentário dele.
// Nada mais depende deste arquivo (o estilo vai junto, aqui dentro). O lembrete
// está no TAREFAS.md, item 0.51.
//
// Ctrl+A mostra e esconde. Enquanto estiver instalado, o Ctrl+A deixa de
// selecionar a página toda (num campo de texto, ele continua selecionando).
//
// O que aparece:
//   número grande   quadros por segundo no último meio segundo (verde: liso;
//                   amarelo: dá para notar; vermelho: engasgando)
//   média           desde que o marcador abriu, ou desde o último clique nele
//   pior            o quadro mais demorado dos últimos 5 s, em milissegundos
//   gráfico         os últimos 30 s; a linha de cima é o teto do monitor
// Escondido, não roda nada. Aberto, o próprio marcador gasta um pouco.

(() => {
  'use strict';

  const JANELA = 500;       // ms entre uma leitura e outra
  const COLUNAS = 60;       // leituras no gráfico: 30 s
  const TETOS = [60, 75, 90, 100, 120, 144, 165, 240];

  let caixa = null;
  let quadro = 0;
  let ultimo = 0;
  let inicio = 0;           // começo da leitura atual
  let contados = 0;         // quadros na leitura atual
  let somaQuadros = 0;
  let somaTempo = 0;
  let lentos = [];          // [instante, duração] dos quadros dos últimos 5 s
  let historico = [];
  let teto = 60;

  const ESTILO = `
    .fps-marcador {
      position: fixed; left: 16px; bottom: 16px; z-index: 2147483647;
      width: 168px; padding: 10px 12px 8px; box-sizing: border-box;
      border: 1px solid var(--borda-forte); border-radius: 12px;
      background: var(--fundo); color: var(--texto);
      font: 600 12px/1.4 ui-monospace, Consolas, monospace;
      font-variant-numeric: tabular-nums; cursor: pointer; user-select: none;
      contain: layout paint style;
    }
    .fps-marcador b { font-size: 26px; line-height: 1; font-weight: 800; }
    .fps-marcador p { display: flex; justify-content: space-between; align-items: baseline; margin: 0; }
    .fps-marcador p + p { margin-top: 4px; color: var(--texto-suave); }
    .fps-marcador canvas { display: block; width: 100%; height: 28px; margin-top: 6px; }
    @media print { .fps-marcador { display: none; } }`;

  const CORES = { bom: '#34d399', medio: '#fbbf24', ruim: '#f87171' };
  const cor = (fps) => (fps >= teto * 0.9 ? CORES.bom : fps >= teto * 0.6 ? CORES.medio : CORES.ruim);

  function criar() {
    const estilo = document.createElement('style');
    estilo.textContent = ESTILO;
    caixa = document.createElement('div');
    caixa.className = 'fps-marcador cena-escura';
    caixa.setAttribute('aria-hidden', 'true');
    caixa.title = 'Clique para zerar a média. Ctrl+A esconde.';
    caixa.innerHTML = '<p><b>--</b><span>FPS</span></p><p><span>média --</span><span>pior --</span></p><canvas width="288" height="56"></canvas>';
    caixa.append(estilo);
    caixa.addEventListener('click', zerar);
    document.body.append(caixa);
  }

  function zerar() {
    ultimo = 0;
    inicio = 0;
    contados = 0;
    somaQuadros = 0;
    somaTempo = 0;
    lentos = [];
    historico = [];
  }

  function desenhar(fps) {
    const [numero, media, pior] = [caixa.querySelector('b'), ...caixa.querySelectorAll('p + p span')];
    numero.textContent = Math.round(fps);
    numero.style.color = cor(fps);
    media.textContent = 'média ' + Math.round((somaQuadros * 1000) / somaTempo);
    pior.textContent = 'pior ' + Math.round(Math.max(...lentos.map((l) => l[1]))) + ' ms';

    const tela = caixa.querySelector('canvas');
    const c = tela.getContext('2d');
    const passo = tela.width / COLUNAS;
    c.clearRect(0, 0, tela.width, tela.height);
    historico.forEach((f, i) => {
      const alto = Math.max(2, Math.min(1, f / teto) * tela.height);
      c.fillStyle = cor(f);
      c.fillRect((COLUNAS - historico.length + i) * passo, tela.height - alto, passo - 1, alto);
    });
  }

  function contar(agora) {
    quadro = requestAnimationFrame(contar);
    if (!ultimo) { ultimo = agora; inicio = agora; return; }
    const durou = agora - ultimo;
    ultimo = agora;
    // Aba escondida ou computador suspenso: não é um quadro lento
    if (durou > 2000) { inicio = agora; contados = 0; return; }
    contados += 1;
    lentos.push([agora, durou]);
    if (agora - inicio < JANELA) return;

    const tempo = agora - inicio;
    const fps = (contados * 1000) / tempo;
    somaQuadros += contados;
    somaTempo += tempo;
    contados = 0;
    inicio = agora;
    while (lentos.length && agora - lentos[0][0] > 5000) lentos.shift();
    // Um monitor de 144 Hz mostra mais de 60: o teto acompanha
    teto = Math.max(teto, TETOS.find((t) => fps <= t + 3) || Math.round(fps));
    historico.push(fps);
    if (historico.length > COLUNAS) historico.shift();
    desenhar(fps);
  }

  function alternar() {
    if (!caixa) criar();
    const abrir = !quadro;
    caixa.style.display = abrir ? '' : 'none';
    if (abrir) {
      zerar();
      quadro = requestAnimationFrame(contar);
    } else {
      cancelAnimationFrame(quadro);
      quadro = 0;
    }
  }

  document.addEventListener('keydown', (e) => {
    if (!e.ctrlKey || e.shiftKey || e.altKey || e.metaKey || e.key.toLowerCase() !== 'a') return;
    if (e.target.closest && e.target.closest('input, textarea, select, [contenteditable]')) return;
    e.preventDefault();
    if (!e.repeat) alternar();
  });
})();

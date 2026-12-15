// Homio Stones — sistema de interface: vitrine
//
// A fileira de ferramentas da seção "O que sua empresa pode alcançar"
// (#resultados): quinze fichas que passam de lado sozinhas, como um carrossel, em
// laço, devagar o bastante para ler (SEGUNDOS_POR_FICHA, abaixo). Não há setas
// nem botões: quem quer ler com calma põe o mouse em cima (ela para), e quem
// quer andar mais depressa arrasta.
//
//   - Anda sozinha só enquanto a seção está na tela e a aba está à vista.
//   - Para (suave) com o mouse em cima, com o foco do teclado nela e enquanto o
//     dedo está nela; depois de um toque, de arrastar ou de girar a roda para o
//     lado, espera 2,5 s antes de voltar a andar.
//   - Arrasta com o mouse ou com o dedo, com impulso. A página ainda rola para
//     baixo normalmente (touch-action: pan-y). As setas do teclado, com o foco
//     na fileira, passam uma ficha.
//   - O laço: as quinze fichas são copiadas ao fim (cópias aria-hidden, que o
//     leitor de tela não lê duas vezes), e a posição volta ao começo quando
//     passa de um jogo inteiro, sem se notar.
//   - Quando a fileira para, a posição é arredondada para um pixel inteiro: o
//     texto parado fica nítido.
//   - Sem JavaScript ou com "reduzir movimento", nada disto liga: a fileira
//     fica parada e rola de lado com a barra do navegador (css/style.css).
//   - Os desenhos se montam, um depois do outro, quando a seção aparece.
//
// O movimento é uma transformação (transform) do trilho inteiro, quadro a
// quadro, com velocidade que acelera e freia suave (nada muda de repente).

(() => {
  'use strict';

  const H = window.Homio;
  const vitrine = document.querySelector('.vitrine');
  const janela = vitrine && vitrine.querySelector('.fichas-janela');
  const trilho = janela && janela.querySelector('.fichas');
  if (!trilho || !H.mola) return;

  // Quanto tempo uma ficha leva para andar a própria largura. Quanto maior,
  // mais devagar. Onze segundos dão a quem lê (de 40 anos para cima, em letra
  // grande) tempo de ler o título e o texto de uma ficha antes de ela andar um
  // terço do caminho; com o mouse em cima, para de vez.
  const SEGUNDOS_POR_FICHA = 11;
  const ESPERA_DEPOIS_DE_MEXER = 2500; // ms parada depois de um toque, arrasto ou roda

  const originais = [...trilho.children];
  const total = originais.length;
  if (total < 2) return;

  /* ── Os desenhos se montam quando a seção aparece ────────────────── */

  const montar = (fichas) => fichas.forEach((f, i) => {
    f.style.setProperty('--vez', Math.min(i, 5));
    f.classList.add('vista');
  });

  // "Reduzir movimento" ou sem IntersectionObserver: nada anda, tudo à vista
  if (H.midia.reduzir.matches || !('IntersectionObserver' in window)) {
    montar(originais);
    return;
  }

  /* ── O laço: as fichas repetidas ao fim ──────────────────────────── */

  const copias = originais.map((f) => {
    const c = f.cloneNode(true);
    c.setAttribute('aria-hidden', 'true');
    c.setAttribute('data-clone', '');
    return c;
  });
  trilho.append(...copias);
  vitrine.classList.add('passa');

  /* ── Estado ──────────────────────────────────────────────────────── */

  let x = 0;           // quanto a fileira já andou, em px, de 0 até um jogo inteiro
  let v = 0;           // velocidade atual, px/s (muda suave até a velocidade alvo)
  let jogo = 1;        // a largura de um jogo de quinze fichas
  let passo = 1;       // a largura de uma ficha mais o vão
  let ultimo = 0;
  let quadro = 0;
  let emRepouso = false;
  let escrito = NaN;

  // O que pode parar o carrossel
  const para = {
    mouse: false,      // mouse em cima
    foco: false,       // foco do teclado na fileira
    dedo: false,       // dedo ou mouse segurando
    ate: 0,            // depois de mexer, espera até este instante
    fora: true,        // a seção não está na tela
    escondida: document.hidden,
  };
  let arrasto = null;

  const parado = (agora) => para.mouse || para.foco || para.dedo || agora < para.ate || para.fora || para.escondida;
  const volta = (valor) => ((valor % jogo) + jogo) % jogo;

  function medir() {
    // Pela tela, com as casas decimais: um arredondamento de meio pixel por
    // ficha viraria um tranco na hora de voltar ao começo
    const a = originais[0].getBoundingClientRect().left;
    jogo = copias[0].getBoundingClientRect().left - a;
    passo = jogo / total;
  }

  function escrever() {
    if (x === escrito) return;
    escrito = x;
    trilho.style.transform = `translate3d(${-x}px, 0, 0)`;
  }

  /* ── O laço de quadros ───────────────────────────────────────────── */

  function laco(agora) {
    quadro = 0;
    const dt = ultimo ? Math.min((agora - ultimo) / 1000, 0.05) : 0;
    ultimo = agora;

    if (!arrasto || !arrasto.andou) {
      const alvo = parado(agora) || H.midia.reduzir.matches ? 0 : passo / SEGUNDOS_POR_FICHA;
      // Freia depressa e volta a andar devagar: nada muda de repente
      v += (alvo - v) * (1 - Math.exp(-dt * (alvo === 0 ? 6 : 1.6)));
      if (alvo === 0 && Math.abs(v) < 0.4) {
        v = 0;
        if (!emRepouso && molaTeclado.parada) {
          emRepouso = true;
          x = volta(Math.round(x));
        }
      } else {
        emRepouso = false;
      }
      x = volta(x + v * dt);
    }
    escrever();

    // Fora da tela ou com a aba escondida, o laço dorme; quem volta o acorda
    if (!para.fora && !para.escondida) quadro = requestAnimationFrame(laco);
  }

  function acordar() {
    if (quadro || para.fora || para.escondida) return;
    ultimo = 0;
    quadro = requestAnimationFrame(laco);
  }

  /* ── Quem está na tela ───────────────────────────────────────────── */

  let montou = false;
  new IntersectionObserver((entradas) => {
    const e = entradas[entradas.length - 1];
    para.fora = !e.isIntersecting;
    if (e.isIntersecting && !montou) {
      montou = true;
      montar([...originais, ...copias]);
    }
    if (para.fora && quadro) { cancelAnimationFrame(quadro); quadro = 0; }
    acordar();
  }, { threshold: 0.15 }).observe(vitrine);

  document.addEventListener('visibilitychange', () => {
    para.escondida = document.hidden;
    if (para.escondida && quadro) { cancelAnimationFrame(quadro); quadro = 0; }
    acordar();
  });

  /* ── Mouse em cima e foco ────────────────────────────────────────── */

  const esperar = () => { para.ate = performance.now() + ESPERA_DEPOIS_DE_MEXER; };

  janela.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') para.mouse = true; });
  janela.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') { para.mouse = false; acordar(); } });
  janela.addEventListener('focus', () => { para.foco = true; });
  janela.addEventListener('blur', () => { para.foco = false; esperar(); acordar(); });

  /* ── Arrastar com o mouse ou com o dedo ──────────────────────────── */

  janela.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    arrasto = { id: e.pointerId, x0: e.clientX, de: x, andou: false, pontos: [{ x: e.clientX, t: e.timeStamp }], toque: e.pointerType !== 'mouse' };
    para.dedo = true;
  });

  janela.addEventListener('pointermove', (e) => {
    if (!arrasto || e.pointerId !== arrasto.id) return;
    const dx = e.clientX - arrasto.x0;
    if (!arrasto.andou) {
      if (Math.abs(dx) < 6) return;
      arrasto.andou = true;
      vitrine.classList.add('arrastando');
      if (!arrasto.toque) { try { janela.setPointerCapture(e.pointerId); } catch (erro) { /* sem captura: segue pelo que a janela recebe */ } }
    }
    x = volta(arrasto.de - dx);
    v = 0;
    emRepouso = false;
    arrasto.pontos.push({ x: e.clientX, t: e.timeStamp });
    if (arrasto.pontos.length > 6) arrasto.pontos.shift();
    escrever();
  });

  function largar(e) {
    if (!arrasto || e.pointerId !== arrasto.id) return;
    const { andou, pontos, toque } = arrasto;
    arrasto = null;
    para.dedo = false;
    vitrine.classList.remove('arrastando');
    if (andou && e.type === 'pointerup') {
      // Segue com o impulso da mão: x anda no sentido contrário ao do arrasto
      const a = pontos[0];
      const b = pontos[pontos.length - 1];
      const recente = b && e.timeStamp - b.t < 90 && b.t > a.t;
      v = recente ? H.limitar(-((b.x - a.x) / (b.t - a.t)) * 1000, -2600, 2600) : 0;
    }
    // O dedo espera um pouco antes de o carrossel voltar; o mouse volta ao sair de cima
    if (toque || andou) esperar();
    acordar();
  }
  janela.addEventListener('pointerup', largar);
  janela.addEventListener('pointercancel', largar);
  janela.addEventListener('lostpointercapture', largar);
  janela.addEventListener('dragstart', (e) => e.preventDefault());

  // Roda ou toque de dois dedos para o lado (no computador): anda a fileira
  janela.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; // para baixo, é a página que rola
    e.preventDefault();
    x = volta(x + e.deltaX);
    v = 0;
    emRepouso = false;
    esperar();
    escrever();
    acordar();
  }, { passive: false });

  /* ── Teclado: as setas passam uma ficha ──────────────────────────── */

  // A mola leva um deslocamento (que só cresce ou diminui, nunca volta a zero)
  // até o alvo; a cada quadro, a diferença para o quadro anterior é somada a x
  let anterior = 0;
  const molaTeclado = H.mola({
    rigidez: 110,
    amortecimento: 21,
    precisao: 0.3,
    aoMudar: (valor) => {
      x = volta(x + valor - anterior);
      anterior = valor;
      emRepouso = false;
      escrever();
    },
  });

  janela.addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    molaTeclado.ir(molaTeclado.alvo + (e.key === 'ArrowRight' ? passo : -passo));
    acordar();
  });

  /* ── Tamanho da janela ───────────────────────────────────────────── */

  // A ficha que se lia continua no mesmo ponto: x acompanha o tamanho da ficha
  new ResizeObserver(() => {
    const fichasAndadas = x / passo;
    medir();
    x = volta(fichasAndadas * passo);
    escrever();
  }).observe(janela);

  medir();
  escrever();

  // Para as sondas (scripts/sonda/vitrine.cjs): só leitura
  H.vitrine = {
    x: () => x,
    jogo: () => jogo,
    passo: () => passo,
    velocidade: () => v,
  };
})();

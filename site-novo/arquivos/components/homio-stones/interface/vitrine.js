// Gerado de interface/vitrine.js do repositório vdf (scripts/site-novo/gerar.cjs).
//
// Homio Stones — sistema de interface: vitrine
//
// A fileira de ferramentas da seção "O que sua empresa pode alcançar"
// (#resultados): quinze fichas que passam de lado sozinhas, como um carrossel, em
// laço, devagar o bastante para ler (SEGUNDOS_POR_FICHA, abaixo). Não há setas
// nem botões, e o mouse em cima não a para: só se mexe com ela quem a segura
// (ela para enquanto a mão a prende) ou a arrasta.
//
//   - Anda sozinha só enquanto a seção está na tela e a aba está à vista.
//   - Para (suave) com o foco do teclado nela e enquanto o dedo ou o mouse a
//     seguram (botão apertado); depois de um toque, de arrastar ou de girar a
//     roda para o lado, espera 1 s antes de voltar a andar. O mouse em cima,
//     sem apertar, não a para.
//   - Arrasta com o mouse ou com o dedo, com impulso. A página ainda rola para
//     baixo normalmente (touch-action: pan-y). As setas do teclado, com o foco
//     na fileira, passam uma ficha.
//   - O ciclo, sem cópias: são sempre as mesmas quinze fichas. A que some no
//     degradê da esquerda vai para o fim da fila, do lado direito, e volta a
//     entrar por lá. (Até 16/12/2026 a fileira era copiada ao fim: o dobro de
//     elementos e de desenhos, e o site pesava.)
//   - Quando a fileira para, a posição é arredondada para um pixel inteiro: o
//     texto parado fica nítido.
//   - Sem JavaScript ou com "reduzir movimento", nada disto liga: a fileira
//     fica parada e rola de lado com a barra do navegador (css/style.css).
//   - Os desenhos se montam, um depois do outro, quando a ficha entra na
//     janela: os que ninguém vê ainda não gastam nada.
//
// O movimento é uma transformação (transform) do trilho inteiro, com velocidade
// que acelera e freia suave (nada muda de repente), e tem dois modos:
//   - no laço, o JavaScript escreve a posição quadro a quadro: para acelerar,
//     frear, arrastar, girar a roda e usar as setas;
//   - no cruzeiro, já na velocidade certa, a fileira vira uma animação que a placa
//     de vídeo leva sozinha. O JavaScript só acorda quando uma ficha sai ou entra
//     (a cada cinco segundos, mais ou menos). É quase todo o tempo dela.
// Quem mexe na fileira chama acordar() ANTES de ler x: ela sai do cruzeiro e x
// volta a valer.

export default function vitrine(H) {
  const vitrine = H.achar('.vitrine');
  const janela = vitrine && vitrine.querySelector('.fichas-janela');
  const trilho = janela && janela.querySelector('.fichas');
  if (!trilho || !H.mola) return;

  // Quanto tempo uma ficha leva para andar a própria largura. Quanto maior,
  // mais devagar. Onze segundos dão a quem lê (de 40 anos para cima, em letra
  // grande) tempo de ler o título e o texto de uma ficha antes de ela andar um
  // terço do caminho.
  const SEGUNDOS_POR_FICHA = 11;
  const ESPERA_DEPOIS_DE_MEXER = 1000; // ms parada depois de um toque, arrasto ou roda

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

  vitrine.classList.add('passa');

  /* ── Estado ──────────────────────────────────────────────────────── */

  let x = 0;           // quanto a fileira já andou, em px, de 0 até um jogo inteiro
  let v = 0;           // velocidade atual, px/s (muda suave até a velocidade alvo)
  let jogo = 1;        // a largura de um jogo de quinze fichas
  let passo = 1;       // a largura de uma ficha mais o vão
  let canto = 0;       // o recuo da primeira ficha até a borda esquerda da janela
  let largura = 0;     // a largura da janela da fileira
  let ultimo = 0;
  let quadro = 0;
  let emRepouso = false;
  let escrito = NaN;

  // O que pode parar o carrossel
  const para = {
    foco: false,       // foco do teclado na fileira
    dedo: false,       // dedo ou mouse segurando
    ate: 0,            // depois de mexer, espera até este instante
    fora: true,        // a seção não está na tela
    escondida: document.hidden,
  };
  let arrasto = null;

  const parado = (agora) => para.foco || para.dedo || agora < para.ate || para.fora || para.escondida;
  const volta = (valor) => ((valor % jogo) + jogo) % jogo;

  /* ── O ciclo ─────────────────────────────────────────────────────── */

  const voltas = originais.map(() => 0); // quantos jogos cada ficha está à frente (ou atrás) do lugar dela
  let deslocado = 0;   // o tamanho do jogo usado no último deslocamento escrito
  let marcoEsquerdo = NaN;
  let marcoDireito = NaN;
  let montando = false; // a seção já apareceu: os desenhos podem se montar

  function medir() {
    // Pela tela, com as casas decimais: um arredondamento de meio pixel por
    // ficha viraria um tranco na hora de voltar ao começo. Desconta o
    // deslocamento de quem já foi para o fim da fila
    const lugar = (i) => originais[i].getBoundingClientRect().left - voltas[i] * deslocado;
    passo = (lugar(total - 1) - lugar(0)) / (total - 1);
    jogo = passo * total;
    canto = parseFloat(getComputedStyle(trilho).paddingLeft) || 0;
    largura = janela.clientWidth;
    marcoEsquerdo = NaN;
    marcoDireito = NaN;
    escrito = NaN;
  }

  // Cada ficha fica no primeiro lugar do ciclo que ainda não saiu pela esquerda.
  // Só depende de x: vale para andar, arrastar para os dois lados e as setas.
  // Roda quando uma ficha acaba de sair ou de entrar, e não a cada quadro.
  function ciclar() {
    const borda = x - canto; // onde está a borda esquerda da janela, na régua da fileira
    const esquerda = Math.floor(borda / passo);
    const direita = Math.floor((borda + largura) / passo);
    if (esquerda === marcoEsquerdo && direita === marcoDireito) return;
    marcoEsquerdo = esquerda;
    marcoDireito = direita;
    const mudouTamanho = deslocado !== jogo;
    deslocado = jogo;
    const entrando = [];
    originais.forEach((f, i) => {
      const n = Math.floor((borda - (i + 1) * passo) / jogo) + 1;
      if (n !== voltas[i] || (n && mudouTamanho)) {
        voltas[i] = n;
        f.style.transform = n ? `translateX(${n * jogo}px)` : '';
      }
      const lugar = i * passo + n * jogo - borda;
      if (montando && lugar < largura && !f.classList.contains('vista')) entrando.push([lugar, f]);
    });
    if (entrando.length) montar(entrando.sort((a, b) => a[0] - b[0]).map((e) => e[1]));
  }

  function escrever() {
    if (x === escrito) return;
    escrito = x;
    ciclar();
    trilho.style.transform = `translate3d(${-x}px, 0, 0)`;
  }

  /* ── O cruzeiro: a placa leva ────────────────────────────────────── */

  let cruzeiro = null;  // a animação em curso, ou null
  let partida = 0;      // o x em que ela começou
  let aviso = 0;

  // Onde a fileira está agora, também no meio do cruzeiro
  const ondeEsta = () => (cruzeiro ? Math.min(partida + (v * (cruzeiro.currentTime || 0)) / 1000, jogo) : x);

  function entrarEmCruzeiro() {
    partida = x;
    const falta = jogo - x;
    cruzeiro = trilho.animate(
      [{ transform: `translate3d(${-x}px, 0, 0)` }, { transform: `translate3d(${-jogo}px, 0, 0)` }],
      { duration: (falta / v) * 1000, easing: 'linear', fill: 'forwards' }
    );
    // Fim do ciclo: recomeça do zero, no mesmo quadro em que as fichas voltam ao lugar
    cruzeiro.onfinish = () => {
      const velho = cruzeiro;
      x = 0;
      escrito = NaN;
      escrever();
      entrarEmCruzeiro();
      velho.cancel();
    };
    vigiar();
  }

  // Dorme até a próxima ficha sair pela esquerda ou entrar pela direita
  function vigiar() {
    H.desistir(aviso);
    const borda = ondeEsta() - canto;
    const ate = (valor) => (Math.floor(valor / passo) + 1) * passo - valor;
    const px = Math.min(ate(borda), ate(borda + largura));
    aviso = H.depois(() => {
      if (!cruzeiro) return;
      x = ondeEsta();
      ciclar();
      vigiar();
    }, (px / v) * 1000 + 30);
  }

  function sairDoCruzeiro() {
    if (!cruzeiro) return;
    H.desistir(aviso);
    x = volta(ondeEsta());
    const velho = cruzeiro;
    cruzeiro = null;
    velho.onfinish = null;
    escrito = NaN;
    escrever();
    velho.cancel();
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
      // Chegou na velocidade: daqui em diante a placa leva
      if (alvo > 0 && Math.abs(alvo - v) < alvo * 0.01 && molaTeclado.parada) {
        v = alvo;
        escrever();
        entrarEmCruzeiro();
        return;
      }
    }
    escrever();

    // Fora da tela ou com a aba escondida, o laço dorme; quem volta o acorda
    if (!para.fora && !para.escondida) quadro = H.noQuadro(laco);
  }

  function acordar() {
    sairDoCruzeiro();
    if (quadro || para.fora || para.escondida) return;
    ultimo = 0;
    quadro = H.noQuadro(laco);
  }

  /* ── Quem está na tela ───────────────────────────────────────────── */

  H.observar(new IntersectionObserver((entradas) => {
    const e = entradas[entradas.length - 1];
    para.fora = !e.isIntersecting;
    if (e.isIntersecting && !montando) {
      montando = true;
      marcoEsquerdo = NaN; // refaz a conta: monta as que já estão à vista
      escrito = NaN;
    }
    if (para.fora && quadro) { H.semQuadro(quadro); quadro = 0; }
    if (para.fora || !cruzeiro) acordar();
  }, { threshold: 0.15 })).observe(vitrine);

  H.escutar(document, 'visibilitychange', () => {
    para.escondida = document.hidden;
    if (para.escondida && quadro) { H.semQuadro(quadro); quadro = 0; }
    acordar();
  });

  /* ── Foco ────────────────────────────────────────────────────────── */

  const esperar = () => { para.ate = performance.now() + ESPERA_DEPOIS_DE_MEXER; };

  // Só o foco de quem usa o teclado a para. Apertar com o mouse ou com o dedo
  // também dá foco à fileira (ela aceita foco), e ela ficaria parada depois de
  // soltar, até se clicar em outro lugar
  const focoDoTeclado = () => { try { return janela.matches(':focus-visible'); } catch (erro) { return true; } };
  H.escutar(janela, 'focus', () => { para.foco = focoDoTeclado(); if (para.foco) acordar(); });
  H.escutar(janela, 'blur', () => {
    if (!para.foco) return; // só perdeu o foco que o mouse deu: nada a retomar
    para.foco = false;
    esperar();
    acordar();
  });

  /* ── Arrastar com o mouse ou com o dedo ──────────────────────────── */

  H.escutar(janela, 'pointerdown', (e) => {
    if (e.button !== 0) return;
    acordar();
    arrasto = { id: e.pointerId, x0: e.clientX, de: x, andou: false, pontos: [{ x: e.clientX, t: e.timeStamp }], toque: e.pointerType !== 'mouse' };
    para.dedo = true;
    para.foco = false; // apertou: manda o mouse ou o dedo, não o foco que o teclado deixou
  });

  H.escutar(janela, 'pointermove', (e) => {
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
    // Depois de um toque ou de um arrasto, espera um pouco antes de voltar a andar; um clique de mouse sem mover não espera
    if (toque || andou) esperar();
    acordar();
  }
  H.escutar(janela, 'pointerup', largar);
  H.escutar(janela, 'pointercancel', largar);
  H.escutar(janela, 'lostpointercapture', largar);
  H.escutar(janela, 'dragstart', (e) => e.preventDefault());

  // Procurar uma palavra na página (Ctrl+F) rola a janela por dentro até a ficha
  // achada: essa rolagem vira posição do carrossel, para ele não ficar torto
  H.escutar(janela, 'scroll', () => {
    if (!janela.scrollLeft) return;
    acordar();
    x = volta(x + janela.scrollLeft);
    janela.scrollLeft = 0;
    v = 0;
    emRepouso = false;
    esperar();
    escrever();
  });

  // Roda ou toque de dois dedos para o lado (no computador): anda a fileira
  H.escutar(janela, 'wheel', (e) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; // para baixo, é a página que rola
    e.preventDefault();
    acordar();
    x = volta(x + e.deltaX);
    v = 0;
    emRepouso = false;
    esperar();
    escrever();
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

  H.escutar(janela, 'keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    para.foco = true; // as setas são do teclado: a fileira espera quieta enquanto se lê
    acordar();
    molaTeclado.ir(molaTeclado.alvo + (e.key === 'ArrowRight' ? passo : -passo));
  });

  /* ── Tamanho da janela ───────────────────────────────────────────── */

  // A ficha que se lia continua no mesmo ponto: x acompanha o tamanho da ficha
  H.observar(new ResizeObserver(() => {
    acordar();
    const fichasAndadas = x / passo;
    medir();
    x = volta(fichasAndadas * passo);
    escrever();
  })).observe(janela);

  // Ligou "reduzir movimento" com a página aberta: o laço freia a fileira
  H.escutar(H.midia.reduzir, 'change', acordar);

  medir();
  escrever();

  // Ao desligar, a fileira volta a ser a que rola com a barra do navegador
  H.aoSair(() => {
    sairDoCruzeiro();
    trilho.style.transform = '';
    originais.forEach((ficha) => { ficha.style.transform = ''; });
    vitrine.classList.remove('passa', 'arrastando');
  });

  // Para as sondas (scripts/sonda/vitrine.cjs): só leitura
  H.vitrine = {
    x: ondeEsta,
    cruzeiro: () => !!cruzeiro,
    jogo: () => jogo,
    passo: () => passo,
    velocidade: () => v,
  };
}

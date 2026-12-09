// Homio Stones — sistema de interface: cena da rolagem
//
// O que acompanha a rolagem, tudo no mesmo quadro (leituras antes, escritas depois):
//   - o cabeçalho embaça o que passa por baixo ao descer (classe "rolou");
//   - o botão de voltar ao topo aparece depois do hero, com um anel em volta
//     que mostra quanto da página já foi lido (--lido, de 0 a 1);
//   - as manchas de luz do fundo sobem devagar;
//   - o título do hero sobe mais devagar que a página, encolhe um pouco e se apaga;
//   - no trilho da Solução, uma pedra desce pela linha conforme a leitura,
//     puxada por mola (interface/fisica.js): a linha enche atrás dela, ela
//     estica quando a rolagem é rápida e balança um pouco ao parar. Cada passo
//     acende quando a pedra chega nele; no último, um anel se abre.

(() => {
  'use strict';

  const H = window.Homio;
  const raiz = document.documentElement;
  const header = document.querySelector('.header');
  const hero = document.querySelector('.hero');
  const heroConteudo = document.querySelector('.hero__inner');
  const heroRolar = document.querySelector('.hero__rolar');
  const trilho = document.querySelector('.trilho');
  const passos = trilho ? [...trilho.querySelectorAll('.trilho__passos > li')] : [];
  const brilho = document.querySelector('.fundo-brilho');
  const botaoTopo = document.querySelector('.topo');

  let ultimoHero = -1;

  /* ── Trilho da Solução: a pedra, a linha e os passos seguem uma mola ── */

  // A linha vai do centro do primeiro passo (14 px abaixo do topo dele) ao
  // centro do último. --curso é o comprimento dela; marcos, onde cada passo
  // fica nela (0 a 1).
  const CENTRO_DO_PASSO = 14;
  let marcos = passos.map(() => Infinity);
  let chegou = false;
  let andando = false;

  function pintarTrilho(v, velocidade) {
    const p = H.limitar(v, 0, 1);
    trilho.style.setProperty('--progresso', p.toFixed(4));
    // Rápido estica a pedra no sentido do movimento; parada, ela volta a ser redonda
    trilho.style.setProperty('--estica', H.limitar(Math.abs(velocidade || 0) * 0.35, 0, 0.9).toFixed(3));
    passos.forEach((li, i) => li.classList.toggle('ativo', v >= marcos[i] - 0.001));
    const agoraAndando = v > 0.002;
    if (agoraAndando !== andando) {
      andando = agoraAndando;
      trilho.classList.toggle('andando', andando);
    }
    const agoraChegou = v >= 0.995;
    if (agoraChegou !== chegou) {
      chegou = agoraChegou;
      trilho.classList.toggle('chegou', chegou);
    }
  }

  const mola = trilho && H.mola
    ? H.mola({ valor: -0.04, rigidez: 120, amortecimento: 17, precisao: 0.0004, aoMudar: pintarTrilho })
    : null;

  /* ── A cada quadro de rolagem ── */

  function ler() {
    const y = window.scrollY;
    const alturaTela = window.innerHeight;
    const m = {
      y,
      alturaTela,
      lido: H.limitar(y / Math.max(1, raiz.scrollHeight - alturaTela), 0, 1),
      alturaHero: hero ? hero.offsetHeight : 1,
    };
    if (trilho && passos.length) {
      const curso = Math.max(1, passos[passos.length - 1].offsetTop);
      const inicio = trilho.getBoundingClientRect().top + CENTRO_DO_PASSO;
      m.curso = curso;
      m.marcos = passos.map((li) => li.offsetTop / curso);
      // A pedra acompanha a altura de 62% da tela. Antes do trilho o alvo fica um
      // pouco abaixo de 0: assim o primeiro passo (marco 0) só acende quando ela chega
      m.trilhoAlvo = H.limitar((alturaTela * 0.62 - inicio) / curso, -0.04, 1);
    }
    return m;
  }

  function escrever(m) {
    if (header) header.classList.toggle('rolou', m.y > 8);
    if (brilho) brilho.style.setProperty('--rolagem', m.lido.toFixed(4));
    if (botaoTopo) {
      botaoTopo.classList.toggle('mostrar', m.y > m.alturaTela * 0.9);
      botaoTopo.style.setProperty('--lido', m.lido.toFixed(4));
    }

    // Hero: o título sobe mais devagar que a página, encolhe um pouco e se apaga
    if (heroConteudo && !H.midia.reduzir.matches) {
      const p = H.limitar(m.y / (m.alturaHero * 0.85), 0, 1);
      if (p !== ultimoHero) {
        ultimoHero = p;
        heroConteudo.style.transform = p
          ? `translate3d(0, ${(m.y * 0.35).toFixed(1)}px, 0) scale(${(1 - p * 0.06).toFixed(4)})`
          : '';
        heroConteudo.style.opacity = p ? (1 - p).toFixed(3) : '';
      }
    }
    if (heroRolar) {
      const opacidade = H.limitar(1 - m.y / 160, 0, 1);
      heroRolar.style.opacity = opacidade.toFixed(3);
      // Apagado de vez, sai também do caminho do teclado e do mouse
      heroRolar.style.visibility = opacidade === 0 ? 'hidden' : '';
    }

    // Trilho: a mola leva a pedra até a altura da leitura
    if (trilho && m.marcos) {
      trilho.style.setProperty('--curso', m.curso + 'px');
      marcos = m.marcos;
      if (mola) {
        mola.ir(m.trilhoAlvo);
        // Parada (alvo igual, ou "reduzir movimento"): repinta, pois os marcos
        // podem ter mudado com a janela
        if (mola.parada) pintarTrilho(mola.valor, 0);
      } else {
        pintarTrilho(m.trilhoAlvo, 0);
      }
    }
  }

  H.quadro.registrar({ ler, escrever });

  if (botaoTopo) {
    botaoTopo.addEventListener('click', () => H.irPara(document.getElementById('topo') || document.body));
  }
})();

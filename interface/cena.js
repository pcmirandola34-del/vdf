// Homio Stones — sistema de interface: cena da rolagem
//
// O que acompanha a rolagem, tudo no mesmo quadro (leituras antes, escritas depois):
//   - o cabeçalho embaça o que passa por baixo ao descer (classe "rolou");
//   - o botão de voltar ao topo aparece depois do topo, com um anel em volta
//     que mostra quanto da página já foi lido (--lido, de 0 a 1);
//   - as manchas de luz do fundo sobem devagar;
//   - no topo, o bundle sobe um pouco mais depressa que a página
//     (--hero-rolagem, de 0 a 1, usado no CSS).

(() => {
  'use strict';

  const H = window.Homio;
  const raiz = document.documentElement;
  const header = document.querySelector('.header');
  const hero = document.querySelector('.hero');
  const brilho = document.querySelector('.fundo-brilho');
  const botaoTopo = document.querySelector('.topo');

  let ultimoHero = -1;

  /* ── A cada quadro de rolagem ── */

  function ler() {
    const y = window.scrollY;
    const alturaTela = window.innerHeight;
    return {
      y,
      alturaTela,
      lido: H.limitar(y / Math.max(1, raiz.scrollHeight - alturaTela), 0, 1),
      alturaHero: hero ? hero.offsetHeight : 1,
    };
  }

  function escrever(m) {
    if (header) header.classList.toggle('rolou', m.y > 8);
    if (brilho) brilho.style.setProperty('--rolagem', m.lido.toFixed(4));
    if (botaoTopo) {
      botaoTopo.classList.toggle('mostrar', m.y > m.alturaTela * 0.9);
      botaoTopo.style.setProperty('--lido', m.lido.toFixed(4));
    }

    // Topo: quanto dele já saiu da tela. O bundle usa no CSS para andar numa
    // velocidade diferente da página (paralaxe).
    if (hero && !H.midia.reduzir.matches) {
      const p = H.limitar(m.y / Math.max(1, m.alturaHero), 0, 1);
      if (p !== ultimoHero) {
        ultimoHero = p;
        hero.style.setProperty('--hero-rolagem', p.toFixed(4));
      }
    }
  }

  H.quadro.registrar({ ler, escrever });

  if (botaoTopo) {
    botaoTopo.addEventListener('click', () => H.irPara(document.getElementById('topo') || document.body));
  }
})();

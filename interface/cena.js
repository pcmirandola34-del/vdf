// Homio Stones — sistema de interface: cena da rolagem
//
// O que acompanha a rolagem, tudo no mesmo quadro (leituras antes, escritas depois):
//   - o cabeçalho embaça o que passa por baixo ao descer (classe "rolou");
//   - o cabeçalho troca de cores conforme o que está por baixo dele: sobre um
//     bloco escuro (class="cena-escura": o topo, o case, o cartão de agendar)
//     fica com as cores do tema escuro; sobre uma seção clara, com as do tema
//     da página. Aqui só entra e sai a classe "cena-escura" da barra; a troca
//     em si é uma transição de cor, no CSS (.header, em css/style.css).
//     Numa faixa de borda a borda (o topo, o case), vale o que está atrás da
//     linha do meio da barra. Num cartão (o de agendar, que tem margem dos
//     lados), a barra só escurece quando está inteira em cima dele, e leva
//     também a classe "cena-cartao": o véu escuro fica só na largura do
//     cartão, senão sobrava uma faixa cinza sobre as margens claras da página;
//   - o botão de voltar ao topo aparece depois do topo, com um anel em volta
//     que mostra quanto da página já foi lido (--lido, de 0 a 1);
//   - as manchas de luz do fundo sobem devagar;
//   - no topo, a foto de pedra fica para trás e o bundle sobe um pouco mais
//     depressa que a página (--hero-rolagem, de 0 a 1, usado no CSS).
// E, fora da rolagem: a foto do topo acende quando termina de chegar.

(() => {
  'use strict';

  const H = window.Homio;
  const raiz = document.documentElement;
  const header = document.querySelector('.header');
  const hero = document.querySelector('.hero');
  const foto = document.querySelector('.hero__foto');
  const brilho = document.querySelector('.fundo-brilho');
  const botaoTopo = document.querySelector('.topo');
  // Os blocos escuros da página (o cabeçalho também leva a classe, mas não conta)
  const cenas = [...document.querySelectorAll('main .cena-escura')];

  let ultimoHero = -1;

  /* ── Foto do topo: acende quando chega ── */

  if (foto) {
    const acender = () => foto.classList.add('carregada');
    // Já estava guardada no navegador: aparece junto com a página
    if (foto.complete) {
      acender();
    } else {
      foto.addEventListener('load', acender, { once: true });
      foto.addEventListener('error', acender, { once: true });
    }
  }

  /* ── A cada quadro de rolagem ── */

  function ler() {
    const y = window.scrollY;
    const alturaTela = window.innerHeight;
    const m = {
      y,
      alturaTela,
      lido: H.limitar(y / Math.max(1, raiz.scrollHeight - alturaTela), 0, 1),
      alturaHero: hero ? hero.offsetHeight : 1,
      sobreEscuro: false,
      sobreCartao: false,
    };
    if (header) {
      const barra = header.getBoundingClientRect();
      const linha = barra.top + barra.height / 2;
      const larguraDaJanela = raiz.clientWidth;
      for (const cena of cenas) {
        const r = cena.getBoundingClientRect();
        // Só interessa o bloco que está atrás da barra agora
        if (r.height <= 0 || r.bottom <= barra.top || r.top >= barra.bottom) continue;
        if (r.left <= 0.5 && r.right >= larguraDaJanela - 0.5) {
          // Faixa de borda a borda: vale o que está atrás da linha do meio da barra
          m.sobreEscuro = r.top <= linha && r.bottom > linha;
        } else {
          // Cartão: só com a barra inteira em cima dele, e depois dos cantos
          // redondos (ali ainda aparece a página clara em volta)
          const raio = parseFloat(getComputedStyle(cena).borderTopLeftRadius) || 0;
          m.sobreEscuro = r.top + raio <= barra.top && r.bottom - raio >= barra.bottom;
          m.sobreCartao = m.sobreEscuro;
        }
        if (m.sobreEscuro) break;
      }
    }
    return m;
  }

  function escrever(m) {
    if (header) {
      header.classList.toggle('rolou', m.y > 8);
      header.classList.toggle('cena-escura', m.sobreEscuro);
      header.classList.toggle('cena-cartao', m.sobreCartao);
    }
    if (brilho) brilho.style.setProperty('--rolagem', m.lido.toFixed(4));
    if (botaoTopo) {
      botaoTopo.classList.toggle('mostrar', m.y > m.alturaTela * 0.9);
      botaoTopo.style.setProperty('--lido', m.lido.toFixed(4));
    }

    // Topo: quanto dele já saiu da tela. A foto e o bundle usam no CSS para
    // andar em velocidades diferentes da página (paralaxe).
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

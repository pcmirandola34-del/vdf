// Homio Stones — sistema de interface: cena da rolagem
//
// O que acompanha a rolagem, tudo no mesmo quadro (leituras antes, escritas depois):
//   - o cabeçalho vira vidro fosco ao descer (classe "rolou");
//   - a barra fina no pé do cabeçalho mostra quanto da página já foi lido;
//   - as manchas de luz do fundo sobem devagar;
//   - o título do hero sobe mais devagar que a página, encolhe um pouco e se apaga;
//   - a linha do trilho (Solução) enche e os passos alcançados acendem;
//   - o botão de voltar ao topo aparece depois do hero.

(() => {
  'use strict';

  const H = window.Homio;
  const raiz = document.documentElement;
  const header = document.querySelector('.header');
  const barraLeitura = document.querySelector('.header__progresso');
  const hero = document.querySelector('.hero');
  const heroConteudo = document.querySelector('.hero__inner');
  const heroRolar = document.querySelector('.hero__rolar');
  const trilho = document.querySelector('.trilho');
  const passos = trilho ? [...trilho.children] : [];
  const brilho = document.querySelector('.fundo-brilho');
  const botaoTopo = document.querySelector('.topo');

  let ultimoHero = -1;

  function ler() {
    const y = window.scrollY;
    const alturaTela = window.innerHeight;
    const m = {
      y,
      alturaTela,
      lido: H.limitar(y / Math.max(1, raiz.scrollHeight - alturaTela), 0, 1),
      alturaHero: hero ? hero.offsetHeight : 1,
      trilhoLido: 0,
      linhaTrilho: alturaTela * 0.62,
      topoPassos: [],
    };
    if (trilho) {
      const r = trilho.getBoundingClientRect();
      const inicio = r.top + 20;
      const fim = r.bottom - 20;
      m.trilhoLido = H.limitar((m.linhaTrilho - inicio) / Math.max(1, fim - inicio), 0, 1);
      m.topoPassos = passos.map((li) => li.getBoundingClientRect().top);
    }
    return m;
  }

  function escrever(m) {
    if (header) header.classList.toggle('rolou', m.y > 8);
    if (barraLeitura) barraLeitura.style.transform = `scaleX(${m.lido.toFixed(4)})`;
    if (brilho) brilho.style.setProperty('--rolagem', m.lido.toFixed(4));
    if (botaoTopo) botaoTopo.classList.toggle('mostrar', m.y > m.alturaTela * 0.9);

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

    // Trilho da Solução: a linha enche e os passos alcançados acendem
    if (trilho) {
      trilho.style.setProperty('--progresso', m.trilhoLido.toFixed(4));
      passos.forEach((li, i) => li.classList.toggle('ativo', m.topoPassos[i] + 14 <= m.linhaTrilho));
    }
  }

  H.quadro.registrar({ ler, escrever });

  if (botaoTopo) {
    botaoTopo.addEventListener('click', () => H.irPara(document.getElementById('topo') || document.body));
  }
})();

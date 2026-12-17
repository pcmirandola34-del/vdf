// Gerado de interface/cena.js do repositório vdf (scripts/site-novo/gerar.cjs).
//
// Homio Stones — sistema de interface: cena da rolagem
//
// O que acompanha a rolagem, tudo no mesmo quadro (leituras antes, escritas depois):
//   - o botão de voltar ao topo aparece depois do topo, com um anel em volta
//     que mostra quanto da página já foi lido (--lido, de 0 a 1);
//   - as manchas de luz do fundo sobem devagar;
//   - no topo, o bundle sobe um pouco mais depressa que a página
//     (--hero-rolagem, de 0 a 1, usado no CSS).

export default function cena(H) {
  const pagina = document.documentElement;
  const hero = H.achar('.hero');
  const brilho = H.achar('.fundo-brilho');
  const botaoTopo = H.achar('.topo');
  const bundle = H.achar('.bundle');

  // Escreve uma variável só quando ela muda. As casas decimais são as que se
  // enxergam: um passo a menos que isso não move nada na tela e custaria um
  // redesenho por quadro de rolagem
  const escritas = {};
  function variavel(el, nome, valor, casas) {
    const texto = valor.toFixed(casas);
    if (!el || escritas[nome] === texto) return;
    escritas[nome] = texto;
    el.style.setProperty(nome, texto);
  }

  /* ── A cada quadro de rolagem ── */

  function ler() {
    const y = window.scrollY;
    const alturaTela = window.innerHeight;
    return {
      y,
      alturaTela,
      lido: H.limitar(y / Math.max(1, pagina.scrollHeight - alturaTela), 0, 1),
      alturaHero: hero ? hero.offsetHeight : 1,
    };
  }

  function escrever(m) {
    variavel(brilho, '--rolagem', m.lido, 2);
    if (botaoTopo) {
      botaoTopo.classList.toggle('mostrar', m.y > m.alturaTela * 0.9);
      variavel(botaoTopo, '--lido', m.lido, 3);
    }

    // Topo: quanto dele já saiu da tela. O bundle usa no CSS para andar numa
    // velocidade diferente da página (paralaxe).
    if (hero && !H.midia.reduzir.matches) {
      variavel(bundle, '--hero-rolagem', H.limitar(m.y / Math.max(1, m.alturaHero), 0, 1), 4);
    }
  }

  H.quadro.registrar({ ler, escrever });

  if (botaoTopo && hero) H.escutar(botaoTopo, 'click', () => H.irPara(hero));
}

// Gerado de interface/cena.js do repositório vdf (scripts/site-novo/gerar.cjs).
//
// Homio Stones — sistema de interface: cena da rolagem
//
// O que acompanha a rolagem, tudo no mesmo quadro (leituras antes, escritas depois):
//   - o índice da página troca de cores conforme o que está por baixo dele: sobre
//     um bloco escuro (class="cena-escura": o case, o cartão de agendar) fica com
//     as cores escuras; sobre uma seção clara, com as da página. Vale o que está
//     atrás da linha do meio dele. Aqui só entra e sai a classe "cena-escura"; a
//     troca em si é uma transição de cor, no CSS (.indice, em css/style.css);
//   - chegando ao cartão de agendar, o índice se recolhe (classe "recolhido"):
//     nada por cima da chamada final. Subindo a página, ele volta;
//   - o botão de voltar ao topo aparece depois do topo, com um anel em volta
//     que mostra quanto da página já foi lido (--lido, de 0 a 1);
//   - as manchas de luz do fundo sobem devagar;
//   - no topo, o bundle sobe um pouco mais depressa que a página
//     (--hero-rolagem, de 0 a 1, usado no CSS).

export default function cena(H) {
  const pagina = document.documentElement;
  const indice = H.achar('.indice');
  const hero = H.achar('.hero');
  const brilho = H.achar('.fundo-brilho');
  const botaoTopo = H.achar('.topo');
  const bundle = H.achar('.bundle');
  const agenda = H.achar('.agende');
  // Os blocos escuros da página (o índice também leva a classe, mas não conta)
  const cenas = H.acharTodos('main .cena-escura').filter((el) => el !== indice);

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
    const m = {
      y,
      alturaTela,
      lido: H.limitar(y / Math.max(1, pagina.scrollHeight - alturaTela), 0, 1),
      alturaHero: hero ? hero.offsetHeight : 1,
      sobreEscuro: false,
      naAgenda: false,
    };
    if (indice) {
      // Onde o índice nasce, a linha do meio dele É a virada do topo para a
      // Plataforma: a folga de 1 px o deixa claro ali, parado entre as duas
      const r = indice.getBoundingClientRect();
      const linha = r.top + r.height / 2;
      m.sobreEscuro = cenas.some((cena) => {
        const c = cena.getBoundingClientRect();
        return c.top < linha - 1 && c.bottom > linha + 1;
      });
      // Conta fixa, e não a caixa do índice: ao se recolher ele sobe 12 px, e a
      // própria subida o traria de volta
      m.naAgenda = !!agenda && agenda.getBoundingClientRect().top < H.fixo() + indice.offsetHeight;
    }
    return m;
  }

  function escrever(m) {
    if (indice) {
      indice.classList.toggle('cena-escura', m.sobreEscuro);
      indice.classList.toggle('recolhido', m.naAgenda);
    }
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

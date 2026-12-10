// Homio Stones — sistema de interface: benefícios
//
// Os seis benefícios ficam dentro de uma moldura (.quadro). Clicar num deles
// abre o benefício dentro da própria moldura, que não muda de tamanho: os
// outros somem, o quadradinho roxo do ícone voa do lugar dele até o alto do
// painel e cresce, puxado por uma mola (interface/fisica.js), o ícone se
// desenha de novo e, ao fundo, o mesmo desenho aparece grande e bem claro.
// O botão de fechar ou a tecla Esc devolvem tudo ao lugar.
//
// O painel ainda não tem os detalhes de cada benefício: mostra só o ícone, o
// título e a linha que já existem. Quando os detalhes chegarem, entram nele.
//
//   - Sem JavaScript, a lista continua como estava: seis itens parados.
//   - Os botões e o painel são criados aqui; o HTML só tem a moldura e a lista.
//   - As medidas do voo vêm do layout (offsetLeft/Top), não da tela: não contam
//     o hover nem a entrada do item (ver "Armadilhas" no ENTREGA.md).
//   - Com "reduzir movimento", abre e fecha direto, sem voo.

(() => {
  'use strict';

  const H = window.Homio;
  const quadro = document.querySelector('.quadro');
  const lista = quadro && quadro.querySelector('.beneficios');
  if (!quadro || !lista || !H.mola) return;
  const header = document.querySelector('.header');
  const itens = [...lista.children];

  /* ── O painel, criado uma vez e reaproveitado ── */

  const painel = document.createElement('div');
  painel.className = 'quadro__painel';
  painel.id = 'beneficio-aberto';
  painel.hidden = true;
  painel.tabIndex = -1;
  painel.setAttribute('role', 'region');
  painel.setAttribute('aria-labelledby', 'beneficio-aberto-titulo');
  painel.innerHTML =
    '<span class="quadro__marca" aria-hidden="true"></span>' +
    '<span class="beneficios__icone quadro__icone" aria-hidden="true"></span>' +
    '<h3 class="quadro__titulo" id="beneficio-aberto-titulo"></h3>' +
    '<p class="quadro__linha"></p>' +
    '<button type="button" class="quadro__fechar" aria-label="Fechar e voltar aos benefícios">' +
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg></button>';
  quadro.append(painel);

  const marca = painel.querySelector('.quadro__marca');
  const icone = painel.querySelector('.quadro__icone');
  const titulo = painel.querySelector('.quadro__titulo');
  const linha = painel.querySelector('.quadro__linha');
  const fecharBotao = painel.querySelector('.quadro__fechar');

  /* ── Cada item ganha um botão que cobre o cartão inteiro ── */

  const botoes = itens.map((li, i) => {
    const h3 = li.querySelector('h3');
    const botao = document.createElement('button');
    botao.type = 'button';
    botao.className = 'beneficios__abrir';
    botao.setAttribute('aria-expanded', 'false');
    botao.setAttribute('aria-controls', painel.id);
    botao.append(...h3.childNodes);
    h3.append(botao);
    // Sinal discreto de que o item abre (em tela de toque não existe hover)
    const mais = document.createElement('span');
    mais.className = 'beneficios__mais';
    mais.setAttribute('aria-hidden', 'true');
    mais.innerHTML = '<svg viewBox="0 0 12 12"><path d="M6 1.5v9M1.5 6h9" /></svg>';
    li.append(mais);
    botao.addEventListener('click', () => abrir(i));
    return botao;
  });

  /* ── O voo do ícone ── */

  // Lugar do elemento dentro da moldura, pelo layout
  function lugarNoQuadro(el) {
    let x = 0;
    let y = 0;
    for (let n = el; n && n !== quadro; n = n.offsetParent) {
      x += n.offsetLeft;
      y += n.offsetTop;
    }
    return { x, y };
  }

  // De onde o ícone sai (o quadradinho do item), em relação ao lugar dele no painel
  const voo = { dx: 0, dy: 0, k: 1 };
  function medirVoo(li) {
    const origem = li.querySelector('.beneficios__icone');
    const de = lugarNoQuadro(origem);
    const para = lugarNoQuadro(icone);
    voo.dx = de.x - para.x;
    voo.dy = de.y - para.y;
    voo.k = origem.offsetWidth / Math.max(1, icone.offsetWidth);
  }

  let estado = 'fechado'; // 'aberto' | 'fechando'
  let aberto = -1;

  // v = 1: no lugar do item; v = 0: no lugar do painel
  function pintar(v) {
    icone.style.transform = v
      ? `translate(${(voo.dx * v).toFixed(1)}px, ${(voo.dy * v).toFixed(1)}px) scale(${(1 + (voo.k - 1) * v).toFixed(4)})`
      : '';
    if (estado === 'fechando' && v === 1) terminarDeFechar();
  }

  // Pouco atrito: o ícone passa um tantinho do ponto e se acomoda
  const mola = H.mola({ valor: 0, rigidez: 190, amortecimento: 21, precisao: 0.001, aoMudar: pintar });

  /* ── Rolagem: o que abriu ou fechou fica à vista ── */

  const topoUtil = () => (header ? header.offsetHeight : 0) + 16;
  function rolarPara(y) {
    window.scrollTo({ top: Math.max(0, y), behavior: H.midia.reduzir.matches ? 'auto' : 'smooth' });
  }
  // Ao abrir: o alto da moldura, onde o painel mostra o conteúdo (no celular a
  // moldura é mais alta que a tela, e o item tocado pode estar lá embaixo)
  function mostrarPainel() {
    const r = quadro.getBoundingClientRect();
    const fimDoTexto = Math.min(r.height, linha.offsetTop + linha.offsetHeight + 24);
    if (r.top < topoUtil() || r.top + fimDoTexto > window.innerHeight) rolarPara(window.scrollY + r.top - topoUtil());
  }
  function mostrarItem(li) {
    const r = li.getBoundingClientRect();
    if (r.top < topoUtil() || r.bottom > window.innerHeight) {
      rolarPara(window.scrollY + r.top - (window.innerHeight - r.height) / 2);
    }
  }

  /* ── Abrir e fechar ── */

  function abrir(i) {
    if (estado === 'fechando') terminarDeFechar();
    if (estado !== 'fechado') return;
    const li = itens[i];
    const desenho = li.querySelector('.beneficios__icone svg');
    estado = 'aberto';
    aberto = i;

    icone.replaceChildren(desenho.cloneNode(true));
    marca.replaceChildren(desenho.cloneNode(true));
    titulo.textContent = botoes[i].textContent.trim();
    linha.textContent = li.querySelector('p').textContent.trim();

    painel.hidden = false;
    medirVoo(li);
    mola.saltar(1);
    pintar(1);
    void painel.offsetWidth; // o navegador assume este ponto como partida

    li.classList.add('voando');
    quadro.classList.add('aberto');
    lista.inert = true;
    botoes[i].setAttribute('aria-expanded', 'true');
    mola.ir(0);
    painel.focus({ preventScroll: true });
    mostrarPainel();
  }

  function fechar() {
    if (estado !== 'aberto') return;
    const li = itens[aberto];
    estado = 'fechando';
    medirVoo(li); // a janela pode ter mudado de tamanho com o painel aberto
    quadro.classList.remove('aberto');
    quadro.classList.add('fechando');
    lista.inert = false;
    botoes[aberto].setAttribute('aria-expanded', 'false');
    botoes[aberto].focus({ preventScroll: true });
    mostrarItem(li);
    mola.ir(1);
    if (mola.parada) terminarDeFechar();
  }

  // O ícone chegou de volta ao item: o painel sai de cena
  function terminarDeFechar() {
    if (estado !== 'fechando') return;
    estado = 'fechado';
    itens[aberto].classList.remove('voando');
    quadro.classList.remove('fechando');
    painel.hidden = true;
    icone.style.transform = '';
    aberto = -1;
  }

  fecharBotao.addEventListener('click', fechar);
  // Na fase de captura: roda antes do Esc do menu do celular (navegacao.js).
  // Com o menu aberto, o Esc é dele: fecha o menu e o painel continua aberto.
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || estado !== 'aberto') return;
    if (document.querySelector('.nav.aberto')) return;
    fechar();
  }, true);

  // Para testes e depuração no console
  H.beneficios = { abrir, fechar, estado: () => estado };
})();

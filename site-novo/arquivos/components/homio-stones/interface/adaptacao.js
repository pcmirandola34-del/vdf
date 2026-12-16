// Gerado de interface/adaptacao.js do repositório vdf (scripts/site-novo/gerar.cjs).
//
// Homio Stones — sistema de interface: adaptação ao tamanho da janela
//
// Ao arrastar a borda da janela, maximizar ou girar o celular, o conteúdo se
// reorganiza: colunas viram linhas, títulos ganham linhas, o índice se solta.
// Sem cuidado, isso dá trancos: a página "pula" para outra seção (o navegador
// guarda o número da rolagem, não o trecho que você estava lendo) e os blocos
// trocam de lugar de uma vez. Este arquivo cuida de três coisas:
//
//   1. Leitura no lugar. O trecho que estava na altura dos olhos continua lá:
//      a cada quadro do redimensionamento, a rolagem é corrigida para manter o
//      mesmo ponto do mesmo bloco na mesma altura da tela.
//   2. Blocos que deslizam. Quando um bloco muda de lugar de repente (troca de
//      coluna, título que ganhou uma linha), ele sai de onde estava e desliza
//      até o lugar novo (técnica FLIP), em vez de pular. O que muda aos poucos
//      (a largura acompanhando o mouse) segue a janela sem atraso.
//   3. O índice. Em tela larga ele acompanha a rolagem; em tela estreita fica
//      parado onde nasceu. Cruzando de uma para a outra no meio da página, ele
//      aparece e some com suavidade, em vez de surgir e sumir de uma vez.
//
// Quem acompanha: todo [data-revelar] e todo [data-adaptar]. Um bloco dentro de
// outro que acompanha é medido em relação a ele: desliza junto com o pai e só
// se mexe sozinho se mudar de lugar dentro dele.
//
// Enquanto a janela muda de tamanho, a raiz (aqui, o <html>) fica com a classe
// "redimensionando".

export default function adaptacao(H) {
  const pagina = document.documentElement;
  const conteudo = H.achar('main');
  const indice = H.achar('.indice');
  const reduzir = H.midia.reduzir;

  const CFG = {
    linha: 0.3,       // altura dos olhos: 30% da área da tela abaixo do cabeçalho
    saltoX: 14,       // px: mudança de um quadro para o outro que já conta como salto
    saltoY: 10,
    fimDoGesto: 200,  // ms sem mudar de tamanho = terminou de redimensionar
    margem: 140,      // px além da tela em que ainda vale animar
    fotoVelha: 400,   // ms: medidas mais velhas que isso são refeitas antes de usar
    intervaloDaAncora: 100, // ms entre uma procura da âncora e outra durante a rolagem
  };

  // Onde a âncora da leitura pode cair: de preferência um bloco de conteúdo;
  // se a altura dos olhos estiver num vão, serve a seção inteira.
  const BLOCOS = [
    'h1, h2, h3, p, li, dt, dd, blockquote, figure, [data-revelar], [data-adaptar]',
    'section, main',
  ];

  /* ── Medidas de layout ───────────────────────────────────────────── */

  // Lugar do elemento na página pelo layout (offsetTop/Left somados até o topo):
  // não conta as animações que estejam rodando nele (translate, transform).
  function noDocumento(el) {
    let x = 0;
    let y = 0;
    for (let n = el; n; n = n.offsetParent) {
      x += n.offsetLeft;
      y += n.offsetTop;
    }
    return { x, y, l: el.offsetWidth, a: el.offsetHeight };
  }

  const exibido = (el) => el.offsetParent !== null || getComputedStyle(el).position === 'fixed';

  function estaPreso(el) {
    for (let n = el; n && n !== document.body; n = n.parentElement) {
      if (getComputedStyle(n).position === 'sticky') return true;
    }
    return false;
  }

  const linhaDeLeitura = () => H.fixo() + (window.innerHeight - H.fixo()) * CFG.linha;

  const maximoDaRolagem = () => Math.max(0, pagina.scrollHeight - window.innerHeight);

  /* ── Quem acompanha ──────────────────────────────────────────────── */

  const itens = []; // em ordem do documento: o pai sempre vem antes dos filhos
  {
    const porElemento = new Map();
    H.acharTodos('[data-revelar], [data-adaptar]').forEach((el) => {
      const item = {
        el,
        pai: null,        // item que o contém (referência de posição)
        container: null,  // sem pai: o .container serve de referência na horizontal
        antes: null,      // medidas do quadro anterior
        agora: null,      // medidas deste quadro
        voo: null,        // animação de deslize em andamento
      };
      porElemento.set(el, item);
      itens.push(item);
    });
    for (const item of itens) {
      let n = item.el.parentElement;
      while (n && !porElemento.has(n)) n = n.parentElement;
      item.pai = n ? porElemento.get(n) : null;
      if (!item.pai) item.container = item.el.parentElement ? item.el.parentElement.closest('.container') : null;
    }
  }

  // Mede todos os itens no layout atual. pontoY: onde está o ponto de leitura (y na página).
  function medir(pontoY) {
    const containers = new Map();
    for (const item of itens) {
      const el = item.el;
      if (!exibido(el)) {
        item.agora = null;
        continue;
      }
      const m = noDocumento(el);
      if (item.pai) {
        const p = item.pai.agora;
        if (!p) {
          item.agora = null;
          continue;
        }
        m.fx = p.x;
        m.fl = p.l || 1;
        m.fy = p.y;
      } else {
        let c = containers.get(item.container);
        if (!c) {
          c = item.container ? noDocumento(item.container) : { x: 0, l: pagina.clientWidth };
          containers.set(item.container, c);
        }
        m.fx = c.x;
        m.fl = c.l || 1;
        m.fy = pontoY;
        // Preso na tela (position: sticky): não tem lugar fixo na página, não desliza
        m.preso = estaPreso(el);
      }
      item.agora = m;
    }
  }

  let ultimaFoto = 0;
  function fotografar(pontoY) {
    medir(pontoY);
    for (const item of itens) item.antes = item.agora;
    ultimaFoto = performance.now();
  }

  /* ── 1. Leitura no lugar ─────────────────────────────────────────── */

  // tipo "topo": no começo da página, fica no começo
  // tipo "fim": no fim da página, fica no fim
  // tipo "bloco": um bloco e a proporção dele que está na altura dos olhos
  //               (ou, se a linha caiu num vão, a distância até o topo dele)
  let ancora = { tipo: 'topo' };
  let pontoAntes = 0; // y do ponto de leitura no layout de antes

  function pontoDaAncora() {
    if (!ancora || ancora.tipo === 'topo') return 0;
    if (ancora.tipo === 'fim') return pagina.scrollHeight;
    if (!ancora.el.isConnected || !exibido(ancora.el)) return null;
    const m = noDocumento(ancora.el);
    return m.y + (ancora.distancia !== undefined ? ancora.distancia : ancora.proporcao * m.a);
  }

  // O ponto caiu num bloco que tem outros blocos dentro (lista em grade, topo de
  // seção), mas no vão entre eles: vale o filho mais perto. O bloco inteiro não
  // serve de âncora: quando a grade troca de colunas, a mesma proporção dele já
  // aponta para outro item.
  function filhoMaisPerto(bloco, px, py, rolagem) {
    let melhor = null;
    let menor = Infinity;
    for (const el of bloco.querySelectorAll(BLOCOS[0])) {
      if (el.parentElement.closest(BLOCOS[0]) !== bloco) continue;
      const m = noDocumento(el);
      if (!m.a || !m.l) continue;
      const topo = m.y - rolagem;
      const esquerda = m.x - window.scrollX;
      // A distância na vertical pesa mais: é ela que decide o trecho da leitura
      const fora =
        Math.max(topo - py, 0, py - topo - m.a) +
        Math.max(esquerda - px, 0, px - esquerda - m.l) * 0.25;
      if (fora < menor) {
        menor = fora;
        melhor = el;
      }
    }
    return melhor;
  }

  // Procura o bloco na altura dos olhos: na própria linha, em três pontos da
  // largura; se ela cair num vão entre blocos, o bloco mais perto logo acima ou
  // abaixo. Só sem nenhum bloco por perto vale a seção inteira.
  function acharBloco(rolagem) {
    const linha = linhaDeLeitura();
    const topoUtil = H.fixo();
    let secao = null;
    for (const dy of [0, 28, -28, 56, -56, 100, -100]) {
      const y = linha + dy;
      if (y <= topoUtil || y >= window.innerHeight) continue;
      // Colunas lado a lado na linha: vale a que vem primeiro na leitura (em geral
      // a da esquerda, com o título). Quando viram uma coluna só, ela fica no
      // lugar e as outras descem logo abaixo, em vez de o título sumir para cima.
      let escolhido = null;
      for (const fracao of [0.3, 0.5, 0.7]) {
        const x = window.innerWidth * fracao;
        const tocado = document.elementFromPoint(x, y);
        // Só vale o conteúdo: nem o cabeçalho, nem o índice, nem um aviso por cima
        if (!tocado || !conteudo.contains(tocado) || (indice && indice.contains(tocado))) continue;
        let bloco = tocado.closest(BLOCOS[0]);
        if (bloco && !estaPreso(bloco)) {
          for (let filho, n = 0; n < 3 && (filho = filhoMaisPerto(bloco, x, y, rolagem)); n++) bloco = filho;
          const antes = !escolhido || bloco.compareDocumentPosition(escolhido) & Node.DOCUMENT_POSITION_FOLLOWING;
          if (bloco.offsetHeight && antes) escolhido = bloco;
          continue;
        }
        if (!secao) {
          const largo = tocado.closest(BLOCOS[1]);
          if (largo && !estaPreso(largo)) secao = largo;
        }
      }
      if (escolhido) {
        const m = noDocumento(escolhido);
        const topo = m.y - rolagem;
        // A linha passa por dentro dele: guarda a proporção do bloco.
        // Perto: guarda a distância da linha até o topo dele.
        return linha >= topo && linha <= topo + m.a
          ? { tipo: 'bloco', el: escolhido, proporcao: (linha - topo) / m.a }
          : { tipo: 'bloco', el: escolhido, distancia: linha - topo };
      }
    }
    if (!secao) return null;
    const m = noDocumento(secao);
    return m.a ? { tipo: 'bloco', el: secao, proporcao: H.limitar((linha - (m.y - rolagem)) / m.a, 0, 1) } : null;
  }

  // Guarda o que está na altura dos olhos agora (roda a cada quadro de rolagem).
  // medirDeNovo: refaz as medidas dos blocos (a fonte carregou, a página terminou de abrir...)
  function capturar(medirDeNovo) {
    const y = window.scrollY;
    if (y <= 1) ancora = { tipo: 'topo' };
    else if (y >= maximoDaRolagem() - 1) ancora = { tipo: 'fim' };
    else ancora = acharBloco(y);
    const ponto = pontoDaAncora();
    pontoAntes = ponto === null ? y + linhaDeLeitura() : ponto;
    // Medidas velhas podem não bater com o layout de agora: mede de novo
    if (medirDeNovo || performance.now() - ultimaFoto > CFG.fotoVelha) fotografar(pontoAntes);
  }

  // Corrige a rolagem para a âncora voltar à altura dos olhos. Devolve o ponto de leitura.
  function manterLeitura() {
    const ponto = pontoDaAncora();
    if (ponto === null || H.estado.rolagemAutomatica) return ponto;
    let alvo;
    if (ancora.tipo === 'topo') alvo = 0;
    else if (ancora.tipo === 'fim') alvo = maximoDaRolagem();
    else alvo = ponto - linhaDeLeitura();
    alvo = H.limitar(Math.round(alvo), 0, maximoDaRolagem());
    if (Math.abs(alvo - window.scrollY) >= 1) H.rolarPara(alvo);
    return ponto;
  }

  /* ── 2. Blocos que deslizam ──────────────────────────────────────── */

  // Quanto da animação atual ainda falta (o deslocamento que está na tela agora)
  function deslocamentoNoAr(item) {
    const voo = item.voo;
    if (!voo || voo.anim.playState === 'finished') return [0, 0];
    const p = voo.anim.effect ? voo.anim.effect.getComputedTiming().progress : null;
    if (p === null || p === undefined) return [0, 0];
    return [voo.x * (1 - p), voo.y * (1 - p)];
  }

  function pararVoo(item) {
    if (!item.voo) return;
    item.voo.anim.cancel();
    item.voo = null;
  }

  // Põe o bloco (dx, dy) longe do lugar novo e anima até ele. Se já estava
  // deslizando, parte de onde está na tela, sem tranco.
  function deslizar(item, dx, dy) {
    const [nx, ny] = deslocamentoNoAr(item);
    pararVoo(item);
    const x = nx + dx;
    const y = ny + dy;
    const distancia = Math.hypot(x, y);
    if (distancia < 1) return;
    const duracao = H.limitar(420 + distancia * 0.4, 480, 900);
    const anim = item.el.animate(
      [
        { transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)` },
        { transform: 'translate(0px, 0px)' },
      ],
      {
        duration: duracao,
        easing: H.curva.saida,
        composite: 'add', // soma com o que o bloco já tem (hover, entrada)
      }
    );
    item.voo = { anim, x, y };
    anim.onfinish = () => {
      if (item.voo && item.voo.anim === anim) item.voo = null;
    };
    // Caminho longo: o bloco fica mais transparente enquanto viaja, para não
    // embaralhar o texto com o dos vizinhos que cruzam com ele.
    if (distancia > 90 && !item.esmaecendo && getComputedStyle(item.el).opacity === '1') {
      item.esmaecendo = true;
      item.el.animate(
        [{ opacity: H.limitar(1 - distancia / 320, 0.45, 0.8) }, { opacity: 1 }],
        { duration: duracao * 0.8, easing: H.curva.suave }
      ).onfinish = () => { item.esmaecendo = false; };
    }
  }

  function deslizarSaltos(pontoY) {
    const rolagem = window.scrollY;
    const alturaTela = window.innerHeight;

    for (const item of itens) {
      const a = item.antes;
      const b = item.agora;
      if (!b) {
        pararVoo(item);
        continue;
      }
      if (!a || a.preso || b.preso) continue;

      // Referência vertical: o pai, ou o ponto de leitura (para quem não tem pai)
      const refA = item.pai ? a.fy : pontoAntes;
      const refB = item.pai ? b.fy : pontoY;
      const dy = (b.y - refB) - (a.y - refA);

      // Horizontal: a moldura cresce/encolhe aos poucos com a janela, e o bloco pode
      // acompanhar pela esquerda, pela direita, pelo meio ou na proporção. O menor
      // desvio entre esses jeitos é o que mudou "de repente".
      const esquerda = (b.x - b.fx) - (a.x - a.fx);
      const direita = (b.fx + b.fl - b.x - b.l) - (a.fx + a.fl - a.x - a.l);
      const meio = (b.x + b.l / 2 - b.fx - b.fl / 2) - (a.x + a.l / 2 - a.fx - a.fl / 2);
      const proporcao = ((b.x - b.fx) / b.fl - (a.x - a.fx) / a.fl) * b.fl;
      const desvioX = Math.min(Math.abs(esquerda), Math.abs(direita), Math.abs(meio), Math.abs(proporcao));

      const saltouX = desvioX > CFG.saltoX;
      const saltouY = Math.abs(dy) > CFG.saltoY;
      if (!saltouX && !saltouY) continue;

      // De onde sai: o lugar de antes, levado para a moldura de agora
      const deX = saltouX ? -proporcao : 0;
      const deY = -dy;

      // Longe da tela, antes e depois: só troca de lugar
      const topoDepois = b.y - rolagem;
      const topoAntes = topoDepois + deY;
      const perto =
        Math.min(topoAntes, topoDepois) < alturaTela + CFG.margem &&
        Math.max(topoAntes, topoDepois) + b.a > -CFG.margem;
      if (!perto) {
        pararVoo(item);
        continue;
      }
      deslizar(item, deX, deY);
    }
  }

  /* ── O redimensionamento, quadro a quadro ────────────────────────── */

  let gesto = 0;
  let ultimaLargura = window.innerWidth;
  let ultimaAltura = window.innerHeight;
  let rolagemDoVisitante = 0;

  function ajustar() {
    // 1. A leitura volta para a altura dos olhos
    let ponto = manterLeitura();
    if (ponto === null) ponto = window.scrollY + linhaDeLeitura();
    // 2. O que saltou de lugar desliza
    medir(ponto);
    if (!reduzir.matches) deslizarSaltos(ponto);
    // 3. Este quadro vira o "antes" do próximo
    for (const item of itens) item.antes = item.agora;
    pontoAntes = ponto;
    ultimaFoto = performance.now();
  }

  function terminarGesto() {
    gesto = 0;
    H.raiz.classList.remove('redimensionando');
    H.quadro.pedir();
  }

  function aoRedimensionar() {
    const largura = window.innerWidth;
    const altura = window.innerHeight;
    const mudouLargura = largura !== ultimaLargura;
    if (!mudouLargura && altura === ultimaAltura) return;
    ultimaLargura = largura;
    ultimaAltura = altura;

    // Só a altura mudou, no meio de uma rolagem: é a barra do navegador do celular
    // aparecendo ou sumindo. O conteúdo não muda de lugar; não mexe na rolagem.
    if (!mudouLargura && performance.now() - rolagemDoVisitante < 500) {
      fotografar(window.scrollY + linhaDeLeitura());
      return;
    }

    H.raiz.classList.add('redimensionando');
    H.desistir(gesto);
    gesto = H.depois(terminarGesto, CFG.fimDoGesto);
    ajustar();
  }

  H.escutar(window, 'resize', aoRedimensionar);

  H.escutar(window, 'scroll', () => {
    if (!gesto) rolagemDoVisitante = performance.now();
  }, { passive: true });

  // Durante a rolagem (fora do redimensionamento): guarda a âncora. Ela só é
  // usada quando a janela muda de tamanho, então não precisa ser a cada quadro:
  // no máximo a cada CFG.intervaloDaAncora e uma última vez quando a rolagem para.
  let ultimaCaptura = -Infinity;
  let capturaAtrasada = 0;
  H.quadro.registrar({
    ler: () => {
      if (gesto) return;
      H.desistir(capturaAtrasada);
      if (performance.now() - ultimaCaptura >= CFG.intervaloDaAncora) {
        ultimaCaptura = performance.now();
        capturar();
      } else {
        capturaAtrasada = H.depois(H.quadro.pedir, CFG.intervaloDaAncora);
      }
    },
  });

  /* ── 3. O índice ─────────────────────────────────────────────────── */

  // Imprimir também muda a largura: o navegador monta a folha no tamanho do papel
  // e desfaz em seguida. Na volta o índice já estava na tela: não entra de novo.
  const papel = window.matchMedia('print');
  let imprimindo = false;
  let fimDaImpressao = -Infinity;
  H.escutar(window, 'beforeprint', () => { imprimindo = true; });
  H.escutar(window, 'afterprint', () => { imprimindo = false; fimDaImpressao = performance.now(); });
  const naImpressao = () => imprimindo || papel.matches || performance.now() - fimDaImpressao < 400;

  // Com a virada do topo ainda à vista, o índice está no mesmo lugar nos dois
  // modos; na agenda, ele está recolhido (cena.js): não há o que animar
  const foraDoLugar = () => {
    if (indice.classList.contains('recolhido')) return false;
    const virada = indice.previousElementSibling.getBoundingClientRect().bottom;
    return virada < H.fixo() + indice.offsetHeight;
  };

  if (indice) {
    H.escutar(H.midia.indicePreso, 'change', (e) => {
      indice.classList.remove('saindo');
      if (reduzir.matches || document.hidden || naImpressao() || !foraDoLugar()) return;
      const cima = { opacity: 0, transform: 'translateY(-12px)' };
      const lugar = { opacity: 1, transform: 'none' };
      if (e.matches) {
        indice.animate([cima, lugar], { duration: 560, easing: H.curva.saida });
        return;
      }
      // A classe o segura preso na tela só até ele terminar de sumir
      indice.classList.add('saindo');
      indice.animate([lugar, cima], { duration: 260, easing: H.curva.suave })
        .onfinish = () => indice.classList.remove('saindo');
    });
  }

  /* ── Começo ──────────────────────────────────────────────────────── */

  capturar(true);
  H.escutar(window, 'load', () => { if (!gesto) capturar(true); });
  H.comFontes(() => { if (!gesto) capturar(true); });

  H.aoSair(() => {
    itens.forEach(pararVoo);
    H.raiz.classList.remove('redimensionando');
    if (indice) indice.classList.remove('saindo');
  });

  // Para testes e depuração no console
  H.adaptacao = {
    ancora: () => ancora,
    itens: () => itens,
  };
}

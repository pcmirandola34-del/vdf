// Gerado de interface/nucleo.js do repositório vdf (scripts/site-novo/gerar.cjs).
//
// Homio Stones — sistema de interface: núcleo
//
// Base comum aos arquivos desta pasta. A ordem de carregamento importa:
//
//   nucleo.js      esta base: pontos de quebra, curvas, quadro compartilhado, avisos
//   fisica.js      molas: movimento que segue o alvo com impulso e balanço (H.mola)
//   rolagem.js     rolagem suave até as seções (H.irPara)
//   navegacao.js   o índice da página: a aba da seção na tela e o traço que desliza
//   cena.js        o que acompanha a rolagem (as cores do índice, o voltar ao topo, o fundo)
//   bundle.js      a pilha de chapas em 3D do topo, que o mouse inclina
//   adaptacao.js   janela mudando de tamanho sem trancos
//   vitrine.js     a fileira de ferramentas que passa de lado sozinha, em ciclo (carrossel)
//   descanso.js    para as animações sem fim que estão fora da tela
//   duvidas.js     as perguntas que abrem e fecham com mola
//   revelar.js     elementos que aparecem ao entrar na tela e números que contam
//   chegada.js     só na página avulsa: recarregar, voltar e a entrada
//
// Os estilos do sistema estão em interface/interface.css.
//
// OS MESMOS ARQUIVOS RODAM EM DOIS LUGARES
//   Na página avulsa (repositório vdf), cada um é um <script>, e a base fica em
//   window.Homio. No site da Homio (React), o gerador (scripts/site-novo/gerar.cjs)
//   troca só a primeira e a última linha de código de cada arquivo e os transforma
//   em módulos, ligados quando a landing entra na tela e DESLIGADOS quando o
//   visitante vai para outra página do site. Por isso, todo arquivo desta pasta:
//     - começa e termina com as mesmas linhas dos outros;
//     - procura elementos com H.achar e H.acharTodos (dentro da landing), e não
//       em document;
//     - escuta, espera e observa pelas funções abaixo, que se desfazem sozinhas;
//     - desfaz com H.aoSair o que mais deixar ligado ou escrito nos elementos.

export default function nucleo(raiz) {
  const H = { raiz };

  H.achar = (seletor) => H.raiz.querySelector(seletor);
  H.acharTodos = (seletor) => [...H.raiz.querySelectorAll(seletor)];

  /* ── Ligar e desligar ──
     Tudo o que fica vivo passa por aqui. H.desligar() para tudo de uma vez: usado
     no site da Homio, quando o visitante sai da landing. */
  let ligado = true;
  const saidas = [];
  const esperas = new Set();
  const quadros = new Set();

  H.aoSair = (fn) => { saidas.push(fn); };

  H.escutar = (alvo, tipo, fn, opcoes) => {
    alvo.addEventListener(tipo, fn, opcoes);
    H.aoSair(() => alvo.removeEventListener(tipo, fn, opcoes));
  };

  H.observar = (observador) => {
    H.aoSair(() => observador.disconnect());
    return observador;
  };

  // No lugar de setTimeout e clearTimeout
  H.depois = (fn, ms) => {
    if (!ligado) return 0;
    const id = setTimeout(() => { esperas.delete(id); fn(); }, ms);
    esperas.add(id);
    return id;
  };
  H.desistir = (id) => { clearTimeout(id); esperas.delete(id); };

  // No lugar de requestAnimationFrame e cancelAnimationFrame
  H.noQuadro = (fn) => {
    if (!ligado) return 0;
    const id = requestAnimationFrame((agora) => { quadros.delete(id); fn(agora); });
    quadros.add(id);
    return id;
  };
  H.semQuadro = (id) => { cancelAnimationFrame(id); quadros.delete(id); };

  // Depois que a letra da página chegou: as alturas não mudam mais por causa dela
  H.comFontes = (fn) => {
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (ligado) fn(); }, () => {});
  };

  H.desligar = () => {
    if (!ligado) return;
    ligado = false;
    while (saidas.length) {
      try { saidas.pop()(); } catch (e) { console.error(e); }
    }
    esperas.forEach((id) => clearTimeout(id));
    quadros.forEach((id) => cancelAnimationFrame(id));
    esperas.clear();
    quadros.clear();
  };

  /* ── Pontos de quebra e preferências (os mesmos do CSS) ── */
  H.midia = {
    reduzir: window.matchMedia('(prefers-reduced-motion: reduce)'),
    comMouse: window.matchMedia('(hover: hover) and (pointer: fine)'),
    // Tablet e celular: as colunas viram uma só e o bundle do topo não aparece
    estreita: window.matchMedia('(max-width: 960px)'),
    // Onde o índice acompanha a rolagem, preso abaixo do cabeçalho (.indice)
    indicePreso: window.matchMedia('(min-width: 961px) and (min-height: 620px)'),
  };

  /* ── Curvas de movimento (as mesmas do CSS) ── */
  H.curva = {
    saida: 'cubic-bezier(0.16, 1, 0.3, 1)',    // a do site da Homio: sai rápido, chega macio
    mola: 'cubic-bezier(0.34, 1.56, 0.64, 1)', // passa um pouco do ponto e volta
    suave: 'cubic-bezier(0.65, 0, 0.35, 1)',   // começa e termina devagar
  };

  H.limitar = (v, min, max) => Math.min(max, Math.max(min, v));

  // "#secao" de um link → o elemento da landing (aceita acentos codificados no
  // endereço). Um # malformado (link colado pela metade, como "#%E0%A4%A") não
  // acha nada, sem erro.
  H.porId = (hash) => {
    let id = (hash || '').replace(/^#/, '');
    try { id = decodeURIComponent(id); } catch (e) { return null; }
    const el = id ? document.getElementById(id) : null;
    return el && H.raiz.contains(el) ? el : null;
  };

  // Até onde vai o cabeçalho da Homio, do alto da tela para baixo (--cabecalho,
  // em css/style.css)
  let fixo = null;
  H.escutar(window, 'resize', () => { fixo = null; });
  H.fixo = () => {
    if (fixo === null) fixo = parseFloat(getComputedStyle(H.raiz).getPropertyValue('--cabecalho')) || 0;
    return fixo;
  };

  // Vai direto para y. O "instant" vale também no site da Homio, onde o CSS pede
  // rolagem suave: sem ele, cada passo de uma animação nossa viraria outra do
  // navegador, uma brigando com a outra
  H.rolarPara = (y) => window.scrollTo({ top: y, left: 0, behavior: 'instant' });

  /* ── Estado que mais de um arquivo consulta ── */
  H.estado = {
    rolagemAutomatica: false, // a página está rolando sozinha até uma seção
  };

  /* ── Avisos entre os arquivos ──
     H.avisar('rolagem:fim', { alvo }) → quem fez H.ouvir('rolagem:fim', fn) recebe { alvo } */
  const canal = new EventTarget();
  H.ouvir = (nome, fn) => canal.addEventListener(nome, (e) => fn(e.detail || {}));
  H.avisar = (nome, detalhe) => canal.dispatchEvent(new CustomEvent(nome, { detail: detalhe }));

  /* ── Quadro compartilhado ──
     Cada arquivo registra o que precisa medir (ler) e o que muda na tela (escrever).
     A cada quadro, todas as leituras rodam antes de todas as escritas: o navegador
     calcula o layout uma vez só, em vez de recalcular a cada medida. */
  const tarefas = [];
  let pedido = 0;

  function rodar() {
    pedido = 0;
    const lidas = tarefas.map((t) => {
      try { return t.ler ? t.ler() : undefined; } catch (e) { console.error(e); return undefined; }
    });
    tarefas.forEach((t, i) => {
      try { if (t.escrever) t.escrever(lidas[i]); } catch (e) { console.error(e); }
    });
  }

  H.quadro = {
    registrar(tarefa) {
      tarefas.push(tarefa);
      H.quadro.pedir();
    },
    pedir() {
      if (!pedido) pedido = H.noQuadro(rodar);
    },
  };

  H.escutar(window, 'scroll', H.quadro.pedir, { passive: true });
  H.escutar(window, 'resize', H.quadro.pedir);
  H.escutar(window, 'load', H.quadro.pedir);
  // Voltando para a página pelo histórico (guardada pelo navegador): sincroniza tudo
  H.escutar(window, 'pageshow', (e) => { if (e.persisted) H.quadro.pedir(); });
  H.comFontes(H.quadro.pedir);

  return H;
}

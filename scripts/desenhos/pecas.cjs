// As peças dos desenhos das fichas de Resultados. Usado por fichas.cjs; como
// rodar, no começo de desenhos.cjs.
//
// Cada desenho é um <svg> de 360 por 216 unidades. As peças devolvem pedaços de
// SVG em texto, só com atributos que o conversor do pacote do site aceita
// (scripts/site-novo/html.cjs): posição e forma nos atributos, cor e letra nas
// classes "d-..." (css/style.css, "Os desenhos das ferramentas"), e de atributo
// com hífen só o clip-path.
//
// Rótulo é o texto que aparece no desenho: 'texto', quando é igual nos dois
// idiomas, ou ['português', 'inglês']. A largura das etiquetas é a do maior dos
// dois, medida com a tabela de medidas.json: o desenho é o mesmo nos dois.

const path = require('path');

const FOTO = 'assets/pedra/pedra-900.webp';
const FOTO_L = 900;
const FOTO_A = 675;

let MEDIDAS = null;
function medidas() {
  if (!MEDIDAS) {
    try { MEDIDAS = require(path.join(__dirname, 'medidas.json')); }
    catch { throw new Error('Falta scripts/desenhos/medidas.json. Rodar: node scripts/desenhos/desenhos.cjs --medir'); }
  }
  return MEDIDAS;
}

const n = (v) => String(Math.round(v * 100) / 100);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function el(etiqueta, atributos = {}, ...filhos) {
  const a = Object.entries(atributos)
    .filter(([, v]) => v !== undefined && v !== null && v !== false && v !== '')
    .map(([k, v]) => ` ${k}="${typeof v === 'number' ? n(v) : v}"`).join('');
  const dentro = filhos.flat(Infinity).filter(Boolean).join('');
  return dentro ? `<${etiqueta}${a}>${dentro}</${etiqueta}>` : `<${etiqueta}${a} />`;
}

const classes = (...nomes) => nomes.flat().filter(Boolean).join(' ');

/** Largura de um texto em Montserrat, em unidades do desenho. */
function largura(texto, tamanho = 10, peso = 700, espaco = 0) {
  const tabela = medidas()[peso];
  if (!tabela) throw new Error(`Sem medidas para o peso ${peso}.`);
  let soma = 0;
  for (const letra of texto) {
    if (tabela[letra] === undefined) throw new Error(`Sem medida para a letra "${letra}": pôr em desenhos.cjs (--medir) e rodar de novo.`);
    soma += tabela[letra];
  }
  return (soma + espaco * texto.length) * tamanho;
}

// Tamanhos de letra que existem no CSS (.d-t--...)
const TAMANHOS = { 8: 'pp', 9: 'p', 10: '', 11.5: 'm', 13: 'g', 16: 'gg' };

// Ícones de linha, numa grade de 16 por 16. Os de "cheio: true" são preenchidos.
const ICONES = {
  lupa: { d: 'M7 2.6a4.4 4.4 0 1 0 0 8.8a4.4 4.4 0 0 0 0-8.8zM10.3 10.3l3.2 3.2' },
  cadeado: { d: 'M4.3 7.4h7.4v5.8H4.3zM5.9 7.4V5.6a2.1 2.1 0 0 1 4.2 0v1.8' },
  carta: { d: 'M2.4 3.8h11.2v8.4H2.4zM2.6 4.4L8 8.6l5.4-4.2' },
  balao: { d: 'M2.4 3.2h11.2v7.4H7.6l-3.2 2.6v-2.6h-2z' },
  fone: { d: 'M4.3 2.6l2 .1 1 2.6-1.4 1c.7 1.5 1.8 2.6 3.3 3.3l1-1.4 2.6 1 .1 2c-4.7.6-9.2-3.9-8.6-8.6z' },
  sino: { d: 'M3.8 11.4h8.4c-.9-.9-1.3-1.9-1.3-3.7a2.9 2.9 0 0 0-5.8 0c0 1.8-.4 2.8-1.3 3.7zM6.8 13.3a1.3 1.3 0 0 0 2.4 0' },
  relogio: { d: 'M8 2.2a5.8 5.8 0 1 0 0 11.6a5.8 5.8 0 0 0 0-11.6zM8 4.9V8l2.2 1.4' },
  calendario: { d: 'M2.6 3.8h10.8v9.4H2.6zM2.6 6.8h10.8M5.4 2.4v2.6M10.6 2.4v2.6' },
  pessoa: { d: 'M8 2.8a2.5 2.5 0 1 0 0 5a2.5 2.5 0 0 0 0-5zM3.3 13.4a4.7 4.3 0 0 1 9.4 0' },
  visto: { d: 'M3.4 8.5l3 3 6.2-6.8' },
  sinc: { d: 'M13 7.2A5.1 5.1 0 0 0 4 5M3 8.8A5.1 5.1 0 0 0 12 11M3.8 2.4V5h2.6M12.2 13.6V11H9.6' },
  repetir: { d: 'M12.9 8a4.9 4.9 0 1 1-1.5-3.5M11.6 1.8v2.9H8.7' },
  globo: { d: 'M8 2.2a5.8 5.8 0 1 0 0 11.6a5.8 5.8 0 0 0 0-11.6zM2.4 8h11.2M8 2.2c-2.4 2-2.4 9.6 0 11.6c2.4-2 2.4-9.6 0-11.6z' },
  coracao: { d: 'M8 13.2C4.5 10.7 2.9 8.9 2.9 6.7a2.7 2.7 0 0 1 5.1-1.3a2.7 2.7 0 0 1 5.1 1.3c0 2.2-1.6 4-5.1 6.5z' },
  enviar: { d: 'M13.8 2.2L2.2 6.9l4.6 2.2zM13.8 2.2L9 13.8 6.8 9.1' },
  etiqueta: { d: 'M2.6 2.6h5.3l5.6 5.6-5.3 5.3-5.6-5.6zM5.6 5.6h.01' },
  elo: { d: 'M6.9 9.1a2.9 2.9 0 0 0 4.1 0l1.9-1.9a2.9 2.9 0 0 0-4.1-4.1l-.8.8M9.1 6.9a2.9 2.9 0 0 0-4.1 0L3.1 8.8a2.9 2.9 0 0 0 4.1 4.1l.8-.8' },
  subida: { d: 'M2.6 11.2l3.6-3.6 2.4 2.4 4.6-4.6M9.9 5.4h3.3v3.3' },
  mais: { d: 'M8 3.4v9.2M3.4 8h9.2' },
  funil: { d: 'M2.6 3h10.8L9.2 8v4.6L6.8 11.4V8z' },
  lua: { d: 'M12.6 9.6A5.3 5.3 0 0 1 6.4 3.4a5.3 5.3 0 1 0 6.2 6.2z' },
  sol: { d: 'M8 5.3a2.7 2.7 0 1 0 0 5.4a2.7 2.7 0 0 0 0-5.4zM8 1.8v1.4M8 12.8v1.4M1.8 8h1.4M12.8 8h1.4M3.6 3.6l1 1M11.4 11.4l1 1M3.6 12.4l1-1M11.4 4.6l1-1' },
  tarefa: { d: 'M3 2.8h10v10.4H3zM5.4 8.2l1.9 1.9 3.4-3.9' },
  camera: { d: 'M2.6 5h2.3l1.1-1.6h4L11.1 5h2.3v7.6H2.6zM8 6.6a2.3 2.3 0 1 0 0 4.6a2.3 2.3 0 0 0 0-4.6z' },
  comentario: { d: 'M2.6 3.4h10.8v7H8.2l-2.9 2.4v-2.4H2.6z' },
  grade: { d: 'M2.8 2.8h4.2v4.2H2.8zM9 2.8h4.2v4.2H9zM2.8 9h4.2v4.2H2.8zM9 9h4.2v4.2H9z' },
  seta: { d: 'M3 8h10M9 4l4 4-4 4' },
  raio: { d: 'M9.4 1.6L3.8 9h3.6l-.9 5.4L12.2 7H8.5z', cheio: true },
  faisca: { d: 'M8 1.4c.6 3.6 2.4 5.4 6 6c-3.6.6-5.4 2.4-6 6c-.6-3.6-2.4-5.4-6-6c3.6-.6 5.4-2.4 6-6z', cheio: true },
  coracaoCheio: { d: 'M8 13.2C4.5 10.7 2.9 8.9 2.9 6.7a2.7 2.7 0 0 1 5.1-1.3a2.7 2.7 0 0 1 5.1 1.3c0 2.2-1.6 4-5.1 6.5z', cheio: true },
  cursor: { d: 'M3.2 1.8v11.4l3-2.8 2 4.6 2.3-1-2-4.5 4-.3z', cheio: true },
};

// As cores de cada tom de etiqueta: fundo, letra e ponto
const TONS = {
  neutro: ['d-coluna', 'suave', 'd-apagado'],
  cor: ['d-suave', 'cor', 'd-cor'],
  cheio: ['d-cor', 'claro', 'd-branca'],
  ok: ['d-ok-suave', 'ok', 'd-ok'],
  folha: ['d-folha', '', 'd-ok'],
  tinta: ['d-tinta', 'claro', 'd-branca'],
};

class Cena {
  constructor(indice) {
    this.indice = indice; // de 1 a 15: entra no nome dos recortes
    this.rotulos = [];
    this.recortes = [];
  }

  /* ── Letras ── */

  par(rotulo) {
    const [pt, en = pt] = [].concat(rotulo);
    if (!this.rotulos.some(([p, e]) => p === pt && e === en)) this.rotulos.push([pt, en]);
    return [pt, en];
  }

  /** A largura do rótulo: a do idioma mais comprido. */
  larg(rotulo, tam = 10, peso = 700, espaco = 0) {
    const [pt, en = pt] = [].concat(rotulo);
    return Math.max(largura(pt, tam, peso, espaco), largura(en, tam, peso, espaco));
  }

  /** Texto com a linha de base em y. o: tam, peso (600 ou 800), cor (suave, cor, ok, claro), ancora (meio, fim), caixa. */
  t(x, y, rotulo, o = {}) {
    const [pt] = this.par(rotulo);
    const tam = o.tam || 10;
    if (!(tam in TAMANHOS)) throw new Error(`Tamanho de letra ${tam} não existe no CSS.`);
    const cls = classes('d-t', TAMANHOS[tam] && `d-t--${TAMANHOS[tam]}`, o.peso && o.peso !== 700 && `d-t--${o.peso}`, o.cor && `d-t--${o.cor}`,
      o.ancora && `d-t--${o.ancora}`, o.caixa && 'd-t--caixa');
    return el('text', { class: cls, x, y }, esc(pt));
  }

  /** Texto com o meio da letra em cy (para alinhar com ícones, pontos e etiquetas). */
  tc(x, cy, rotulo, o = {}) {
    return this.t(x, cy + (o.tam || 10) * 0.355, rotulo, o);
  }

  /* ── Formas ── */

  /** Folha branca com sombra. o: rx, classe (no lugar de d-folha), borda, semSombra. */
  folha(x, y, w, h, o = {}) {
    const forma = el('rect', { class: classes(o.classe || 'd-folha', o.borda && 'd-borda'), x, y, width: w, height: h, rx: o.rx ?? 10 });
    return o.semSombra ? forma : el('g', { class: o.alta ? 'd-sombra d-sombra--alta' : 'd-sombra' }, forma);
  }

  ret(classe, x, y, w, h, rx) {
    return el('rect', { class: classe, x, y, width: w, height: h, rx });
  }

  /** Barra que faz de texto. */
  barra(x, y, w, o = {}) {
    const h = o.h || 5;
    return el('rect', { class: o.classe || 'd-linha', x, y, width: w, height: h, rx: h / 2 });
  }

  circ(classe, cx, cy, r) {
    return el('circle', { class: classe, cx, cy, r });
  }

  caminho(classe, d, o = {}) {
    return el('path', { class: classe, d, ...o });
  }

  /** Fio que se traça quando a ficha aparece. o: neutro, k (a vez na entrada), fino. */
  fio(d, o = {}) {
    return el('path', { class: classes('d-fio d-traca', o.neutro && 'd-fio--neutro', o.fino && 'd-fio--fino', o.pontilhado && 'd-fio--pontos'), style: `--k: ${n(o.k || 0)}`, pathLength: 1, d });
  }

  /** Grupo que sobe e aparece na vez k. */
  entra(k, ...filhos) {
    return el('g', { class: 'd-entra', style: `--k: ${n(k)}` }, filhos);
  }

  /** Ícone da lista ICONES, com o canto em x, y. o: tam (16), cor (cor, claro, suave, ok). */
  icone(nome, x, y, o = {}) {
    const ic = ICONES[nome];
    if (!ic) throw new Error(`Ícone desconhecido: ${nome}`);
    const tam = o.tam || 16;
    const escala = tam / 16;
    const cls = ic.cheio
      ? { cor: 'd-cor', claro: 'd-branca', suave: 'd-apagado', ok: 'd-ok' }[o.cor] || 'd-tinta'
      : classes('d-ic', o.cor && `d-ic--${o.cor}`, o.grosso && 'd-ic--grosso');
    return el('path', { class: cls, transform: escala === 1 ? `translate(${n(x)} ${n(y)})` : `translate(${n(x)} ${n(y)}) scale(${n(escala)})`, d: ic.d });
  }

  /** Círculo com o visto dentro. */
  visto(cx, cy, r, classe = 'd-ok') {
    return [
      el('circle', { class: classe, cx, cy, r }),
      el('path', { class: 'd-branco', d: `M${n(cx - 0.42 * r)} ${n(cy + 0.04 * r)}l${n(0.32 * r)} ${n(0.34 * r)} ${n(0.56 * r)}${n(-0.66 * r)}` }),
    ];
  }

  /** Pessoa: um círculo com a cabeça e os ombros, ou com as iniciais. o: tom (suave, cor, coluna, tinta), iniciais. */
  avatar(cx, cy, r, o = {}) {
    const tom = o.tom || 'suave';
    const fundo = { suave: 'd-suave', cor: 'd-cor', coluna: 'd-coluna', tinta: 'd-tinta', folha: 'd-folha' }[tom];
    const figura = { suave: 'd-cor', cor: 'd-branca', coluna: 'd-apagado', tinta: 'd-branca', folha: 'd-cor' }[tom];
    const dentro = o.iniciais
      ? this.t(cx, cy + r * 0.3, o.iniciais, { tam: r >= 11 ? 9 : 8, peso: 800, ancora: 'meio', cor: { suave: 'cor', cor: 'claro', coluna: 'suave', tinta: 'claro', folha: 'cor' }[tom] })
      : [
        el('circle', { class: figura, cx, cy: cy - r * 0.2, r: r * 0.33 }),
        el('path', { class: figura, d: `M${n(cx - r * 0.58)} ${n(cy + r * 0.74)}a${n(r * 0.58)} ${n(r * 0.5)} 0 0 1 ${n(r * 1.16)} 0z` }),
      ];
    return [el('circle', { class: classes(fundo, o.anel && 'd-anel'), cx, cy, r }), dentro];
  }

  /** Etiqueta: fundo arredondado, com ponto ou ícone, e o rótulo. Devolve o SVG; a largura sai de etiquetaL. */
  etiqueta(x, y, rotulo, o = {}) {
    const { w, h, tam, peso, miolo } = this.medidaDaEtiqueta(rotulo, o);
    const x0 = o.ancora === 'fim' ? x - w : o.ancora === 'meio' ? x - w / 2 : x;
    const [fundo, letra, ponto] = TONS[o.tom || 'neutro'];
    const cy = y + h / 2;
    let cursor = x0 + (w - miolo) / 2;
    const partes = [];
    const forma = el('rect', { class: classes(fundo, o.borda && 'd-borda'), x: x0, y, width: w, height: h, rx: o.rx ?? h / 2 });
    partes.push(o.sombra ? el('g', { class: 'd-sombra' }, forma) : forma);
    if (o.ponto) { partes.push(el('circle', { class: ponto, cx: cursor + 3, cy, r: 3 })); cursor += 10; }
    if (o.icone) { partes.push(this.icone(o.icone, cursor, cy - 5.5, { tam: 11, cor: letra || undefined })); cursor += 14; }
    // O rótulo fica no meio do espaço dele: a largura é a do idioma mais comprido,
    // e assim o mais curto não sobra de um lado só
    partes.push(this.tc(cursor + this.larg(rotulo, tam, peso) / 2, cy, rotulo, { tam, peso, cor: letra || undefined, ancora: 'meio' }));
    return partes;
  }

  medidaDaEtiqueta(rotulo, o = {}) {
    const tam = o.tam || 9;
    const peso = o.peso || 700;
    const h = o.h || 18;
    const miolo = this.larg(rotulo, tam, peso) + (o.ponto ? 10 : 0) + (o.icone ? 14 : 0);
    const w = o.w || Math.ceil(miolo + (o.pad ?? 8) * 2);
    return { w, h, tam, peso, miolo };
  }

  etiquetaL(rotulo, o = {}) {
    return this.medidaDaEtiqueta(rotulo, o).w;
  }

  /** Botão: retângulo arredondado com o rótulo no meio. o: tom (cheio, contorno), tam, rx. */
  botao(x, y, w, h, rotulo, o = {}) {
    const cheio = (o.tom || 'cheio') === 'cheio';
    return [
      el('rect', { class: cheio ? 'd-cor' : 'd-campo', x, y, width: w, height: h, rx: o.rx ?? 6 }),
      this.tc(x + w / 2, y + h / 2, rotulo, { tam: o.tam || 9, peso: 700, ancora: 'meio', cor: cheio ? 'claro' : undefined }),
    ];
  }

  /** Janela: a folha, os três pontos e o risco do cabeçalho. O título fica por conta de quem chama. */
  janela(x, y, w, h, o = {}) {
    const cabeca = o.cabeca ?? 26;
    const cy = y + cabeca / 2;
    return [
      this.folha(x, y, w, h, { rx: o.rx ?? 12 }),
      !o.semPontos && [0, 1, 2].map((i) => el('circle', { class: 'd-apagado', cx: x + 13 + i * 8, cy, r: 2.5 })),
      el('rect', { class: 'd-risco', x, y: y + cabeca, width: w, height: 1 }),
    ];
  }

  /**
   * Um pedaço da foto de pedra, com os cantos arredondados.
   * o.corte: [x, y, largura] do pedaço na foto (900 por 675); a altura sai da proporção.
   * o.rx: raio dos cantos; o.forma: um caminho, no lugar do retângulo (cantos só em cima, por exemplo).
   * o.tom: escura, clara, verde ou rosa (uma cor por cima, que faz de outra pedra).
   */
  foto(x, y, w, h, o = {}) {
    const [cx, cy, cw] = o.corte || [0, 0, FOTO_L];
    const ch = cw * h / w;
    if (cx < 0 || cy < 0 || cx + cw > FOTO_L + 0.5 || cy + ch > FOTO_A + 0.5) throw new Error(`Corte fora da foto: ${[cx, cy, cw, ch].map(n).join(' ')} (ficha ${this.indice}).`);
    const id = `rec-${this.indice}-${this.recortes.length + 1}`;
    this.recortes.push(el('clipPath', { id }, o.forma ? el('path', { d: o.forma }) : el('rect', { x, y, width: w, height: h, rx: o.rx ?? 6 })));
    return el('g', { 'clip-path': `url(#${id})` },
      el('svg', { x, y, width: w, height: h, viewBox: [cx, cy, cw, ch].map(n).join(' ') }, el('image', { href: FOTO, width: FOTO_L, height: FOTO_A })),
      o.tom && el('rect', { class: `d-tom--${o.tom}`, x, y, width: w, height: h }));
  }

  /** Retângulo com os dois cantos de cima arredondados: a forma da foto que encosta no topo de um cartão. */
  static topoRedondo(x, y, w, h, r) {
    return `M${n(x)} ${n(y + h)}V${n(y + r)}a${n(r)} ${n(r)} 0 0 1 ${n(r)}${n(-r)}h${n(w - 2 * r)}a${n(r)} ${n(r)} 0 0 1 ${n(r)} ${n(r)}V${n(y + h)}z`;
  }

  /** O ponteiro do mouse, com a ponta em x, y. */
  ponteiro(x, y, o = {}) {
    const escala = o.escala || 1.25;
    return el('path', { class: 'd-seta', transform: `translate(${n(x - 3.2 * escala)} ${n(y - 1.8 * escala)}) scale(${n(escala)})`, d: ICONES.cursor.d });
  }

  /** Anel roxo em volta do que está escolhido; ele se traça na vez k. */
  anel(x, y, w, h, rx, k = 0) {
    return el('rect', { class: 'd-fio d-traca', style: `--k: ${n(k)}`, pathLength: 1, x, y, width: w, height: h, rx });
  }

  /** Círculo com um ícone no meio. o: tom (folha, cor, suave, ok), tam (do ícone), semSombra, alta. */
  selo(cx, cy, r, icone, o = {}) {
    const tom = o.tom || 'folha';
    const fundo = { folha: 'd-folha', cor: 'd-cor', suave: 'd-suave', ok: 'd-ok', coluna: 'd-coluna' }[tom];
    const cor = o.cor ?? { folha: 'cor', cor: 'claro', suave: 'cor', ok: 'claro', coluna: 'suave' }[tom];
    const tam = o.tam || Math.round(r * 1.15);
    const forma = el('circle', { class: fundo, cx, cy, r });
    return [
      o.semSombra ? forma : el('g', { class: o.alta ? 'd-sombra d-sombra--alta' : 'd-sombra' }, forma),
      this.icone(icone, cx - tam / 2, cy - tam / 2, { tam, cor }),
    ];
  }

  /** O caminho de um arco de círculo, em graus a partir do alto, no sentido do relógio. */
  static arco(cx, cy, r, de, ate) {
    const ponto = (graus) => { const a = (graus - 90) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
    const [x0, y0] = ponto(de);
    const [x1, y1] = ponto(ate);
    return `M${n(x0)} ${n(y0)}A${n(r)} ${n(r)} 0 ${ate - de > 180 ? 1 : 0} 1 ${n(x1)} ${n(y1)}`;
  }

  /** Para o desenho se o rótulo não couber na largura dada, em nenhum dos idiomas. */
  cabe(rotulo, maximo, tam = 10, peso = 700) {
    const w = this.larg(rotulo, tam, peso);
    if (w > maximo) throw new Error(`Ficha ${this.indice}: "${[].concat(rotulo).join(' / ')}" tem ${n(w)} de largura e o lugar tem ${n(maximo)}.`);
  }

  /** Fecha o desenho: junta os recortes e as peças no <svg>. */
  fechar(pecas) {
    const dentro = [pecas].flat(Infinity).filter(Boolean).join('');
    const defs = this.recortes.length ? el('defs', {}, this.recortes) : '';
    return `<svg class="desenho" viewBox="0 0 360 216" aria-hidden="true">${defs}${dentro}</svg>`;
  }
}

module.exports = { Cena, largura, el, n, ICONES };

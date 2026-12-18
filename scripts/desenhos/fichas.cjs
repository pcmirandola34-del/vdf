// Os quinze desenhos das fichas de Resultados, na ordem da página. Como rodar:
// no começo de desenhos.cjs. As peças (c.folha, c.foto, c.etiqueta...) estão em
// pecas.cjs.
//
// Cada desenho mostra, como uma tela de produto em miniatura, o que a frase da
// ficha diz. É enfeite (aria-hidden): os nomes, códigos e horários são de
// exemplo, e nenhum número é resultado prometido. Rótulo com letra ou número
// vai para os dois idiomas: 'texto' quando é igual, ['português', 'inglês']
// quando muda.
//
// A ordem das peças é a de pintar: o que vem depois fica por cima. O "k" é a vez
// de cada peça na entrada (a cada 0,1 s), quando a ficha aparece.

const { Cena, el, n } = require('./pecas.cjs');

// Pedaços da foto de pedra (x, y, largura na foto de 900 por 675) e o tom por cima.
// A foto só é nítida de x = 350 para a direita: os recortes ficam lá.
const PEDRAS = {
  taj: { nome: 'Taj Mahal', corte: [470, 40, 300] },
  calacatta: { nome: 'Calacatta', corte: [600, 120, 280], tom: 'clara' },
  nero: { nome: 'Nero Marquina', corte: [640, 330, 250], tom: 'escura' },
  alpi: { nome: 'Verde Alpi', corte: [620, 380, 270], tom: 'verde' },
  patagonia: { nome: ['Patagônia', 'Patagonia'], corte: [380, 380, 300] },
  rosa: { nome: 'Rosa Aurora', corte: [560, 20, 300], tom: 'rosa' },
};
const pedra = (c, qual, x, y, w, h, o = {}) => c.foto(x, y, w, h, { corte: PEDRAS[qual].corte, tom: PEDRAS[qual].tom, ...o });

const DISPONIVEL = ['Disponível', 'Available'];
const RESERVADO = ['Reservado', 'Reserved'];
const QUALIFICADO = ['Qualificado', 'Qualified'];

/* 1. Catálogo digital inteligente: o catálogo próprio, aberto a qualquer hora */
function catalogo(c) {
  const colunas = [40, 136, 232];
  const fileira1 = ['taj', 'calacatta', 'nero'];
  const fileira2 = ['alpi', 'patagonia', 'rosa'];
  return [
    c.janela(28, 26, 304, 214),
    c.ret('d-coluna', 76, 32, 170, 14, 7),
    c.icone('cadeado', 81, 34.5, { tam: 9, cor: 'suave' }),
    c.tc(93, 39, ['catalogo.suaempresa.com', 'catalog.yourcompany.com'], { tam: 8, peso: 600, cor: 'suave' }),
    // Os filtros: o primeiro está ligado
    c.ret('d-cor', 40, 61, 36, 11, 5.5), c.ret('d-coluna', 81, 61, 46, 11, 5.5), c.ret('d-coluna', 132, 61, 38, 11, 5.5), c.ret('d-coluna', 175, 61, 42, 11, 5.5),
    c.icone('lupa', 306, 59, { tam: 14, cor: 'suave' }),
    fileira1.map((qual, i) => c.entra(i * 0.8, [
      pedra(c, qual, colunas[i], 82, 88, 54, { rx: 7 }),
      c.t(colunas[i] + 1, 150, PEDRAS[qual].nome, { peso: 800 }),
      i !== 1 && [c.circ('d-ok', colunas[i] + 4.5, 160.5, 3), c.tc(colunas[i] + 12, 160.5, DISPONIVEL, { tam: 9, peso: 600, cor: 'ok' })],
    ])),
    fileira2.map((qual, i) => c.entra(2 + i * 0.8, pedra(c, qual, colunas[i], 186, 88, 54, { rx: 7 }))),
    // A do meio está escolhida: o anel, o botão e o ponteiro
    c.anel(131.5, 77.5, 97, 98, 10, 3),
    c.entra(4, c.botao(137, 155, 86, 15, ['Reservar', 'Reserve'])),
    c.entra(5, c.ponteiro(212, 164)),
    c.entra(6, c.etiqueta(346, 13, ['Online 24 h', 'Online 24/7'], { tom: 'folha', ponto: true, ancora: 'fim', sombra: true, h: 24, tam: 10, pad: 11 })),
  ];
}

/* 2. Catálogo integrado ao estoque: a reserva do catálogo é a do estoque */
function estoque(c) {
  const linhas = [
    ['taj', 'B-4811', DISPONIVEL, 'ok'],
    ['calacatta', 'B-4812', RESERVADO, 'cheio'],
    ['nero', 'B-4813', DISPONIVEL, 'ok'],
    ['alpi', 'B-4814', ['Vendido', 'Sold'], 'neutro'],
  ];
  return [
    c.t(24, 26, ['ESTOQUE', 'INVENTORY'], { tam: 8, cor: 'suave', caixa: true }),
    c.t(240, 26, ['CATÁLOGO', 'CATALOG'], { tam: 8, cor: 'suave', caixa: true }),
    c.folha(22, 34, 164, 158, { rx: 12 }),
    linhas.map(([qual, codigo, estado, tom], i) => {
      const y = 42 + i * 36;
      return [
        i === 1 && c.ret('d-suave', 28, y - 1, 152, 32, 8),
        pedra(c, qual, 36, y + 4, 30, 22, { rx: 4 }),
        c.t(74, y + 13, codigo, { tam: 9 }),
        c.barra(74, y + 19, 26, { h: 4, classe: i === 1 ? 'd-apagado' : 'd-linha' }),
        c.etiqueta(174, y + 7, estado, { ancora: 'fim', tom, h: 16, tam: 8, pad: 6 }),
      ];
    }),
    // O fio da linha reservada até o cartão do catálogo, com a sincronia no meio
    c.fio('M186 93H240', { k: 1 }),
    c.entra(2, c.selo(213, 93, 12, 'sinc', { tam: 14 })),
    c.entra(3, [
      c.folha(240, 34, 98, 158, { rx: 12 }),
      pedra(c, 'calacatta', 240, 34, 98, 86, { forma: Cena.topoRedondo(240, 34, 98, 86, 12), corte: [560, 100, 300] }),
      c.t(250, 138, PEDRAS.calacatta.nome, { peso: 800 }),
      c.t(250, 151, 'B-4812', { tam: 8, peso: 600, cor: 'suave' }),
      c.etiqueta(250, 160, RESERVADO, { tom: 'cheio', icone: 'visto', h: 20, tam: 9, pad: 8 }),
    ]),
  ];
}

/* 3. Tabelas de preços personalizadas: um material, um preço por perfil de comprador */
function precos(c) {
  const perfis = [
    [['Distribuidor', 'Distributor'], 'US$ 86'],
    [['Marmoraria', 'Fabricator'], 'US$ 94'],
    [['Construtora', 'Builder'], 'US$ 102'],
  ];
  return [
    c.folha(22, 38, 116, 140, { rx: 12 }),
    pedra(c, 'taj', 22, 38, 116, 88, { forma: Cena.topoRedondo(22, 38, 116, 88, 12), corte: [440, 20, 380] }),
    c.t(34, 145, PEDRAS.taj.nome, { peso: 800 }),
    c.t(34, 160, ['Quartzito · m²', 'Quartzite · m²'], { tam: 8, peso: 600, cor: 'suave' }),
    perfis.map(([perfil, preco], i) => {
      const y = 25 + i * 58;
      const meio = i === 1;
      return [
        c.fio(`M138 108C174 108 166 ${y + 21} 202 ${y + 21}`, { neutro: !meio, k: i * 0.6 }),
        c.entra(1 + i * 0.8, [
          c.folha(202, y, 136, 42, { rx: 10, classe: meio ? 'd-cor' : 'd-folha' }),
          c.avatar(223, y + 21, 12, { tom: meio ? 'folha' : 'coluna' }),
          c.t(243, y + 17, perfil, { tam: 9, peso: 600, cor: meio ? 'claro' : 'suave' }),
          c.t(243, y + 33, preco, { tam: 13, peso: 800, cor: meio ? 'claro' : undefined }),
          c.icone('etiqueta', 312, y + 13, { cor: meio ? 'claro' : 'suave' }),
        ]),
      ];
    }),
    c.circ('d-cor', 138, 108, 4.5),
  ];
}

/* 4. Ofertas automatizadas: uma oferta vai sozinha para a base de clientes */
function ofertas(c) {
  const linhas = [42, 82, 122, 162];
  return [
    c.folha(22, 28, 124, 160, { rx: 12 }),
    pedra(c, 'patagonia', 22, 28, 124, 80, { forma: Cena.topoRedondo(22, 28, 124, 80, 12) }),
    c.etiqueta(32, 38, ['OFERTA', 'OFFER'], { tom: 'cheio', h: 16, tam: 8, pad: 7 }),
    c.t(34, 126, PEDRAS.patagonia.nome, { peso: 800 }),
    c.t(34, 139, ['12 chapas', '12 slabs'], { tam: 8, peso: 600, cor: 'suave' }),
    c.botao(34, 150, 100, 24, ['Enviar oferta', 'Send offer'], { rx: 7 }),
    c.fio('M146 102H168', { k: 0 }),
    linhas.map((y, i) => c.fio(`M190 102C214 102 206 ${y} 230 ${y}`, { k: 1 + i * 0.5, fino: true })),
    c.entra(0.6, c.selo(179, 102, 12, 'raio', { tom: 'cor', tam: 13 })),
    linhas.map((y, i) => c.entra(2 + i * 0.6, [
      c.folha(230, y - 16, 108, 32, { rx: 9 }),
      c.avatar(248, y, 10, { tom: i === 1 ? 'suave' : 'coluna' }),
      c.barra(264, y - 7, [44, 36, 48, 32][i], { classe: 'd-apagado', h: 5 }),
      c.barra(264, y + 3, [28, 24, 32, 22][i], { h: 4 }),
      c.visto(322, y, 7),
    ])),
    c.entra(5, c.t(284, 197, ['+ 120 clientes', '+ 120 customers'], { tam: 9, peso: 600, cor: 'suave', ancora: 'meio' })),
  ];
}

/* 5. Pipeline comercial: cada negociação numa etapa, e uma delas avançando */
function pipeline(c) {
  const etapas = [['Cotação', 'Quote'], ['Negociação', 'Negotiation'], ['Proposta', 'Proposal'], ['Fechado', 'Won']];
  const x = (i) => 22 + i * 80;
  const cartao = (cx, cy, o = {}) => [
    c.ret('d-folha d-borda', cx, cy, 62, 36, 7),
    c.avatar(cx + 12, cy + 12, 6.5, { tom: o.tom || 'coluna' }),
    c.barra(cx + 23, cy + 7, o.a || 28, { classe: 'd-apagado', h: 4.5 }),
    c.barra(cx + 23, cy + 15, o.b || 18, { h: 4 }),
    c.barra(cx + 8, cy + 27, o.c || 34, { h: 4 }),
  ];
  etapas.forEach((e) => c.cabe(e, 52, 8));
  return [
    c.folha(14, 20, 332, 220, { rx: 12 }),
    etapas.map((etapa, i) => [
      c.circ(['d-apagado', 'd-apagado', 'd-cor', 'd-ok'][i], x(i) + 9, 37, 3),
      c.tc(x(i) + 17, 37, etapa, { tam: 8, cor: i === 2 ? 'cor' : undefined }),
      c.ret('d-coluna', x(i), 48, 74, 200, 9),
    ]),
    c.entra(0, cartao(x(0) + 6, 54)),
    c.entra(0.5, cartao(x(0) + 6, 96, { a: 22, b: 24, c: 28, tom: 'suave' })),
    c.entra(1, cartao(x(0) + 6, 138, { a: 30, b: 14, c: 38 })),
    c.entra(1.5, cartao(x(1) + 6, 54, { a: 24, b: 20, c: 30, tom: 'suave' })),
    c.entra(2, cartao(x(1) + 6, 96, { a: 30, b: 16 })),
    c.ret('d-vaga', x(1) + 6.5, 138.5, 61, 35, 7),
    c.entra(2.5, cartao(x(2) + 6, 54, { a: 26, b: 22, c: 26 })),
    c.entra(3, [
      cartao(x(3) + 6, 54, { a: 28, b: 16, c: 30, tom: 'suave' }),
      c.visto(x(3) + 58, 80, 6.5),
    ]),
    c.entra(3.4, [
      cartao(x(3) + 6, 96, { a: 22, b: 20, c: 36 }),
      c.visto(x(3) + 58, 122, 6.5),
    ]),
    // A negociação que avança: saiu da vaga pontilhada e vai para "Proposta"
    c.fio('M170 156C200 156 204 150 212 136', { k: 3.5 }),
    c.entra(4.5, el('g', { transform: 'rotate(-5 220 116)' }, [
      el('g', { class: 'd-sombra d-sombra--alta' }, c.ret('d-cor', 188, 98, 64, 38, 7)),
      c.avatar(200, 110, 6.5, { tom: 'folha' }),
      c.barra(211, 105, 30, { classe: 'd-branca', h: 4.5 }),
      el('rect', { class: 'd-branca d-vazada', x: 211, y: 113, width: 20, height: 4, rx: 2 }),
      el('rect', { class: 'd-branca d-vazada', x: 196, y: 125, width: 36, height: 4, rx: 2 }),
    ])),
    c.entra(5.2, c.ponteiro(238, 128)),
  ];
}

/* 6. Atendimento multicanal: os canais caem numa caixa de entrada só */
function multicanal(c) {
  const canais = [['balao', 54], ['carta', 108], ['camera', 162]];
  const linhas = [[58, '09:12'], [102, '09:05'], [146, '08:47']];
  return [
    canais.map(([, y], i) => c.fio(`M68 ${y}C98 ${y} 92 108 122 108`, { neutro: i !== 0, k: i * 0.6 })),
    canais.map(([icone, y], i) => c.entra(i * 0.6, c.selo(46, y, 21, icone, { tam: 20, cor: i === 0 ? 'cor' : 'suave' }))),
    c.janela(122, 24, 216, 174, { semPontos: true, cabeca: 28 }),
    c.t(136, 43, ['Conversas', 'Inbox'], { tam: 11.5, peso: 800 }),
    c.etiqueta(326, 30, ['3 novas', '3 new'], { ancora: 'fim', tom: 'cor', h: 16, tam: 8, pad: 7 }),
    linhas.map(([y, hora], i) => c.entra(1.2 + i * 0.8, [
      i === 0 && c.ret('d-suave', 128, y - 1, 204, 40, 9),
      c.avatar(149, y + 19, 12, { tom: i === 0 ? 'cor' : 'coluna' }),
      c.circ('d-folha', 158, y + 28, 7),
      c.icone(canais[i][0], 153.5, y + 23.5, { tam: 9, cor: 'cor' }),
      c.barra(172, y + 10, [62, 50, 56][i], { classe: i === 0 ? 'd-tinta' : 'd-apagado', h: 5 }),
      c.barra(172, y + 23, [100, 84, 92][i], { classe: i === 0 ? 'd-apagado' : 'd-linha', h: 4.5 }),
      c.t(324, y + 15, hora, { tam: 8, peso: 600, cor: 'suave', ancora: 'fim' }),
      i === 0 && c.circ('d-cor', 320, y + 26, 3.5),
    ])),
  ];
}

/* 7. Agentes de IA: a demanda chega a qualquer hora, é qualificada e vai para o vendedor */
function agentes(c) {
  const fusos = [[['BRASIL', 'BRAZIL'], '22:10', 'lua'], [['EUA', 'USA'], '20:10', 'lua'], ['CHINA', '09:10', 'sol']];
  return [
    fusos.map((_, i) => c.fio(`M100 ${50 + i * 56}C124 ${50 + i * 56} 120 100 144 100`, { neutro: i !== 2, k: i * 0.5 })),
    fusos.map(([lugar, hora, icone], i) => {
      const y = 30 + i * 56;
      return c.entra(i * 0.5, [
        c.folha(20, y, 80, 40, { rx: 10 }),
        c.icone(icone, 29, y + 12, { cor: icone === 'sol' ? 'cor' : 'suave' }),
        c.t(52, y + 16, lugar, { tam: 8, cor: 'suave', caixa: true }),
        c.t(52, y + 31, hora, { tam: 11.5, peso: 800 }),
      ]);
    }),
    c.fio('M200 100C224 100 216 66 240 66', { k: 3 }),
    c.entra(1.6, [
      c.circ('d-suave', 172, 100, 36),
      el('g', { class: 'd-sombra d-sombra--alta' }, c.circ('d-cor', 172, 100, 27)),
      c.icone('faisca', 158, 86, { tam: 28, cor: 'claro' }),
      c.t(172, 153, ['Agente de IA', 'AI agent'], { tam: 9, peso: 800, ancora: 'meio' }),
      c.etiqueta(172, 159, ['Ativo', 'Active'], { tom: 'ok', ponto: true, ancora: 'meio', h: 16, tam: 8, pad: 7 }),
    ]),
    c.entra(3.6, [
      c.folha(240, 38, 100, 56, { rx: 10 }),
      c.avatar(257, 56, 9, { tom: 'suave' }),
      c.barra(272, 50, 46, { classe: 'd-apagado', h: 5 }),
      c.barra(272, 59, 30, { h: 4 }),
      c.etiqueta(249, 71, QUALIFICADO, { tom: 'ok', icone: 'visto', h: 16, tam: 8, pad: 6 }),
    ]),
    c.fio('M290 94V128', { k: 4.4 }),
    c.entra(5, [
      c.folha(240, 128, 100, 44, { rx: 10 }),
      c.avatar(260, 150, 12, { tom: 'cor' }),
      c.t(279, 147, ['Vendedor', 'Sales rep'], { tam: 9, peso: 800 }),
      c.barra(279, 153, 40, { h: 4.5 }),
    ]),
  ];
}

/* 8. Automações comerciais: um gatilho, uma espera e três ações que saem sozinhas */
function automacoes(c) {
  const acoes = [['carta', 'Follow-up'], ['tarefa', ['Tarefa', 'Task']], ['sino', ['Aviso', 'Alert']]];
  const x = (i) => 20 + i * 110;
  return [
    c.fio('M180 60V80', { k: 0.6 }),
    c.fio('M180 100V114', { k: 1.6 }),
    c.fio('M180 114H78a8 8 0 0 0-8 8V134', { k: 2 }),
    c.fio('M180 114V134', { k: 2 }),
    c.fio('M180 114H282a8 8 0 0 1 8 8V134', { k: 2 }),
    c.folha(104, 20, 152, 40, { rx: 11 }),
    c.selo(126, 40, 12, 'raio', { tom: 'cor', tam: 13, semSombra: true }),
    c.t(146, 35, ['GATILHO', 'TRIGGER'], { tam: 8, cor: 'suave', caixa: true }),
    c.t(146, 49, ['Proposta enviada', 'Proposal sent'], { tam: 9, peso: 800 }),
    c.entra(1, c.etiqueta(180, 80, ['Esperar 2 dias', 'Wait 2 days'], { tom: 'folha', icone: 'relogio', ancora: 'meio', h: 20, tam: 9, pad: 10, sombra: true })),
    acoes.map(([icone, nome], i) => c.entra(2.6 + i * 0.6, [
      c.folha(x(i), 134, 100, 56, { rx: 11 }),
      c.selo(x(i) + 20, 154, 11, icone, { tom: 'suave', tam: 13, semSombra: true }),
      c.tc(x(i) + 37, 154, nome, { tam: 9, peso: 800 }),
      c.barra(x(i) + 11, 174, 52, { h: 4.5 }),
      c.visto(x(i) + 86, 176, 6.5),
    ])),
  ];
}

/* 9. Relatórios e indicadores: o desempenho, a conversão e cada vendedor num painel */
function relatorios(c) {
  // O último ponto é o que ganha destaque: a linha não passa por baixo do aviso
  const pontos = [[42, 164], [66, 150], [90, 156], [114, 136], [138, 142], [162, 118], [182, 108], [200, 90]];
  const curva = pontos.map(([px, py], i) => (i ? `L${px} ${py}` : `M${px} ${py}`)).join('');
  return [
    c.janela(22, 22, 316, 178, { semPontos: true, cabeca: 30 }),
    c.t(36, 42, ['Desempenho', 'Performance'], { tam: 11.5, peso: 800 }),
    c.etiqueta(326, 29, ['30 dias', '30 days'], { ancora: 'fim', h: 16, tam: 8, pad: 7 }),
    // O gráfico de negociações
    c.t(36, 72, ['Negociações', 'Deals'], { tam: 8, cor: 'suave' }),
    [100, 126, 152].map((y) => c.ret('d-risco', 36, y, 172, 1)),
    c.ret('d-linha', 36, 178, 172, 1),
    c.caminho('d-area', `${curva}V178H42z`),
    el('path', { class: 'd-fio d-traca', style: '--k: 1', pathLength: 1, d: curva }),
    c.entra(2.6, [
      c.circ('d-cor', 200, 90, 5.5),
      c.circ('d-branca', 200, 90, 2.2),
      c.etiqueta(208, 62, ['Semana 4', 'Week 4'], { tom: 'tinta', ancora: 'fim', h: 16, tam: 8, pad: 7 }),
    ]),
    // A conversão
    c.ret('d-campo', 220, 62, 106, 54, 9),
    el('circle', { class: 'd-contorno d-contorno--grosso', cx: 246, cy: 89, r: 14 }),
    el('path', { class: 'd-fio d-fio--grosso d-traca', style: '--k: 2', pathLength: 1, d: Cena.arco(246, 89, 14, 0, 245) }),
    c.t(270, 86, ['Conversão', 'Conversion'], { tam: 8 }),
    c.barra(270, 93, 34, { classe: 'd-cor', h: 5 }),
    // Por vendedor
    c.ret('d-campo', 220, 124, 106, 64, 9),
    c.t(230, 138, ['Por vendedor', 'By sales rep'], { tam: 8, cor: 'suave' }),
    [[150, 62, 'd-cor', 'cor'], [164, 46, 'd-apagado', 'coluna'], [178, 32, 'd-apagado', 'coluna']].map(([y, w, classe, tom], i) => c.entra(3 + i * 0.5, [
      c.avatar(234, y, 4.5, { tom }),
      c.barra(244, y - 3, w, { classe, h: 6 }),
    ])),
  ];
}

/* 10. CRM e gestão de clientes: a ficha do cliente, com preferências e histórico, à vista da equipe */
function crm(c) {
  const preferencias = [[['Quartzito', 'Quartzite'], 'cor'], [['Polido', 'Polished'], 'neutro'], ['2 cm', 'neutro']];
  const historico = [[['Compra', 'Purchase'], 'd-cor', 96], [['Cotação', 'Quote'], 'd-apagado', 70], [['Visita', 'Visit'], 'd-apagado', 84]];
  let xp = 50;
  return [
    c.ret('d-coluna', 58, 18, 244, 40, 10),
    el('rect', { class: 'd-folha d-fundo2', x: 46, y: 26, width: 268, height: 40, rx: 10 }),
    c.folha(34, 34, 292, 206, { rx: 12 }),
    c.avatar(62, 62, 16, { tom: 'suave' }),
    c.t(86, 59, ['Distribuidor · EUA', 'Distributor · USA'], { peso: 800 }),
    c.t(86, 72, ['Cliente desde 2019', 'Customer since 2019'], { tam: 8, peso: 600, cor: 'suave' }),
    // A equipe que vê a ficha
    c.entra(1, [0, 1, 2].map((i) => c.avatar(276 + i * 13, 62, 9, { tom: ['coluna', 'suave', 'cor'][i], anel: true }))),
    c.ret('d-risco', 34, 86, 292, 1),
    c.t(50, 103, ['PREFERÊNCIAS', 'PREFERENCES'], { tam: 8, cor: 'suave', caixa: true }),
    preferencias.map(([rotulo, tom], i) => {
      const o = { tom, h: 18, tam: 9, pad: 9 };
      const peca = c.entra(1.5 + i * 0.5, c.etiqueta(xp, 110, rotulo, o));
      xp += c.etiquetaL(rotulo, o) + 6;
      return peca;
    }),
    c.t(50, 148, ['HISTÓRICO', 'HISTORY'], { tam: 8, cor: 'suave', caixa: true }),
    c.caminho('d-contorno d-contorno--fino', 'M56 162V206'),
    historico.map(([rotulo, ponto, w], i) => c.entra(3 + i * 0.6, [
      c.circ(`${ponto} d-anel`, 56, 162 + i * 22, 5),
      c.tc(70, 162 + i * 22, rotulo, { tam: 9 }),
      c.barra(122, 159.5 + i * 22, w, { h: 5 }),
      c.barra(282, 159.5 + i * 22, 28, { classe: 'd-coluna', h: 5 }),
    ])),
  ];
}

/* 11. Campanhas automatizadas: quem parou de comprar recebe a campanha e volta */
function campanhas(c) {
  return [
    c.caminho('d-pontos', 'M300 152C300 206 64 206 64 172'),
    c.folha(20, 44, 92, 126, { rx: 12 }),
    c.icone('funil', 31, 55, { tam: 13, cor: 'cor' }),
    c.tc(49, 61.5, ['Inativos', 'Inactive'], { tam: 9, peso: 800 }),
    c.ret('d-risco', 20, 74, 92, 1),
    [0, 1, 2].map((i) => [
      c.avatar(38, 94 + i * 26, 9, { tom: 'coluna' }),
      c.barra(53, 88 + i * 26, [44, 36, 48][i], { classe: 'd-apagado', h: 4.5 }),
      c.barra(53, 96 + i * 26, [28, 24, 20][i], { h: 4 }),
    ]),
    c.fio('M112 106H140', { k: 0.4 }),
    c.entra(1, [
      c.folha(140, 24, 102, 160, { rx: 12 }),
      pedra(c, 'alpi', 140, 24, 102, 72, { forma: Cena.topoRedondo(140, 24, 102, 72, 12) }),
      c.barra(152, 108, 60, { classe: 'd-tinta', h: 5 }),
      c.barra(152, 120, 78, { h: 4.5 }),
      c.barra(152, 129, 54, { h: 4.5 }),
      c.botao(152, 146, 78, 24, ['Ver materiais', 'See materials'], { tam: 8, rx: 7 }),
    ]),
    c.entra(1.6, c.selo(242, 28, 12, 'enviar', { tom: 'cor', tam: 13 })),
    c.fio('M242 106H270', { k: 2.4 }),
    c.entra(3, [
      el('g', { class: 'd-sombra' }, c.circ('d-folha', 302, 96, 24)),
      c.avatar(302, 96, 19, { tom: 'cor' }),
      c.circ('d-folha', 319, 111, 9.5),
      c.visto(319, 111, 7.5),
      c.etiqueta(302, 130, ['Reativado', 'Won back'], { tom: 'ok', ancora: 'meio', h: 18, tam: 9, pad: 9 }),
    ]),
    c.entra(4, c.selo(182, 197, 11, 'repetir', { tam: 13 })),
  ];
}

/* 12. Landing pages e formulários: a página que capta o contato, de qualquer mercado */
function landing(c) {
  const campos = [['Nome', 'Name'], ['E-mail', 'Email'], ['País', 'Country']];
  return [
    c.janela(24, 28, 312, 212),
    c.ret('d-coluna', 72, 34, 150, 14, 7),
    c.icone('cadeado', 77, 36.5, { tam: 9, cor: 'suave' }),
    c.tc(89, 41, ['suaempresa.com/quartzitos', 'yourcompany.com/quartzite'], { tam: 8, peso: 600, cor: 'suave' }),
    pedra(c, 'taj', 36, 64, 140, 92, { rx: 8, corte: [480, 40, 400] }),
    c.barra(36, 168, 118, { classe: 'd-tinta', h: 6 }),
    c.barra(36, 181, 86, { h: 5 }),
    c.barra(36, 192, 104, { h: 5 }),
    campos.map((rotulo, i) => c.entra(1 + i * 0.6, [
      c.ret('d-campo', 190, 64 + i * 28, 134, 22, 6),
      c.tc(200, 75 + i * 28, rotulo, { tam: 9, peso: 600, cor: 'suave' }),
      i === 2 && c.icone('globo', 304, 69 + i * 28, { tam: 12, cor: 'suave' }),
    ])),
    c.entra(3, c.botao(190, 150, 134, 24, ['Receber catálogo', 'Get the catalog'], { rx: 7 })),
    c.entra(4, c.ponteiro(311, 167)),
    c.entra(5, [
      c.folha(226, 8, 122, 36, { rx: 10, alta: true }),
      c.avatar(244, 26, 10, { tom: 'cor' }),
      c.t(260, 23, ['Novo contato', 'New lead'], { tam: 9, peso: 800 }),
      c.circ('d-ok', 263, 32, 2.5),
      c.t(269, 35, QUALIFICADO, { tam: 8, peso: 600, cor: 'ok' }),
    ]),
  ];
}

// O miolo de um código QR de mentira: quadradinhos sorteados sempre do mesmo jeito
function qrCode(x, y, lado, modulos) {
  let semente = 20261218;
  const sorte = () => { semente = (semente * 1664525 + 1013904223) % 4294967296; return semente / 4294967296; };
  const m = lado / modulos;
  const noOlho = (i, j) => (i < 8 && j < 8) || (i >= modulos - 8 && j < 8) || (i < 8 && j >= modulos - 8);
  let d = '';
  for (let j = 0; j < modulos; j++) {
    for (let i = 0; i < modulos; i++) {
      if (noOlho(i, j) || sorte() < 0.52) continue;
      let fim = i;
      while (fim + 1 < modulos && !noOlho(fim + 1, j) && sorte() >= 0.52) fim++;
      d += `M${n(x + i * m)} ${n(y + j * m)}h${n((fim - i + 1) * m)}v${n(m)}h${n(-(fim - i + 1) * m)}z`;
      i = fim;
    }
  }
  const olho = (ox, oy) => [
    el('rect', { class: 'd-olho', x: ox + m / 2, y: oy + m / 2, width: 6 * m, height: 6 * m, rx: 2.5 }),
    el('rect', { class: 'd-tinta', x: ox + 2 * m, y: oy + 2 * m, width: 3 * m, height: 3 * m, rx: 1.5 }),
  ];
  return [el('path', { class: 'd-tinta', d }), olho(x, y), olho(x + lado - 7 * m, y), olho(x, y + lado - 7 * m)];
}

/* 13. QR Codes e links inteligentes: na feira, a leitura salva o contato e dispara o follow-up */
function qr(c) {
  return [
    c.folha(26, 20, 124, 178, { rx: 12 }),
    c.t(88, 38, ['FEIRA', 'TRADE SHOW'], { tam: 8, cor: 'suave', caixa: true, ancora: 'meio' }),
    qrCode(46, 50, 84, 21),
    c.entra(1, [
      c.caminho('d-fio', 'M40 60V50a6 6 0 0 1 6-6h10M120 44h10a6 6 0 0 1 6 6v10M136 124v10a6 6 0 0 1-6 6h-10M56 140H46a6 6 0 0 1-6-6v-10'),
      c.ret('d-leitura', 40, 78, 96, 22, 0),
      c.ret('d-cor', 38, 99, 100, 2.5, 1.25),
    ]),
    c.t(88, 164, ['Aponte a câmera', 'Point your camera'], { tam: 8, peso: 600, cor: 'suave', ancora: 'meio' }),
    c.barra(63, 174, 50, { h: 4.5 }),
    c.fio('M150 96C184 96 180 68 214 68', { k: 2 }),
    c.entra(3, [
      c.folha(214, 40, 126, 56, { rx: 11 }),
      c.avatar(235, 68, 13, { tom: 'suave' }),
      c.t(255, 65, ['Contato salvo', 'Contact saved'], { tam: 9, peso: 800 }),
      c.barra(255, 72, 52, { h: 4.5 }),
      c.circ('d-folha', 334, 44, 10),
      c.visto(334, 44, 8),
    ]),
    c.fio('M277 96V124', { k: 4 }),
    c.entra(4.4, c.selo(277, 110, 9.5, 'raio', { tom: 'cor', tam: 11 })),
    c.entra(5, [
      c.folha(214, 124, 126, 56, { rx: 11 }),
      c.selo(235, 152, 13, 'carta', { tom: 'suave', tam: 15, semSombra: true }),
      c.t(255, 149, 'Follow-up', { tam: 9, peso: 800 }),
      c.t(255, 161, ['enviado na hora', 'sent right away'], { tam: 8, peso: 600, cor: 'suave' }),
    ]),
  ];
}

/* 14. Calendários inteligentes: as reuniões repartidas entre os vendedores, com lembrete */
function calendario(c) {
  const dias = ['15', '16', '17', '18', '19'];
  const horas = ['09:00', '10:00', '11:00', '12:00'];
  const col = (i) => 64 + i * 53;
  // [dia, y, altura, tom]
  const reunioes = [[0, 86, 24, 'suave'], [0, 142, 22, 'tinta'], [1, 100, 36, 'cor'], [2, 86, 22, 'tinta'], [2, 128, 34, 'suave'], [3, 114, 24, 'cor'], [4, 86, 36, 'suave'], [4, 150, 22, 'tinta']];
  const CORES = { suave: ['d-suave', 'd-cor', 'suave'], tinta: ['d-tinta', 'd-branca d-vazada', 'tinta'], cor: ['d-cor', 'd-branca', 'cor'] };
  return [
    c.janela(22, 22, 316, 182, { semPontos: true, cabeca: 28 }),
    c.icone('calendario', 34, 28.5, { tam: 15, cor: 'cor' }),
    c.t(55, 41, ['Agenda', 'Calendar'], { tam: 11.5, peso: 800 }),
    [0, 1, 2].map((i) => c.avatar(288 + i * 13, 36, 8.5, { tom: ['tinta', 'cor', 'suave'][i], anel: true })),
    dias.map((dia, i) => [
      i === 2 && c.circ('d-cor', col(i) + 24, 65, 9),
      c.tc(col(i) + 24, 65, dia, { tam: 9, ancora: 'meio', cor: i === 2 ? 'claro' : 'suave' }),
    ]),
    horas.map((hora, j) => [
      c.ret('d-risco', 64, 82 + j * 28, 262, 1),
      c.tc(34, 82 + j * 28, hora, { tam: 8, peso: 600, cor: 'suave' }),
    ]),
    reunioes.map(([dia, y, h, tom], i) => c.entra(0.5 + i * 0.4, [
      c.ret(CORES[tom][0], col(dia), y, 48, h, 6),
      c.avatar(col(dia) + 10, y + 10, 5.5, { tom: tom === 'suave' ? 'cor' : 'folha' }),
      el('rect', { class: CORES[tom][1], x: col(dia) + 19, y: y + 7.5, width: [20, 16, 22, 18, 20, 16, 22, 18][i], height: 4.5, rx: 2.25 }),
    ])),
    c.entra(4.5, [
      c.folha(226, 170, 124, 38, { rx: 11, alta: true }),
      c.selo(246, 189, 11, 'sino', { tom: 'cor', tam: 13, semSombra: true }),
      c.t(264, 186, ['Lembrete', 'Reminder'], { tam: 9, peso: 800 }),
      c.t(264, 198, ['em 15 min', 'in 15 min'], { tam: 8, peso: 600, cor: 'suave' }),
    ]),
  ];
}

/* 15. Gestão de mídias sociais: a publicação planejada, as interações e a resposta que sai sozinha */
function social(c) {
  const planejado = [['taj', ['Seg · 09:00', 'Mon · 09:00']], ['nero', ['Qua · 14:00', 'Wed · 14:00']], ['alpi', ['Sex · 10:30', 'Fri · 10:30']]];
  return [
    c.folha(20, 34, 130, 152, { rx: 12 }),
    c.icone('calendario', 31, 43, { tam: 13, cor: 'cor' }),
    c.tc(49, 49.5, ['Planejado', 'Scheduled'], { tam: 9, peso: 800 }),
    c.ret('d-risco', 20, 64, 130, 1),
    planejado.map(([qual, quando], i) => {
      const y = 73 + i * 37;
      return [
        i === 0 && c.ret('d-suave', 26, y - 4, 118, 36, 8),
        pedra(c, qual, 32, y, 28, 28, { rx: 6 }),
        c.t(68, y + 12, quando, { tam: 8 }),
        c.barra(68, y + 18, [48, 40, 44][i], { classe: i === 0 ? 'd-apagado' : 'd-linha', h: 4.5 }),
      ];
    }),
    c.fio('M150 87C162 87 160 70 172 70', { k: 0.6 }),
    c.entra(1, [
      c.folha(172, 16, 124, 190, { rx: 12 }),
      c.avatar(188, 34, 9, { tom: 'cor' }),
      c.barra(203, 28, 46, { classe: 'd-apagado', h: 5 }),
      c.barra(203, 37, 30, { h: 4 }),
      pedra(c, 'taj', 172, 50, 124, 92, { rx: 0, corte: [450, 30, 380] }),
      c.icone('coracaoCheio', 181, 149, { cor: 'cor' }),
      c.tc(200, 157, '128', { tam: 9 }),
      c.icone('comentario', 226, 149),
      c.tc(245, 157, '24', { tam: 9 }),
      c.barra(182, 174, 96, { h: 4.5 }),
      c.barra(182, 184, 62, { h: 4.5 }),
    ]),
    c.entra(3, [
      el('g', { class: 'd-sombra d-sombra--alta' }, c.caminho('d-cor', 'M238 110h100a10 10 0 0 1 10 10v10a10 10 0 0 1-10 10h-86l-12 9v-9h-2a10 10 0 0 1-10-10v-10a10 10 0 0 1 10-10z')),
      c.icone('faisca', 236, 119.5, { tam: 11, cor: 'claro' }),
      c.tc(251, 125, ['Resposta automática', 'Auto reply'], { tam: 8, cor: 'claro' }),
    ]),
  ];
}

const CENAS = [catalogo, estoque, precos, ofertas, pipeline, multicanal, agentes, automacoes, relatorios, crm, campanhas, landing, qr, calendario, social];

let feito = null;
function fazer() {
  if (!feito) {
    feito = CENAS.map((cena, i) => {
      const c = new Cena(i + 1);
      return { svg: c.fechar(cena(c)), rotulos: c.rotulos };
    });
  }
  return feito;
}

/** Os <svg> das fichas, na ordem da página. */
const desenhos = () => fazer().map((f) => f.svg);

/** Os rótulos de todos os desenhos, sem repetir: [português, inglês]. */
function rotulos() {
  const todos = new Map();
  for (const { rotulos: lista } of fazer()) {
    for (const [pt, en] of lista) {
      if (todos.has(pt) && todos.get(pt) !== en) throw new Error(`O rótulo "${pt}" tem dois ingleses: "${todos.get(pt)}" e "${en}".`);
      todos.set(pt, en);
    }
  }
  return [...todos];
}

module.exports = { desenhos, rotulos };

// Conta para o scripts/sonda/medir.cjs: as fichas de Resultados como cartões.
//
// Uso: node scripts/sonda/medir.cjs 1920,1440,1280,1024,860,390c,320c claro scripts/sonda/fichas-conta.js 1500
//
// O certo (borda de 18/12/2026): cada ficha tem a linha em volta ("borda" 1 px),
// o desenho fica dentro dela com a mesma folga dos lados e de cima
// ("desenhoDentro" iguais), o texto tem folga maior que a do desenho
// ("textoDentro"), nada do texto passa da ficha ("vaza" vazio) e o vão entre uma
// ficha e outra continua aberto ("vao" maior que 16). "linhasDoTitulo" conta as
// linhas de cada um dos quinze títulos, para ver se a ficha mais estreita fez
// algum título descer uma linha. Acima de 860 px, as setas ficam no meio do
// desenho ("setasForaDoMeio" perto de 0).
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const um = (v) => Math.round(v * 10) / 10;
const caixa = (el) => el.getBoundingClientRect();

const linhas = (el) => {
  const r = document.createRange();
  r.selectNodeContents(el);
  return new Set([...r.getClientRects()].filter((q) => q.width > 1).map((q) => Math.round(q.top))).size;
};

const fichas = $$('.ficha');
const f = fichas[0];
const cs = getComputedStyle(f);
const cf = caixa(f);
const d = caixa(f.querySelector('.desenho'));
const t = caixa(f.querySelector('h3'));
const vaza = [];
for (const ficha of fichas) {
  const c = caixa(ficha);
  for (const el of ficha.querySelectorAll('h3, .ficha__texto, .ficha__ferramenta')) {
    if (el.scrollWidth > el.clientWidth + 1) vaza.push(`${el.tagName} rola por dentro`);
    const r = document.createRange();
    r.selectNodeContents(el);
    for (const q of r.getClientRects()) {
      if (q.width > 1 && (q.left < c.left - 0.5 || q.right > c.right + 0.5)) { vaza.push(el.textContent.trim().slice(0, 30)); break; }
    }
  }
}

let setasForaDoMeio = 'escondidas ou embaixo';
const setas = $('.setas');
if (setas && getComputedStyle(setas).position === 'absolute') {
  const s = caixa(setas);
  setasForaDoMeio = um((s.top + s.bottom) / 2 - (d.top + d.bottom) / 2);
}

return {
  ficha: `${um(cf.width)} x ${um(cf.height)}`,
  borda: `${cs.borderTopWidth} ${cs.borderTopStyle}, raio ${cs.borderTopLeftRadius}`,
  fundo: cs.backgroundColor,
  desenhoDentro: { esquerda: um(d.left - cf.left), cima: um(d.top - cf.top), direita: um(cf.right - d.right), raio: getComputedStyle(f.querySelector('.desenho')).borderTopLeftRadius },
  textoDentro: { esquerda: um(t.left - cf.left), direita: um(cf.right - t.right), largura: um(t.width) },
  pe: um(cf.bottom - caixa(f.querySelector('.ficha__ferramenta')).bottom),
  vao: um(caixa(fichas[1]).left - cf.right),
  linhasDoTitulo: fichas.map((x) => linhas(x.querySelector('h3'))).join(' '),
  linhasDoTexto: fichas.map((x) => linhas(x.querySelector('.ficha__texto'))).join(' '),
  alturaDaFicha: um(cf.height),
  setasForaDoMeio,
  vaza,
};

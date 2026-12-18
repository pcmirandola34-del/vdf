// Conta para o scripts/sonda/medir.cjs: o cartão de agendar.
//
// Uso: node scripts/sonda/medir.cjs 1440,768,390c claro scripts/sonda/agendar-conta.js 1500
//
// O certo (cartão de 18/12/2026): ao clicar em "Agendar demonstração" no topo,
// o botão de agendar chega à vista sem rolar mais; a frase está inteira, na
// ordem, e no meio do cartão, como o botão ("foraDoMeio" perto de 0); o botão
// de agendar é o maior e está sozinho na linha dele; a dúvida pelo WhatsApp
// fica depois dos três passos, no canto de baixo, à direita ("doCanto": a 30 px
// da borda da direita e a 26 px da de baixo, ou na beira do conteúdo, onde o
// respiro do cartão é menor que isso); cada um tem 44 px ou mais de altura; a
// linha dos 45 minutos não aparece; e "numeroDoWhatsApp" não diz "FALTA".
// "aVista" é o que se vê logo depois do clique, sem rolar; as medidas da dúvida
// são tiradas depois de rolar até ela. Ela não tem entrada própria: aparece com
// o cartão ("aparece" tem de ser 1 mesmo sem rolar). No fim da página, o botão de
// voltar ao topo, que fica do mesmo lado, tem de estar "livre" da dúvida
// ("daDuvidaAteEle" é quanto ele fica abaixo dela, em px).
const esperar = (ms) => new Promise((ok) => setTimeout(ok, ms));
const $ = (s) => document.querySelector(s);
$('.hero__acoes a[href="#agendar"]').click();
await esperar(3500);

const caixa = (el) => el.getBoundingClientRect();
const um = (v) => Math.round(v * 10) / 10;
const cartao = caixa($('.agende__cartao'));
const meioDoCartao = (cartao.left + cartao.right) / 2;
// Quanto o meio de uma caixa está longe do meio do cartão, em px (0 é no meio)
const foraDoMeio = (r) => um((r.left + r.right) / 2 - meioDoCartao);
// A caixa das letras, e não a do bloco, que tem sempre a largura toda
const letras = (el) => { const r = document.createRange(); r.selectNodeContents(el); return r.getBoundingClientRect(); };

const agendar = $('.agende__acao .btn--primary');
const whats = $('.agende__duvida .btn--discreto');
const aVista = (el) => caixa(el).top >= 0 && caixa(el).bottom <= innerHeight;
const vistos = { agendar: aVista(agendar), whats: aVista(whats) };
const a = caixa(agendar);
const meioDoBotao = foraDoMeio(a);
const aparece = Number(getComputedStyle(whats.parentElement).opacity);
whats.scrollIntoView({ block: 'center' });
await esperar(1800);
const cartaoNoFim = caixa($('.agende__cartao'));
const w = caixa(whats);
const passos = caixa($('.agende__passos'));
// Só o que se lê: o trecho para leitor de tela fica fora da conta
const frase = (() => { const r = document.createRange(); r.selectNode(whats.querySelector('span').firstChild); return r.getBoundingClientRect(); })();
const destino = new URL(whats.href);
const numero = destino.pathname.slice(1);
const letra = (el) => um(parseFloat(getComputedStyle(el).fontSize));
const linhas = (el, r = letras(el)) => Math.round(r.height / parseFloat(getComputedStyle(el).lineHeight));

// Por último, o fim da página: o botão de voltar ao topo, preso no canto de baixo
// da janela, não pode parar em cima da dúvida, que fica do mesmo lado
window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' });
await esperar(1500);
const t = caixa($('.topo'));
const d = caixa(whats);
const cobre = !(t.right <= d.left || t.left >= d.right || t.bottom <= d.top || t.top >= d.bottom);

return JSON.stringify({
  janela: `${innerWidth}x${innerHeight}`,
  frase: $('#agendar-titulo').textContent.replace(/\s+/g, ' ').trim(),
  etiquetaDaSecao: $('.agende .tarja') ? 'AINDA APARECE' : 'não aparece',
  linhaDos45Minutos: /45 minutos/.test($('.agende__cartao').textContent) ? 'AINDA APARECE' : 'não aparece',
  foraDoMeio: {
    titulo: foraDoMeio(letras($('#agendar-titulo'))),
    subtitulo: foraDoMeio(letras($('.agende__como'))),
    agendar: meioDoBotao,
  },
  cartao: { largura: Math.round(cartao.width), altura: Math.round(cartao.height) },
  agendar: { texto: agendar.textContent.trim(), href: agendar.href, aVista: vistos.agendar, largura: Math.round(a.width), altura: Math.round(a.height), letra: letra(agendar), linhas: linhas(agendar), sozinhoNaLinha: $('.agende__acao').querySelectorAll('a, button').length === 1 },
  whats: { texto: whats.textContent.replace(/\s+/g, ' ').trim(), mensagem: destino.searchParams.get('text'), outraAba: whats.target === '_blank' && /noopener/.test(whats.rel), aVista: vistos.whats, aparece, largura: Math.round(w.width), altura: Math.round(w.height), letra: letra(whats), linhas: linhas(whats, frase) },
  duvida: w.top >= passos.bottom - 1 ? 'depois dos passos' : 'FORA DO LUGAR',
  doCanto: { daDireita: um(cartaoNoFim.right - w.right), deBaixo: um(cartaoNoFim.bottom - w.bottom), daLetraADireita: um(cartaoNoFim.right - frase.right), daLetraAteEmbaixo: um(cartaoNoFim.bottom - frase.bottom) },
  dosPassosAteADuvida: um(w.top - passos.bottom),
  voltarAoTopo: { noFimDaPagina: cobre ? 'COBRE A DÚVIDA' : 'livre', daDuvidaAteEle: um(t.top - d.bottom) },
  numeroDoWhatsApp: /^55\d{10,11}$/.test(numero) ? numero : 'FALTA',
  transborda: document.documentElement.scrollWidth > document.documentElement.clientWidth,
});

// Conta para o scripts/sonda/medir.cjs: o cartão de agendar.
//
// Uso: node scripts/sonda/medir.cjs 1440,390c claro scripts/sonda/agendar-conta.js 1500
//
// O certo: ao clicar em "Agendar demonstração" no topo, os dois botões do
// cartão chegam à vista sem rolar mais; a frase está inteira, na ordem; a nota
// dos 45 minutos fica embaixo do botão de agendar, e não do WhatsApp; cada
// botão tem 44 px ou mais de altura; e "numeroDoWhatsApp" não diz "FALTA".
const esperar = (ms) => new Promise((ok) => setTimeout(ok, ms));
const $ = (s) => document.querySelector(s);
$('.hero__acoes a[href="#agendar"]').click();
await esperar(3500);

const caixa = (el) => el.getBoundingClientRect();
const [agendar, whats] = document.querySelectorAll('.agende__acao .btn');
const nota = caixa($('.agende__nota'));
const aVista = (el) => caixa(el).top >= 0 && caixa(el).bottom <= innerHeight;
const perto = (el) => Math.round(nota.top - caixa(el).bottom);
const destino = new URL(whats.href);
const numero = destino.pathname.slice(1);
const linhas = (el) => Math.round((el.clientHeight - parseFloat(getComputedStyle(el).paddingTop) * 2) / parseFloat(getComputedStyle(el).lineHeight));

return JSON.stringify({
  janela: `${innerWidth}x${innerHeight}`,
  frase: $('#agendar-titulo').textContent.replace(/\s+/g, ' ').trim(),
  etiquetaDaSecao: $('.agende .tarja') ? 'AINDA APARECE' : 'não aparece',
  agendar: { texto: agendar.textContent.trim(), href: agendar.href, aVista: aVista(agendar), altura: Math.round(caixa(agendar).height), linhas: linhas(agendar) },
  whats: { texto: whats.textContent.trim(), mensagem: destino.searchParams.get('text'), aVista: aVista(whats), altura: Math.round(caixa(whats).height), linhas: linhas(whats) },
  numeroDoWhatsApp: /^55\d{10,11}$/.test(numero) ? numero : 'FALTA',
  notaAbaixoDoAgendar: perto(agendar),
  notaAbaixoDoWhats: perto(whats),
  transborda: document.documentElement.scrollWidth > document.documentElement.clientWidth,
});

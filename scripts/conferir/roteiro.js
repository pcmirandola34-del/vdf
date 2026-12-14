// Homio Stones — roteiro de conferência (scripts/conferir/conferir.ps1)
//
// Injetado em cada página antes de qualquer script dela. Guarda os erros de
// JavaScript desde o começo e expõe window.__conferir: cada função é um item
// do roteiro do ENTREGA.md (seção 5), roda em tempo real e devolve
// { ok, detalhe }, com o que mediu. O conferir.ps1 chama uma por uma e faz o
// que só o navegador de fora consegue: recarregar, mudar o tamanho da janela,
// ligar "reduzir movimento", abrir outra aba.
//
// ATENÇÃO (14/12/2026): os itens abaixo são da página de antes da landing
// (peças do Desafio, trilho da Solução, moldura dos Benefícios, Playfair).
// Falta refazer para a página de agora: TAREFAS.md, 0.34. Enquanto isso,
// quem confere são as sondas de scripts/sonda/.
(() => {
  'use strict';

  const erros = [];
  addEventListener('error', (e) => erros.push(String(e.message || e)));
  addEventListener('unhandledrejection', (e) => erros.push('promessa: ' + String(e.reason)));
  const erroOriginal = console.error;
  console.error = function (...a) {
    erros.push(a.map(String).join(' '));
    return erroOriginal.apply(this, a);
  };

  const esperar = (ms) => new Promise((ok) => setTimeout(ok, ms));
  const quadro = () => new Promise((ok) => requestAnimationFrame(() => ok()));
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const css = (el, p) => getComputedStyle(el).getPropertyValue(p).trim();
  const num = (el, p) => parseFloat(css(el, p)) || 0;
  // Primeiro número de um valor calculado ("calc(13px)" → 13; o Chrome devolve assim)
  const numero = (v) => { const m = String(v).match(/-?\d+(?:\.\d+)?/); return m ? parseFloat(m[0]) : NaN; };
  const fmt = (v, casas = 2) => Number(v).toFixed(casas).replace('.', ',');
  const r = (ok, detalhe) => ({ ok: !!ok, detalhe });
  // Topo na página pelo layout (sem as animações)
  const topo = (el) => { let y = 0; for (let n = el; n; n = n.offsetParent) y += n.offsetTop; return y; };
  const alturaHeader = () => $('.header').offsetHeight;
  const maxRolagem = () => document.documentElement.scrollHeight - innerHeight;
  const linhaDosOlhos = () => alturaHeader() + (innerHeight - alturaHeader()) * 0.3;

  // Rola como uma pessoa: em passos, para as molas e a cena receberem o movimento
  async function rolarAte(y, passos = 14, intervalo = 30) {
    y = Math.max(0, Math.min(y, maxRolagem()));
    const de = scrollY;
    for (let i = 1; i <= passos; i++) {
      scrollTo(0, de + (y - de) * i / passos);
      await esperar(intervalo);
    }
  }

  async function pronto() {
    const t0 = performance.now();
    while (!(window.homioPronto && document.documentElement.classList.contains('pronto')) && performance.now() - t0 < 8000) {
      await esperar(50);
    }
    await esperar(400);
  }

  // A aba que a navegação deve acender: a última seção cujo topo passou de 40% da área visível
  function abaEsperada() {
    const abas = $$('#menu a[href^="#"]');
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) return abas[abas.length - 1].getAttribute('href');
    const linha = alturaHeader() + (innerHeight - alturaHeader()) * 0.4;
    let atual = null;
    for (const a of abas) {
      const el = document.getElementById(a.getAttribute('href').slice(1));
      if (el && el.getBoundingClientRect().top <= linha) atual = a.getAttribute('href');
    }
    return atual;
  }
  const abaAcesa = () => {
    const a = $('#menu [aria-current]');
    return a ? a.getAttribute('href') : null;
  };
  const guardado = () => {
    try { return localStorage.getItem('homio-stones:tema'); } catch (e) { return 'sem acesso'; }
  };

  window.__conferir = {
    pronto,

    semErros() {
      return r(!erros.length, erros.length ? erros.slice(0, 3).join(' | ') : 'nenhum');
    },

    async carregou() {
      await pronto();
      const classes = document.documentElement.className;
      const acesos = $$('.trilho__passos > li.ativo').length;
      const ok = /\bjs\b/.test(classes) && /\bpronto\b/.test(classes) && scrollY === 0 && !erros.length && acesos === 0;
      return r(ok, `classes "${classes}"; rolagem ${scrollY}; passos do trilho acesos no topo: ${acesos}; erros: ${erros.length}${erros.length ? ' (' + erros[0] + ')' : ''}`);
    },

    async irPara(y) {
      await pronto();
      await rolarAte(y);
      await esperar(700);
      return r(true, `rolagem ${Math.round(scrollY)}`);
    },

    async recarregou() {
      await pronto();
      const continua = document.documentElement.classList.contains('continua');
      return r(scrollY === 0 && continua, `rolagem ${scrollY} depois de recarregar; o fundo ${continua ? 'continuou de onde estava' : 'recomeçou do zero'}`);
    },

    async cabecalho() {
      await pronto();
      await rolarAte(innerHeight * 1.2);
      await esperar(900);
      const h = $('.header');
      const a = getComputedStyle(h, '::before');
      const b = getComputedStyle(h, '::after');
      const semLinha = a.borderBottomWidth === '0px' && a.boxShadow === 'none' && b.boxShadow === 'none' && !$('.header__progresso');
      const embaca = /blur/.test(a.backdropFilter) && /blur/.test(b.backdropFilter) && /gradient/.test(a.maskImage) && /gradient/.test(b.maskImage);
      const aceso = h.classList.contains('rolou') && parseFloat(a.opacity) > 0.95 && parseFloat(b.opacity) > 0.95;
      const botao = $('.topo');
      const lido = num(botao, '--lido');
      const anel = botao.classList.contains('mostrar') && lido > 0;
      const esperada = abaEsperada();
      const acesa = abaAcesa();
      const ok = semLinha && embaca && aceso && anel && esperada === acesa;
      return r(ok, `embaçado: ${embaca ? 'sim' : 'NÃO'} (${a.backdropFilter} + ${b.backdropFilter}, em degradê); linha: ${semLinha ? 'nenhuma' : 'TEM'}; anel: ${fmt(lido * 100, 0)}% lido; aba acesa: ${acesa} (esperada ${esperada})`);
    },

    async desafio() {
      await pronto();
      const pecas = $$('.peca');
      const primeira = topo(pecas[0]);
      const fileira = pecas.filter((p) => Math.abs(topo(p) - primeira) < 4);
      // Chegando: o topo da fileira a 88% da tela
      await rolarAte(primeira - innerHeight * 0.88);
      await esperar(1000);
      const chegando = fileira.map((p) => num(p, '--caos'));
      // Na leitura: o topo da fileira a 42% da tela
      await rolarAte(primeira - innerHeight * 0.42);
      await esperar(1800);
      const giro = Math.max(...fileira.map((p) => Math.abs(num(p, '--peca-r'))));
      const caos = Math.max(...fileira.map((p) => num(p, '--caos')));
      const ok = Math.min(...chegando) > 0.5 && giro < 0.3 && caos < 0.02;
      return r(ok, `${fileira.length} peça(s) na fileira; chegando, bagunça ${chegando.map((v) => fmt(v)).join(' / ')}; na leitura, giro máximo ${fmt(giro)}° e bagunça ${fmt(caos, 3)}`);
    },

    async mouseNaPeca() {
      await pronto();
      if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return r(true, 'tela sem mouse: não se aplica');
      const peca = $('.peca');
      await rolarAte(topo(peca) - innerHeight * 0.86);
      await esperar(1000);
      const antes = num(peca, '--caos');
      peca.dispatchEvent(new PointerEvent('pointerenter'));
      await esperar(1100);
      const segurando = num(peca, '--caos');
      peca.dispatchEvent(new PointerEvent('pointerleave'));
      await esperar(1100);
      const depois = num(peca, '--caos');
      return r(antes > 0.5 && segurando < 0.03 && depois > 0.5, `bagunça ${fmt(antes)}, com o mouse em cima ${fmt(segurando, 3)}, com o mouse fora de novo ${fmt(depois)}`);
    },

    async solucao() {
      await pronto();
      const trilho = $('.trilho');
      const passos = $$('.trilho__passos > li');
      const curso = num(trilho, '--curso');
      const linha = innerHeight * 0.62;
      const base = topo(trilho) + 14;
      const linhaRoxa = $('.trilho__linha');
      // No meio: a ponta da linha na metade do trilho
      await rolarAte(base + curso * 0.5 - linha);
      await esperar(1700);
      const meio = num(trilho, '--progresso');
      const altura = linhaRoxa.offsetHeight;
      const marcos = passos.map((li) => li.offsetTop / curso);
      const acesos = passos.filter((li) => li.classList.contains('ativo')).length;
      const esperados = marcos.filter((m) => m <= meio + 0.001).length;
      const gota = getComputedStyle(linhaRoxa, '::after').animationName;
      // Rolagem rápida: salta para depois do fim e confere que a linha não passa do ponto
      let maior = 0;
      scrollTo(0, base + curso + 60 - linha);
      const t0 = performance.now();
      while (performance.now() - t0 < 1500) {
        maior = Math.max(maior, num(trilho, '--progresso'));
        await quadro();
      }
      await esperar(300);
      const fim = num(trilho, '--progresso');
      const todos = passos.every((li) => li.classList.contains('ativo'));
      const semBola = !$('.trilho__pedra');
      const ok = Math.abs(meio - 0.5) < 0.05 && Math.abs(altura - curso * meio) < 2 && acesos === esperados &&
        gota === 'gota-no-trilho' && fim > 0.995 && maior <= 1 && todos && semBola;
      return r(ok, `no meio, a linha desceu ${fmt(meio * 100, 0)}% (${altura} de ${curso} px) e ${acesos} de ${passos.length} passos acesos (esperado ${esperados}); gota de luz: ${gota === 'gota-no-trilho' ? 'escorrendo' : 'NÃO'}; no fim, ${fmt(fim * 100, 1)}% sem passar do ponto, todos acesos: ${todos ? 'sim' : 'NÃO'}; bolinha: ${semBola ? 'nenhuma' : 'AINDA ESTÁ'}`);
    },

    async caso() {
      await pronto();
      await rolarAte(topo($('.case')) - innerHeight * 0.25);
      await esperar(2800);
      const caixas = $$('.metrica');
      const textos = caixas.map((m) => m.querySelector('.metrica__numero').textContent.trim());
      const valores = textos.map((t) => { const m = t.match(/(\d+(?:[.,]\d+)?)/); return m ? parseFloat(m[1].replace(',', '.')) : NaN; });
      const ns = caixas.map((m) => num(m, '--n'));
      const contando = caixas.some((m) => m.querySelector('.metrica__numero span'));
      const vazioAnel = numero(getComputedStyle(caixas[0].querySelector('.arte__valor')).strokeDashoffset);
      const ok = !contando && valores.every((v, i) => v === ns[i]) && Math.abs(vazioAnel - (100 - valores[0])) < 0.6;
      return r(ok, `números ${textos.join(', ')} (contagem terminada: ${contando ? 'NÃO' : 'sim'}); desenhos com --n ${ns.join(', ')}; anel com ${fmt(100 - vazioAnel, 1)}% cheio`);
    },

    // Moldura dos Benefícios: o contorno desenhado, e um item abrindo e fechando dentro dela
    async beneficios() {
      await pronto();
      const quadro = $('.quadro');
      const lista = $('.beneficios');
      await rolarAte(topo(quadro) - innerHeight * 0.3);
      await esperar(2600);
      const contorno = numero(getComputedStyle($('.quadro__borda rect')).strokeDashoffset);
      const botoes = $$('.beneficios__abrir');
      const painel = $('.quadro__painel');
      if (botoes.length !== 6 || !painel) return r(false, `botões: ${botoes.length} de 6; painel: ${painel ? 'sim' : 'NÃO'}`);
      const alturaAntes = quadro.offsetHeight;
      const item = botoes[4];
      item.click();
      await esperar(1500);
      const abriu = !painel.hidden && quadro.classList.contains('aberto') && item.getAttribute('aria-expanded') === 'true';
      const titulo = $('.quadro__titulo').textContent === item.textContent.trim();
      const gradeFora = getComputedStyle(lista).visibility === 'hidden' && lista.inert === true;
      const pousou = !$('.quadro__icone').style.transform;
      const focoNoPainel = document.activeElement === painel;
      const alturaAberto = quadro.offsetHeight;
      const naTela = painel.getBoundingClientRect().top >= alturaHeader() - 1 && $('.quadro__linha').getBoundingClientRect().bottom <= innerHeight;
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      // No meio do fechamento (o ícone ainda voando de volta), o painel não pode
      // engolir o clique: no meio de outro item da grade, quem está por cima é a grade
      await esperar(250);
      const aindaFechando = quadro.classList.contains('fechando');
      const outro = botoes
        .filter((b) => b !== item)
        .map((b) => b.closest('li').getBoundingClientRect())
        .find((c) => c.top > alturaHeader() && c.bottom < innerHeight);
      const porCima = outro ? document.elementFromPoint(outro.left + outro.width / 2, outro.top + outro.height / 2) : null;
      const cliqueLivre = !outro || (!!porCima && lista.contains(porCima));
      await esperar(1250);
      const fechou = painel.hidden && !quadro.classList.contains('aberto') && !quadro.classList.contains('fechando') &&
        !$('.beneficios li.voando') && getComputedStyle(lista).visibility === 'visible' && !lista.inert;
      const focoVoltou = document.activeElement === item;
      const ok = contorno === 0 && abriu && titulo && gradeFora && pousou && focoNoPainel && alturaAberto === alturaAntes && naTela && cliqueLivre && fechou && focoVoltou;
      return r(ok, `contorno desenhado: ${contorno === 0 ? 'sim' : 'NÃO'}; clique em "${item.textContent.trim()}": abriu: ${abriu && titulo ? 'sim' : 'NÃO'}, grade fora de cena: ${gradeFora ? 'sim' : 'NÃO'}, ícone pousou: ${pousou ? 'sim' : 'NÃO'}, foco no painel: ${focoNoPainel ? 'sim' : 'NÃO'}, painel à vista: ${naTela ? 'sim' : 'NÃO'}; moldura com ${alturaAntes} px antes e ${alturaAberto} px aberta; Esc fechou: ${fechou ? 'sim' : 'NÃO'}, outro item clicável ${aindaFechando ? 'com o ícone ainda voltando' : 'logo depois'}: ${cliqueLivre ? 'sim' : 'NÃO'}, e o foco voltou ao item: ${focoVoltou ? 'sim' : 'NÃO'}`);
    },

    async abas() {
      await pronto();
      if (getComputedStyle($('.menu-toggle')).display !== 'none') return r(true, 'menu compacto nesta largura: ver o item do celular');
      const nav = $('#menu');
      await rolarAte(0, 1);
      await esperar(500);
      const alvo = document.getElementById('beneficios');
      const vistas = new Set();
      nav.querySelector('a[href="#beneficios"]').click();
      const t0 = performance.now();
      while (performance.now() - t0 < 1600) {
        vistas.add(abaAcesa());
        await quadro();
      }
      await esperar(400);
      const destino = Math.min(topo(alvo) - alturaHeader(), maxRolagem());
      const chegada = Math.round(scrollY);
      const chegou = Math.abs(scrollY - destino) < 3;
      const direto = [...vistas].every((v) => v === '#beneficios');
      const foco = document.activeElement === alvo;
      // Interromper: volta para o Desafio e mexe na roda no meio do caminho
      nav.querySelector('a[href="#desafio"]').click();
      await esperar(250);
      dispatchEvent(new WheelEvent('wheel', { deltaY: 40 }));
      const y1 = scrollY;
      await esperar(400);
      const parou = Math.abs(scrollY - y1) < 2 && !window.Homio.estado.rolagemAutomatica;
      const ok = chegou && direto && foco && parou;
      return r(ok, `clique em Benefícios: chegou em ${chegada} de ${Math.round(destino)} px; abas acesas no caminho: ${[...vistas].join(', ')}; foco na seção: ${foco ? 'sim' : 'NÃO'}; a roda no meio do caminho parou a rolagem: ${parou ? 'sim' : 'NÃO'}`);
    },

    async prepararLeitura() {
      await pronto();
      const item = $('.beneficios li:nth-child(2)');
      await rolarAte(topo(item) + item.offsetHeight / 2 - linhaDosOlhos());
      await esperar(700);
      return r(true, `rolagem ${Math.round(scrollY)}`);
    },

    marcarLeitura() {
      const a = window.Homio.adaptacao.ancora();
      window.__leitura = a;
      if (!a) return r(false, 'sem âncora de leitura');
      const nome = a.el ? `${a.el.tagName.toLowerCase()} "${a.el.textContent.trim().replace(/\s+/g, ' ').slice(0, 32)}"` : a.tipo;
      return r(true, `âncora ${nome}`);
    },

    desvio() {
      const a = window.__leitura;
      if (!a) return { desvio: 9999 };
      if (a.tipo === 'topo') return { desvio: scrollY };
      if (a.tipo === 'fim') return { desvio: Math.abs(maxRolagem() - scrollY) };
      const ponto = topo(a.el) + (a.distancia !== undefined ? a.distancia : a.proporcao * a.el.offsetHeight);
      return { desvio: Math.round(Math.abs(ponto - scrollY - linhaDosOlhos()) * 10) / 10 };
    },

    layout() {
      return {
        pecas: getComputedStyle($('.dores')).gridTemplateColumns.split(' ').length,
        menuBotao: getComputedStyle($('.menu-toggle')).display !== 'none',
      };
    },

    async alternarTema() {
      await pronto();
      const botao = $('[data-tema-alternar]');
      const antes = document.documentElement.dataset.tema;
      botao.click();
      const circulo = document.documentElement.classList.contains('tema-trocando');
      await esperar(1300);
      return { antes, depois: document.documentElement.dataset.tema, circulo, guardado: guardado(), marcado: botao.getAttribute('aria-checked') };
    },

    async tema() {
      await pronto();
      return { tema: document.documentElement.dataset.tema, guardado: guardado() };
    },

    async menuCelular() {
      await pronto();
      const botao = $('.menu-toggle');
      const nav = $('#menu');
      if (getComputedStyle(botao).display === 'none') return r(false, 'o botão do menu não apareceu');
      botao.click();
      await esperar(800);
      const abriu = nav.classList.contains('aberto') && botao.getAttribute('aria-expanded') === 'true';
      const estilo = getComputedStyle(nav);
      const semLinha = estilo.borderBottomWidth === '0px' && estilo.boxShadow === 'none' && /gradient/.test(estilo.maskImage);
      nav.querySelector('a[href="#solucao"]').click();
      await esperar(200);
      const fechouNoLink = !nav.classList.contains('aberto');
      await esperar(1600);
      const destino = Math.min(topo(document.getElementById('solucao')) - alturaHeader(), maxRolagem());
      const rolou = Math.abs(scrollY - destino) < 3;
      botao.click();
      await esperar(600);
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      await esperar(400);
      const fechouNoEsc = !nav.classList.contains('aberto');
      const ok = abriu && semLinha && fechouNoLink && rolou && fechouNoEsc;
      return r(ok, `abriu: ${abriu ? 'sim' : 'NÃO'}; some em degradê, sem linha: ${semLinha ? 'sim' : 'NÃO'}; tocar no link fechou: ${fechouNoLink ? 'sim' : 'NÃO'} e rolou até a seção: ${rolou ? 'sim' : 'NÃO'}; Esc fechou: ${fechouNoEsc ? 'sim' : 'NÃO'}`);
    },

    async linkDireto(id) {
      await pronto();
      await esperar(2300);
      const alvo = document.getElementById(id);
      const destino = Math.min(topo(alvo) - alturaHeader(), maxRolagem());
      const ok = location.hash === '' && Math.abs(scrollY - destino) < 3;
      return r(ok, `o # saiu do endereço: ${location.hash === '' ? 'sim' : 'NÃO'}; rolou até ${Math.round(scrollY)} de ${Math.round(destino)} px`);
    },

    async reduzido() {
      await pronto();
      const escondidos = $$('[data-revelar]').filter((el) => parseFloat(getComputedStyle(el).opacity) < 1).length;
      const giro = Math.max(...$$('.peca').map((p) => Math.abs(num(p, '--peca-r'))));
      const trilho = $('.trilho');
      const curso = num(trilho, '--curso');
      scrollTo(0, topo(trilho) + 14 + curso * 0.5 - innerHeight * 0.62);
      await esperar(250);
      const p = num(trilho, '--progresso');
      const ok = escondidos === 0 && giro === 0 && Math.abs(p - 0.5) < 0.05;
      return r(ok, `elementos esperando para aparecer: ${escondidos}; giro das peças: ${fmt(giro)}°; a linha foi direto para ${fmt(p * 100, 0)}%, sem animar`);
    },

    async arquivo() {
      const c = await this.carregou();
      await document.fonts.ready;
      const serif = document.fonts.check('500 1em "Playfair Display"');
      return r(c.ok && serif, `${c.detalhe}; Playfair Display: ${serif ? 'carregada' : 'NÃO carregou'}`);
    },
  };
})();

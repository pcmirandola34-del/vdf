// Homio Stones — casos da varredura (scripts/varrer/casos.ps1)
//
// Injetado em cada página antes de qualquer script dela. Guarda os erros de
// JavaScript e expõe window.__casos: cada função é uma situação de uso que a
// conferência e a varredura por largura não cobrem, e devolve
// { defeito, detalhe }, com o que mediu. O casos.ps1 chama uma por uma e faz o
// que só o navegador de fora consegue: apertar tecla de verdade, deitar a
// tela, imitar a impressão, voltar pelo histórico, frear o processador.
//
// ATENÇÃO (14/12/2026): escritos para a página de antes da landing. Os casos
// da moldura dos Benefícios, da Playfair e do trilho não têm mais o que
// medir. Falta refazer: TAREFAS.md, 0.34. Enquanto isso, as mesmas situações
// estão nas sondas de scripts/sonda/.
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

  // Como a página chegou: aberta de novo, ou devolvida pelo navegador como estava
  let chegada = null;
  addEventListener('pageshow', (e) => { chegada = e.persisted ? 'guardada' : 'nova'; });

  const esperar = (ms) => new Promise((ok) => setTimeout(ok, ms));
  const quadro = () => new Promise((ok) => requestAnimationFrame(() => ok()));
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const r = (defeito, detalhe) => ({ defeito: !!defeito, detalhe });
  // Topo na página pelo layout (sem as animações)
  const topo = (el) => { let y = 0; for (let n = el; n; n = n.offsetParent) y += n.offsetTop; return y; };
  const alturaHeader = () => $('.header').offsetHeight;
  const maxRolagem = () => document.documentElement.scrollHeight - innerHeight;
  const fmt = (v, casas = 2) => Number(v).toFixed(casas).replace('.', ',');

  // Nome curto para achar o elemento no HTML
  function nome(el) {
    if (!el || el === document.body) return 'a página (nenhum elemento)';
    let n = el.tagName.toLowerCase();
    if (el.id) n += '#' + el.id;
    else if (typeof el.className === 'string' && el.className.trim()) n += '.' + el.className.trim().split(/\s+/)[0];
    const texto = (el.getAttribute('aria-label') || el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 28);
    return texto ? `${n} "${texto}"` : n;
  }

  async function pronto() {
    const t0 = performance.now();
    while (!(window.homioPronto && document.documentElement.classList.contains('pronto')) && performance.now() - t0 < 8000) {
      await esperar(50);
    }
    await esperar(400);
  }

  // Rola como uma pessoa: em passos, para as molas e a cena receberem o movimento
  async function rolarAte(y, passos = 14, intervalo = 30) {
    y = Math.max(0, Math.min(y, maxRolagem()));
    const de = scrollY;
    for (let i = 1; i <= passos; i++) {
      scrollTo(0, de + (y - de) * i / passos);
      await esperar(intervalo);
    }
  }

  /* ── Cores ── */
  function cor(texto) {
    const n = (texto.match(/-?\d*\.?\d+(?:e-?\d+)?/g) || []).map(Number);
    if (/^color\(srgb/.test(texto)) return [n[0] * 255, n[1] * 255, n[2] * 255, n[3] === undefined ? 1 : n[3]];
    return [n[0] || 0, n[1] || 0, n[2] || 0, n[3] === undefined ? 1 : n[3]];
  }
  const luminancia = (c) => {
    const [vr, vg, vb] = c.slice(0, 3).map((v) => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * vr + 0.7152 * vg + 0.0722 * vb;
  };
  const contraste = (a, b) => {
    const [l1, l2] = [luminancia(a), luminancia(b)].sort((x, y) => y - x);
    return (l1 + 0.05) / (l2 + 0.05);
  };

  window.__casos = {
    async pronto() { await pronto(); return true; },
    erros: () => erros.slice(0, 5),
    chegada: () => chegada,
    // Antes de sair da página: a próxima chegada (nova ou guardada) conta do zero
    sair() { chegada = null; return true; },

    async irPara(y) {
      await pronto();
      await rolarAte(y === 'fim' ? maxRolagem() : y);
      await esperar(700);
      return Math.round(scrollY);
    },

    // Onde fica o meio de um elemento na tela (para o mouse de verdade)
    meio(seletor) {
      const c = $(seletor).getBoundingClientRect();
      return { x: Math.round(c.left + c.width / 2), y: Math.round(c.top + c.height / 2) };
    },

    /* ── Menu compacto pelo teclado ──
       O casos.ps1 põe o foco no botão do menu, aperta Enter e depois Tab. */
    async focarMenu() {
      await pronto();
      const botao = $('.menu-toggle');
      botao.focus();
      return document.activeElement === botao;
    },
    menuTeclado() {
      const nav = $('#menu');
      const aberto = nav.classList.contains('aberto');
      const el = document.activeElement;
      const dentro = nav.contains(el);
      return r(!aberto || !dentro,
        `Enter no botão ${aberto ? 'abriu o menu' : 'NÃO abriu o menu'}; o Tab seguinte foi para ${nome(el)}, ` +
        `${dentro ? 'dentro do menu' : 'fora do menu, que ' + (nav.classList.contains('aberto') ? 'continua aberto' : 'fechou')}`);
    },

    focoNoCabecalho: () => $('.header').contains(document.activeElement),
    menuAoSair(vezes) {
      const nav = $('#menu');
      const fora = !$('.header').contains(document.activeElement);
      const aberto = nav.classList.contains('aberto');
      return r(!fora || aberto,
        `mais ${vezes} Tab: o foco ${fora ? 'saiu do cabeçalho, para ' + nome(document.activeElement) : 'NÃO saiu do cabeçalho'}; ` +
        `o menu ${aberto ? 'continua ABERTO' : 'fechou'}`);
    },

    /* ── Menu com a tela baixa (celular deitado) ── */
    async menuDeitado() {
      await pronto();
      const nav = $('#menu');
      $('.menu-toggle').click();
      await esperar(900);
      const itens = [...nav.querySelectorAll('a')];
      const ultimo = itens[itens.length - 1];
      const fim = ultimo.getBoundingClientRect().bottom;
      const cortados = itens.filter((a) => a.getBoundingClientRect().bottom > innerHeight).map((a) => a.textContent.trim());
      // Dá para rolar até ele? O menu é preso ao cabeçalho: rola a página e mede de novo
      scrollTo(0, 500);
      await esperar(500);
      const fimDepois = ultimo.getBoundingClientRect().bottom;
      const aindaAberto = nav.classList.contains('aberto');
      scrollTo(0, 0);
      await esperar(200);
      // E rolando o próprio menu? Se ele rola por dentro, o último item chega à tela
      nav.scrollTop = nav.scrollHeight;
      await esperar(300);
      const fimNoMenu = ultimo.getBoundingClientRect().bottom;
      const rolouPorDentro = nav.scrollTop > 0;
      const alcanca = fimNoMenu <= innerHeight + 1;
      nav.scrollTop = 0;
      $('.menu-toggle').click();
      const fora = Math.round(fim - innerHeight);
      return r(fora > 0 && !alcanca,
        `tela de ${innerWidth} × ${innerHeight} px: o último item ("${ultimo.textContent.trim()}") termina em ${Math.round(fim)} px` +
        (fora > 0
          ? `, ${fora} px abaixo da tela (fora dela: ${cortados.join(', ')}); rolando a página 500 px ele continua em ${Math.round(fimDepois)} px` +
            `${aindaAberto ? '' : ' (o menu fechou)'}; ` +
            (alcanca
              ? `rolando o próprio menu, chega a ${Math.round(fimNoMenu)} px, dentro da tela`
              : `o menu ${rolouPorDentro ? 'rola por dentro, mas o item para em ' + Math.round(fimNoMenu) + ' px' : 'não rola por dentro'}: não há como chegar nele`)
          : ', dentro da tela'));
    },

    /* ── Painel dos Benefícios com a tela baixa ── */
    async painelDeitado() {
      await pronto();
      const moldura = $('.quadro');
      await rolarAte(topo(moldura) - innerHeight * 0.3);
      await esperar(1200);
      $$('.beneficios__abrir')[4].click();
      await esperar(1800);
      const cabe = (el) => {
        const c = el.getBoundingClientRect();
        return c.top >= alturaHeader() - 1 && c.bottom <= innerHeight + 1;
      };
      const titulo = cabe($('.quadro__titulo'));
      const linha = cabe($('.quadro__linha'));
      const fechar = cabe($('.quadro__fechar'));
      const painel = $('.quadro__painel').getBoundingClientRect();
      window.Homio.beneficios.fechar();
      await esperar(900);
      return r(!(titulo && linha && fechar),
        `tela de ${innerWidth} × ${innerHeight} px, painel de ${Math.round(painel.height)} px de altura: ` +
        `título à vista: ${titulo ? 'sim' : 'NÃO'}; linha: ${linha ? 'sim' : 'NÃO'}; botão de fechar: ${fechar ? 'sim' : 'NÃO'}`);
    },

    /* ── Números do case no celular ──
       Com só o alto do case na tela, o terceiro número não devia ter contado. */
    async caseNoCelular() {
      await pronto();
      const caixa = $('.case');
      const numeros = $$('[data-contar]');
      const ultimo = numeros[numeros.length - 1];
      // Um quarto do case à vista (o bastante para ele "aparecer"), o resto abaixo da tela
      const aVista = Math.min(caixa.offsetHeight * 0.25, innerHeight * 0.5);
      await rolarAte(topo(caixa) - innerHeight * 0.94 + aVista);
      await esperar(2800);
      const c = ultimo.getBoundingClientRect();
      const fora = c.top >= innerHeight;
      const contou = ultimo.dataset.contado === '1';
      const desenho = ultimo.closest('.metrica').classList.contains('visivel');
      const texto = ultimo.textContent.trim();
      // Descendo até ele: aí sim conta, junto com o desenho, e termina no valor do texto
      await rolarAte(topo(ultimo) - innerHeight * 0.5);
      await esperar(2800);
      const contouDepois = ultimo.dataset.contado === '1' && ultimo.textContent.trim() === texto &&
        ultimo.closest('.metrica').classList.contains('visivel');
      return r((contou && fora) || !contouDepois,
        `case de ${caixa.offsetHeight} px de altura numa tela de ${innerHeight} px; com ${Math.round(aVista)} px dele à vista, ` +
        `o terceiro número ("${texto}") ${contou ? 'já contou' : 'ainda não contou'}, ` +
        `${fora ? Math.round(c.top - innerHeight) + ' px abaixo da tela' : 'já na tela'}; o desenho ao lado dele ${desenho ? 'já se completou' : 'ainda espera aparecer'}; ` +
        `descendo até ele, ${contouDepois ? 'contou junto com o desenho e parou em "' + ultimo.textContent.trim() + '"' : 'NÃO contou'}`);
    },

    // Anota em quem cada clique de verdade caiu (o casos.ps1 clica com o mouse)
    anotarCliques() {
      window.__cliques = [];
      addEventListener('click', (e) => window.__cliques.push(nome(e.target)), true);
      return true;
    },
    cliques: () => window.__cliques || [],

    /* ── Seletor de tema: dois cliques seguidos ──
       intervalo: ms entre um clique e outro (o círculo da troca leva 850 ms) */
    async temaDoisCliques(intervalo = 140) {
      await pronto();
      const raiz = document.documentElement;
      const botao = $('[data-tema-alternar]');
      const antes = raiz.dataset.tema;
      const circuloRodando = () => document.getAnimations().some((a) => {
        const p = a.effect && a.effect.pseudoElement;
        return p && p.indexOf('view-transition') > -1;
      });
      botao.click();
      await esperar(intervalo);
      botao.click();
      // Enquanto houver círculo na tela, a classe que desliga as transições de
      // cor tem de estar posta
      let semClasse = 0;
      const t0 = performance.now();
      await esperar(120);
      while (performance.now() - t0 < 4000 && (circuloRodando() || raiz.classList.contains('tema-trocando'))) {
        if (circuloRodando() && !raiz.classList.contains('tema-trocando')) semClasse++;
        await quadro();
      }
      const levou = Math.round(performance.now() - t0);
      await esperar(300);
      const depois = raiz.dataset.tema;
      const presa = raiz.classList.contains('tema-trocando') || circuloRodando();
      const marcado = botao.getAttribute('aria-checked') === String(depois === 'escuro');
      let guardado = null;
      try { guardado = localStorage.getItem('homio-stones:tema'); } catch (e) { /* sem acesso */ }
      const sistema = matchMedia('(prefers-color-scheme: dark)').matches ? 'escuro' : 'claro';
      const guardouCerto = (guardado || sistema) === depois;
      const defeito = depois !== antes || presa || !marcado || semClasse > 0 || !guardouCerto;
      return r(defeito,
        `de ${antes}, dois cliques com ${intervalo} ms de intervalo: terminou em ${depois} (${levou} ms até os círculos acabarem); ` +
        `classe que desliga as transições de cor durante os círculos: ${semClasse ? 'FALTOU em ' + semClasse + ' quadro(s)' : 'sempre posta'}; ` +
        `no fim, classe ${presa ? 'PRESA' : 'retirada'}, seletor ${marcado ? 'certo' : 'ERRADO'}, escolha guardada: ${guardado || 'nenhuma'}${guardouCerto ? '' : ' (ERRADA)'}`);
    },

    /* ── Contraste de um elemento como está agora (o casos.ps1 põe o mouse em cima) ── */
    contrasteDe(seletor) {
      const el = $(seletor);
      const e = getComputedStyle(el);
      const taxa = contraste(cor(e.color), cor(e.backgroundColor));
      const tamanho = parseFloat(e.fontSize);
      const grande = tamanho >= 24 || (tamanho >= 18.66 && parseInt(e.fontWeight, 10) >= 700);
      const minimo = grande ? 3 : 4.5;
      return { taxa, minimo, texto: e.color, fundo: e.backgroundColor, tamanho: Math.round(tamanho), nome: nome(el) };
    },

    /* ── Alto contraste do Windows (cores forçadas) ──
       O que é desenhado só com cor de fundo some: o sistema troca os fundos. */
    async altoContraste() {
      await pronto();
      const pagina = getComputedStyle(document.body).backgroundColor;
      const some = (el) => {
        if (!el) return false;
        const e = getComputedStyle(el);
        const f = cor(e.backgroundColor);
        const temImagem = e.backgroundImage !== 'none';
        const temBorda = parseFloat(e.borderTopWidth) > 0 && e.borderTopStyle !== 'none';
        return !temImagem && !temBorda && (f[3] === 0 || e.backgroundColor === pagina);
      };
      const lista = [
        ['as três barras do botão do menu', '.menu-toggle span'],
        ['o traço do rótulo das seções', null, () => {
          const e = getComputedStyle($('.rotulo'), '::before');
          return cor(e.backgroundColor)[3] === 0 || e.backgroundColor === pagina;
        }],
        ['a barra "antes" do case', '.arte__barra:not(.arte__barra--depois)'],
        ['o disco do seletor de tema', '.tema__botao'],
      ];
      const sumiram = lista.filter(([, seletor, teste]) => (teste ? teste() : some($(seletor)))).map(([oQue]) => oQue);
      const ativo = matchMedia('(forced-colors: active)').matches;
      return r(ativo && sumiram.length,
        `cores forçadas ${ativo ? 'ligadas' : 'NÃO ligaram (o navegador não imitou)'}; fundo da página ${pagina}; ` +
        `${sumiram.length ? 'ficam sem desenho: ' + sumiram.join('; ') : 'nada some'}`);
    },

    /* ── Fonte do título: baixada uma vez só? ── */
    async fonteDoTitulo() {
      await pronto();
      await document.fonts.ready;
      await esperar(800);
      // A Playfair Display vem do Google Fonts: um arquivo para o normal e um para o itálico
      const lista = performance.getEntriesByType('resource').filter((e) => /playfairdisplay/i.test(e.name));
      const carregou = document.fonts.check('500 1em "Playfair Display"');
      return r(lista.length < 1 || lista.length > 2 || !carregou,
        `Playfair Display ${carregou ? 'carregada' : 'NÃO carregou'}; pedida ${lista.length} vez(es)` +
        (lista.length ? ' (' + lista.map((e) => `${e.initiatorType}, ${Math.round((e.transferSize || e.encodedBodySize) / 1024)} KB`).join('; ') + ')' : ''));
    },

    /* ── Peso da página (nota, não defeito) ── */
    async peso() {
      await pronto();
      await document.fonts.ready;
      await esperar(1500);
      const nav = performance.getEntriesByType('navigation')[0];
      const itens = performance.getEntriesByType('resource');
      const tamanho = (e) => e.transferSize || e.encodedBodySize || 0;
      const total = tamanho(nav) + itens.reduce((s, e) => s + tamanho(e), 0);
      const maiores = itens.slice().sort((a, b) => tamanho(b) - tamanho(a)).slice(0, 4)
        .map((e) => `${e.name.split('/').pop().split('?')[0].slice(0, 28)} ${Math.round(tamanho(e) / 1024)} KB`);
      const deFora = itens.filter((e) => new URL(e.name).origin !== location.origin).length;
      return r(false,
        `${itens.length + 1} arquivos, ${Math.round(total / 1024)} KB pela rede (${deFora} de outro endereço); ` +
        `maiores: ${maiores.join(', ')}; página pronta em ${Math.round(nav.domContentLoadedEventEnd)} ms`);
    },

    /* ── Moldura dos Benefícios com "reduzir movimento" ── */
    async molduraParada() {
      await pronto();
      const moldura = $('.quadro');
      const painel = $('.quadro__painel');
      scrollTo(0, topo(moldura) - innerHeight * 0.3);
      await esperar(500);
      const item = $$('.beneficios__abrir')[2];
      item.click();
      await esperar(150);
      const abriu = !painel.hidden && moldura.classList.contains('aberto') && !$('.quadro__icone').style.transform &&
        document.activeElement === painel;
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      await esperar(150);
      const fechou = painel.hidden && !moldura.classList.contains('aberto') && !moldura.classList.contains('fechando') &&
        document.activeElement === item;
      return r(!abriu || !fechou,
        `com "reduzir movimento": abriu direto, com o ícone no lugar e o foco no painel: ${abriu ? 'sim' : 'NÃO'}; ` +
        `Esc fechou direto e devolveu o foco ao item: ${fechou ? 'sim' : 'NÃO'}`);
    },

    /* ── Esc com um benefício aberto e a leitura em outro lugar ── */
    async escLonge() {
      await pronto();
      const moldura = $('.quadro');
      await rolarAte(topo(moldura) - innerHeight * 0.3);
      await esperar(1200);
      $$('.beneficios__abrir')[1].click();
      await esperar(1600);
      await rolarAte(topo($('#solucao')) - alturaHeader());
      await esperar(900);
      const y0 = scrollY;
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      await esperar(1800);
      const pulo = Math.round(scrollY - y0);
      return r(Math.abs(pulo) > 100,
        `com um benefício aberto e a leitura de volta na Solução, o Esc ` +
        (Math.abs(pulo) > 100 ? `levou a página ${Math.abs(pulo)} px para ${pulo > 0 ? 'baixo' : 'cima'}, até os Benefícios` : 'fechou o painel sem mexer na rolagem'));
    },

    /* ── Impressão (o casos.ps1 liga a mídia "print" antes) ── */
    impressao() {
      const raiz = document.documentElement;
      const corpo = getComputedStyle(document.body);
      const textoClaro = luminancia(cor(corpo.color)) > 0.6;
      const hero = parseFloat(getComputedStyle($('.hero__inner')).opacity);
      const escondidos = $$('[data-revelar]').filter((el) => parseFloat(getComputedStyle(el).opacity) < 0.99).length;
      const semTraco = $$('.traco').filter((svg) =>
        [...svg.querySelectorAll('path, circle, rect')].some((t) => Math.abs(parseFloat(getComputedStyle(t).strokeDashoffset)) > 0.01)).length;
      // Os desenhos do case pelo que está de fato desenhado, e não pela classe
      const aneis = $$('.arte__valor').filter((c) => parseFloat(getComputedStyle(c).strokeDashoffset) > 99.9).length +
        $$('.arte__barra--depois').filter((b) => !['none', '1'].includes(getComputedStyle(b).scale)).length;
      const contorno = Math.abs(parseFloat(getComputedStyle($('.quadro__borda rect')).strokeDashoffset)) > 0.01;
      const cabecalho = getComputedStyle($('.header')).position;
      const iconesPequenos = $$('.beneficios__icone').filter((i) => !['none', '1'].includes(getComputedStyle(i).scale)).length;
      const linha = $('.trilho__linha').getBoundingClientRect().height;
      const passos = $$('.trilho li');
      const curso = passos.length > 1
        ? passos[passos.length - 1].getBoundingClientRect().top - passos[0].getBoundingClientRect().top : 0;
      const passosApagados = passos.filter((li) => luminancia(cor(getComputedStyle(li, '::before').backgroundColor)) > 0.6).length;
      const rotulos = $$('.rotulo').filter((el) => getComputedStyle(el, '::before').transform !== 'none').length;
      const partes = [];
      if (textoClaro) partes.push(`o texto continua claro (${corpo.color}), feito para fundo escuro`);
      if (hero < 0.99) partes.push(`o título do começo sai com ${fmt(hero * 100, 0)}% de opacidade (apagado pela rolagem)`);
      if (escondidos) partes.push(`${escondidos} blocos invisíveis`);
      if (semTraco) partes.push(`${semTraco} ícones sem o desenho (ainda não tinham aparecido na tela)`);
      if (aneis) partes.push(`${aneis} desenhos do case vazios`);
      if (contorno) partes.push('a moldura dos Benefícios sem contorno');
      if (iconesPequenos) partes.push(`${iconesPequenos} ícones dos Benefícios encolhidos`);
      if (linha < curso * 0.9) partes.push(`a linha do trilho com ${fmt(linha, 0)} px de ${fmt(curso, 0)}`);
      if (passosApagados) partes.push(`${passosApagados} passos do trilho apagados`);
      if (rotulos) partes.push(`${rotulos} rótulos de seção sem o traço`);
      return r(partes.length,
        `tema ${raiz.dataset.tema}, rolagem em ${Math.round(scrollY)} px, cabeçalho "${cabecalho}": ` +
        (partes.length ? partes.join('; ') : `tudo sai desenhado e com texto escuro; linha do trilho com ${fmt(linha, 0)} px de ${fmt(curso, 0)}`));
    },

    /* ── Custo da rolagem: quadros longos enquanto a página desce ── */
    async rolarMedindo(ms) {
      await pronto();
      scrollTo(0, 0);
      await esperar(300);
      const fim = maxRolagem();
      const intervalos = [];
      let ultimo = performance.now();
      const t0 = ultimo;
      while (performance.now() - t0 < ms) {
        await quadro();
        const agora = performance.now();
        intervalos.push(agora - ultimo);
        ultimo = agora;
        scrollTo(0, fim * Math.min(1, (agora - t0) / ms));
      }
      const longos = intervalos.filter((v) => v > 50).length;
      const ordenados = intervalos.slice().sort((a, b) => a - b);
      return {
        quadros: intervalos.length,
        media: intervalos.reduce((s, v) => s + v, 0) / intervalos.length,
        p95: ordenados[Math.floor(ordenados.length * 0.95)],
        pior: ordenados[ordenados.length - 1],
        longos,
      };
    },
  };
})();

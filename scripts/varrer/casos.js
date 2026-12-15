// Homio Stones — casos da varredura (scripts/varrer/casos.ps1)
//
// Injetado em cada página antes de qualquer script dela. Guarda os erros de
// JavaScript e expõe window.__casos: cada função é uma situação de uso que a
// conferência e a varredura por largura não cobrem, e devolve
// { defeito, detalhe }, com o que mediu. O casos.ps1 chama uma por uma e faz o
// que só o navegador de fora consegue: apertar tecla de verdade, deitar a
// tela, imitar a impressão, voltar pelo histórico, frear o processador.
//
// São os casos da landing de 14/12/2026 (topo, resultados, case Stonera,
// dúvidas e agendar).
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
  const maxRolagem = () => document.documentElement.scrollHeight - innerHeight;
  const opacidade = (el) => parseFloat(getComputedStyle(el).opacity);
  const exibido = (el) => !!el && getComputedStyle(el).display !== 'none' && el.getClientRects().length > 0;
  // Quanto do fio já se desenhou: a propriedade scale de um ::before ("none" é inteiro)
  const escala = (el, pseudo) => { const s = getComputedStyle(el, pseudo).scale; return s === 'none' ? 1 : parseFloat(s); };
  // Uma dúvida: quanto da resposta está aberto, em px (a altura dela menos a da pergunta)
  const respostaAVista = (pergunta) => Math.round(pergunta.offsetHeight - pergunta.querySelector('summary').offsetHeight);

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
  const sobre = (cima, baixo) => {
    const a = cima[3];
    return [0, 1, 2].map((i) => cima[i] * a + baixo[i] * (1 - a)).concat(1);
  };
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
  const BRANCO = [255, 255, 255, 1];

  // Os números do case, como estão à vista e como ficam no fim da contagem
  // (enquanto conta, o interface/revelar.js põe o número que anda num <span
  // aria-hidden> e o valor final num <span> só para leitor de tela)
  function numerosDoCase() {
    return $$('[data-contar]').map((n) => {
      const andando = n.querySelector('[aria-hidden="true"]');
      const final = n.querySelector('.visualmente-oculto');
      return { visivel: (andando || n).textContent.trim(), final: (final || n).textContent.trim() };
    });
  }

  // Os elementos que seguram texto à vista (fora o que é só para leitor de tela)
  function comTexto() {
    const vistos = new Set();
    const andador = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let no = andador.nextNode(); no; no = andador.nextNode()) {
      const el = no.parentElement;
      if (!no.nodeValue.trim() || vistos.has(el) || !el.getClientRects().length) continue;
      if (el.closest('script, style, .visualmente-oculto')) continue;
      vistos.add(el);
    }
    return [...vistos];
  }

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

    /* ── Barra completa nas larguras apertadas (961 a 1200 px) ──
       As abas, o botão e o seletor de tema cabem sem encostar um no outro? */
    async barraApertada() {
      await pronto();
      await esperar(1400);
      const caixa = (s) => $(s).getBoundingClientRect();
      const logo = caixa('.logo');
      const nav = caixa('.nav');
      const acoes = caixa('.header__acoes');
      const largura = document.documentElement.clientWidth;
      const folgas = [Math.round(nav.left - logo.right), Math.round(acoes.left - nav.right)];
      const sobrepoe = folgas.some((f) => f < 0);
      const passa = acoes.right > largura + 0.5;
      const linhas = $$('.titulo__linha').map((l) => Math.round(l.getBoundingClientRect().height / parseFloat(getComputedStyle(l).lineHeight)));
      return r(sobrepoe || passa,
        `janela de ${largura} px: folga de ${folgas[0]} px entre o logo e as abas e de ${folgas[1]} px entre o botão e o seletor de tema` +
        `${sobrepoe ? ' (SOBREPÕE)' : ''}; o fim da barra fica em ${Math.round(acoes.right)} px${passa ? ' (PASSA DA JANELA)' : ''}; ` +
        `título de ${Math.round(parseFloat(getComputedStyle($('.titulo')).fontSize))} px, em ${linhas.join(' + ')} linha(s)`);
    },

    /* ── Dúvidas pelo teclado ──
       O casos.ps1 põe o foco na primeira pergunta, anda com o Tab e aperta
       Enter e Espaço de verdade. */
    async focarDuvida(indice) {
      await pronto();
      const pergunta = $$('.pergunta summary')[indice];
      await rolarAte(topo(pergunta) - innerHeight * 0.4);
      await esperar(900);
      pergunta.focus({ preventScroll: true });
      return document.activeElement === pergunta;
    },
    // Como está a dúvida de número "indice" e onde está o foco
    duvida(indice) {
      const pergunta = $$('.pergunta')[indice];
      const titulo = pergunta.querySelector('summary');
      return {
        aberta: pergunta.open,
        resposta: respostaAVista(pergunta),
        focoNela: document.activeElement === titulo,
        marca: getComputedStyle(titulo).outlineStyle !== 'none' && parseFloat(getComputedStyle(titulo).outlineWidth) > 0,
        foco: nome(document.activeElement),
        abertas: $$('.pergunta[open]').length,
      };
    },

    /* ── Números do case no celular ──
       Com só o alto do case na tela, o terceiro número não devia ter contado. */
    async caseNoCelular() {
      await pronto();
      const caixa = $('.case');
      const numeros = $$('[data-contar]');
      const ultimo = numeros[numeros.length - 1];
      const bloco = ultimo.closest('.numero');
      // Um quarto do case à vista (o bastante para ele "aparecer"), o resto abaixo da tela
      const aVista = Math.min(caixa.offsetHeight * 0.25, innerHeight * 0.5);
      await rolarAte(topo(caixa) - innerHeight * 0.94 + aVista);
      await esperar(2800);
      const c = ultimo.getBoundingClientRect();
      const fora = c.top >= innerHeight;
      const contou = ultimo.dataset.contado === '1';
      const fio = bloco.classList.contains('visivel');
      const texto = ultimo.textContent.trim();
      // Descendo até ele: aí sim conta, junto com o fio em cima dele, e termina no valor do texto
      await rolarAte(topo(ultimo) - innerHeight * 0.5);
      await esperar(2800);
      const contouDepois = ultimo.dataset.contado === '1' && ultimo.textContent.trim() === texto &&
        bloco.classList.contains('visivel') && escala(bloco, '::before') >= 0.99;
      return r((contou && fora) || !contouDepois,
        `case de ${caixa.offsetHeight} px de altura numa tela de ${innerHeight} px; com ${Math.round(aVista)} px dele à vista, ` +
        `o terceiro número ("${texto}") ${contou ? 'já contou' : 'ainda não contou'}, ` +
        `${fora ? Math.round(c.top - innerHeight) + ' px abaixo da tela' : 'já na tela'}; o fio em cima dele ${fio ? 'já se desenhou' : 'ainda espera aparecer'}; ` +
        `descendo até ele, ${contouDepois ? 'contou junto com o fio e parou em "' + ultimo.textContent.trim() + '"' : 'NÃO contou'}`);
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
       O sistema troca os fundos: o que é desenhado só com cor de fundo some, e
       o texto pintado com degradê também (a letra é transparente). */
    async altoContraste() {
      await pronto();
      await rolarAte(maxRolagem(), 30, 40);
      await esperar(1200);
      const pagina = getComputedStyle(document.body).backgroundColor;
      // Some quem não tem imagem nem borda e ficou sem fundo, ou com o fundo da página
      const some = (seletor, pseudo) => {
        const el = $(seletor);
        if (!el) return true;
        const e = getComputedStyle(el, pseudo);
        const temImagem = e.backgroundImage !== 'none' && e.color !== pagina;
        const temBorda = parseFloat(e.borderTopWidth) > 0 && e.borderTopStyle !== 'none' && e.borderTopColor !== pagina;
        return !temImagem && !temBorda && (cor(e.backgroundColor)[3] === 0 || e.backgroundColor === pagina);
      };
      const lista = [
        ['as três barras do botão do menu', '.menu-toggle span'],
        ['o disco do seletor de tema', '.tema__botao'],
        ['o losango das tarjas', '.tarja', '::before'],
        ['o fio de marca dos resultados', '.resultado', '::before'],
        ['o fio em cima dos números do case', '.numero', '::before'],
        ['o fio em cima dos passos de agendar', '.agende__passos li', '::before'],
        ['o "+" das dúvidas', '.pergunta summary', '::after'],
        ['a moldura do cartão de agendar', '.agende__cartao'],
      ];
      const sumiram = lista.filter(([, seletor, pseudo]) => some(seletor, pseudo)).map(([oQue]) => oQue);
      const transparentes = comTexto().filter((el) => !el.closest('[aria-hidden="true"]') &&
        getComputedStyle(el).webkitTextFillColor === 'rgba(0, 0, 0, 0)').map(nome);
      if (transparentes.length) sumiram.push('texto em degradê com a letra transparente: ' + transparentes.slice(0, 3).join(', '));
      const ativo = matchMedia('(forced-colors: active)').matches;
      return r(!ativo || sumiram.length,
        `cores forçadas ${ativo ? 'ligadas' : 'NÃO ligaram (o navegador não imitou)'}; fundo da página ${pagina}; ` +
        `${sumiram.length ? 'ficam sem desenho: ' + sumiram.join('; ') : lista.length + ' desenhos feitos de fundo continuam à vista e nenhum texto em degradê some'}`);
    },

    /* ── Letra da página: carregou nos pesos que o texto à vista usa? ──
       O navegador só baixa o arquivo de um peso quando algum texto pede esse
       peso: perguntar por um peso que a página não usa (o 600, por exemplo)
       dá "não carregou" sem ser defeito. E os arquivos do Google Fonts não
       aparecem na lista de recursos da página: conta-se a letra carregada. */
    async letra() {
      await pronto();
      await document.fonts.ready;
      await esperar(800);
      const pesos = [...new Set(comTexto().map((el) => getComputedStyle(el).fontWeight))].sort();
      const faltam = pesos.filter((p) => !document.fonts.check(`${p} 1em Montserrat`));
      const usada = /Montserrat/.test(getComputedStyle(document.body).fontFamily);
      const carregadas = [...document.fonts].filter((f) => /Montserrat/.test(f.family) && f.status === 'loaded');
      const pesosCarregados = [...new Set(carregadas.map((f) => f.weight))].sort();
      return r(faltam.length || !usada || !carregadas.length,
        `texto à vista nos pesos ${pesos.join(', ')}; ` +
        (faltam.length ? `Montserrat NÃO carregou nos pesos ${faltam.join(', ')}` : 'Montserrat carregada em todos eles') +
        `; ${carregadas.length} arquivo(s) de letra carregado(s)${pesosCarregados.length ? ' (pesos ' + pesosCarregados.join(', ') + ')' : ''}` +
        (usada ? '' : '; o corpo da página NÃO pede a Montserrat'));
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

    /* ── Impressão (o casos.ps1 liga a mídia "print" antes) ──
       O papel sai sem os fundos: texto claro e texto pintado com degradê somem.
       E o papel não rola: tudo tem de estar à vista, desenhado e aberto. */
    impressao() {
      const raiz = document.documentElement;
      const textos = comTexto().filter((el) => !el.closest('[aria-hidden="true"]'));
      // Fora o botão roxo, que leva o fundo junto para o papel (print-color-adjust)
      const claros = textos.filter((el) => !el.closest('.btn--primary') &&
        luminancia(sobre(cor(getComputedStyle(el).color), BRANCO)) > 0.6).map(nome);
      const pintados = textos.filter((el) => getComputedStyle(el).webkitTextFillColor === 'rgba(0, 0, 0, 0)').map(nome);
      const doTopo = $$('.hero .tarja, .hero .titulo__linha, .hero__sub, .hero__acoes, .hero__prova').filter((el) => opacidade(el) < 0.99).length;
      const escondidos = $$('[data-revelar]').filter((el) => opacidade(el) < 0.99).length;
      const fios = $$('.tarja, .numero, .resultado, .agende__passos li').filter((el) => escala(el, '::before') < 0.99).length;
      const bundles = $$('.tela__bundles li').filter((li) => opacidade(li) < 0.99).length;
      const controles = ['.nav', '.header__acoes', '.tema', '.topo', '.bundle', '.fundo-particulas'].filter((s) => exibido($(s)));
      const cabecalho = getComputedStyle($('.header')).position;
      const cenas = ['.hero', '.case', '.agende__cartao'].filter((s) => cor(getComputedStyle($(s)).backgroundColor)[3] > 0);
      const fechadas = $$('.pergunta').filter((p) => respostaAVista(p) < 20).length;
      const lidos = numerosDoCase();
      const numeros = lidos.map((l) => l.visivel).join(', ');
      const contando = lidos.filter((l) => l.visivel !== l.final);
      const partes = [];
      if (claros.length) partes.push(`${claros.length} texto(s) claro(s), feitos para fundo escuro: ${claros.slice(0, 3).join(', ')}`);
      if (pintados.length) partes.push(`${pintados.length} texto(s) em degradê, que somem sem os fundos: ${pintados.slice(0, 3).join(', ')}`);
      if (doTopo) partes.push(`${doTopo} blocos do topo apagados`);
      if (escondidos) partes.push(`${escondidos} blocos invisíveis`);
      if (fios) partes.push(`${fios} fios e losangos por desenhar`);
      if (bundles) partes.push(`${bundles} bundles da tela do catálogo apagados`);
      if (controles.length) partes.push(`controles e enfeites de tela no papel: ${controles.join(', ')}`);
      if (cabecalho !== 'static') partes.push(`o cabeçalho continua preso ("${cabecalho}")`);
      if (cenas.length) partes.push(`cena com fundo escuro no papel: ${cenas.join(', ')}`);
      if (fechadas) partes.push(`${fechadas} dúvidas saem sem a resposta`);
      if (contando.length) partes.push(`números do case no meio da contagem: ${contando.map((l) => `${l.visivel} em vez de ${l.final}`).join(', ')}`);
      return r(partes.length,
        `tema ${raiz.dataset.tema}, rolagem em ${Math.round(scrollY)} px: ` +
        (partes.length ? partes.join('; ') : `${textos.length} textos, todos escuros e sem degradê; nada escondido; as ${$$('.pergunta').length} dúvidas com a resposta à vista; números ${numeros}; só o logo no cabeçalho`));
    },

    /* ── Impressão no meio da contagem (o casos.ps1 espera a contagem começar
       e liga a mídia "print"): o papel não espera, sai o número que estiver na tela ── */
    numerosNoPapel() {
      const lidos = numerosDoCase();
      const errados = lidos.filter((l) => l.visivel !== l.final);
      return r(errados.length, errados.length
        ? `o papel sai com o número pela metade: ${errados.map((l) => `${l.visivel} em vez de ${l.final}`).join(', ')}`
        : `os números saem no valor final (${lidos.map((l) => l.visivel).join(', ')})`);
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

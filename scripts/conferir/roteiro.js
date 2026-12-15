// Homio Stones — roteiro de conferência (scripts/conferir/conferir.ps1)
//
// Injetado em cada página antes de qualquer script dela. Guarda os erros de
// JavaScript desde o começo e expõe window.__conferir: cada função é um item
// do roteiro do ENTREGA.md (seção 5), roda em tempo real e devolve
// { ok, detalhe }, com o que mediu. O conferir.ps1 chama uma por uma e faz o
// que só o navegador de fora consegue: recarregar, mudar o tamanho da janela,
// ligar "reduzir movimento", abrir outra aba.
//
// É o roteiro da landing de 14/12/2026 (topo, resultados, case,
// dúvidas e agendar). A ordem das chamadas importa: os números do case só
// contam uma vez por carga, então "caso" roda antes de quem rola a página
// inteira ("zonas", "abas", "agendar").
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

  // As âncoras da página, na ordem
  const SECOES = ['plataforma', 'resultados', 'case', 'duvidas', 'agendar'];
  const NUMEROS_DO_CASE = ['4.500', '97%', '98%', '3.700', '63'];

  const esperar = (ms) => new Promise((ok) => setTimeout(ok, ms));
  const quadro = () => new Promise((ok) => requestAnimationFrame(() => ok()));
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const css = (el, p) => getComputedStyle(el).getPropertyValue(p).trim();
  const num = (el, p) => parseFloat(css(el, p)) || 0;
  const opacidade = (el) => parseFloat(getComputedStyle(el).opacity);
  // Quanto do fio já se desenhou: a propriedade scale de um ::before ("none" é inteiro)
  const escala = (el, pseudo) => { const s = getComputedStyle(el, pseudo).scale; return s === 'none' ? 1 : parseFloat(s); };
  const fmt = (v, casas = 2) => Number(v).toFixed(casas).replace('.', ',');
  const simNao = (v) => (v ? 'sim' : 'NÃO');
  const r = (ok, detalhe) => ({ ok: !!ok, detalhe });
  // Topo na página pelo layout (sem as animações)
  const topo = (el) => { let y = 0; for (let n = el; n; n = n.offsetParent) y += n.offsetTop; return y; };
  const alturaHeader = () => $('.header').offsetHeight;
  const maxRolagem = () => document.documentElement.scrollHeight - innerHeight;
  const linhaDosOlhos = () => alturaHeader() + (innerHeight - alturaHeader()) * 0.3;
  const exibido = (el) => !!el && getComputedStyle(el).display !== 'none' && el.getClientRects().length > 0;
  const comMouse = () => matchMedia('(hover: hover) and (pointer: fine)').matches;
  // Luminância simples de uma cor "rgb(...)", de 0 (preto) a 1 (branco)
  const clara = (cor) => { const [vr, vg, vb] = cor.match(/\d+(\.\d+)?/g).map(Number); return (0.2126 * vr + 0.7152 * vg + 0.0722 * vb) / 255 > 0.5; };

  // Rola como uma pessoa: em passos, para as molas e a cena receberem o movimento
  async function rolarAte(y, passos = 14, intervalo = 30) {
    y = Math.max(0, Math.min(y, maxRolagem()));
    const de = scrollY;
    for (let i = 1; i <= passos; i++) {
      scrollTo(0, de + (y - de) * i / passos);
      await esperar(intervalo);
    }
  }

  // Lê um bloco de cima a baixo: tudo que aparece ao entrar na tela aparece,
  // mesmo quando o bloco é mais alto que a janela (as listas no celular)
  async function lerBloco(el) {
    const inicio = topo(el) - innerHeight * 0.7;
    const fim = topo(el) + el.offsetHeight - innerHeight * 0.55;
    await rolarAte(inicio);
    await esperar(500);
    if (fim > inicio) await rolarAte(fim, Math.max(14, Math.ceil((fim - inicio) / 120)), 40);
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

  // O mouse passando pelo topo, num ponto dado em fração da largura e da altura dele
  function mouseNoTopo(fx, fy) {
    const hero = $('.hero');
    const c = hero.getBoundingClientRect();
    hero.dispatchEvent(new PointerEvent('pointermove', {
      pointerType: 'mouse', bubbles: true, clientX: c.left + c.width * fx, clientY: c.top + c.height * fy,
    }));
  }
  const inclinacao = () => {
    const pilha = $('.bundle__pilha');
    return { x: pilha.style.getPropertyValue('--bx'), y: pilha.style.getPropertyValue('--by') };
  };

  // Uma dúvida: quanto da resposta está aberto, em px (a altura dela menos a da pergunta)
  const respostaAVista = (pergunta) => Math.round(pergunta.offsetHeight - pergunta.querySelector('summary').offsetHeight);

  window.__conferir = {
    pronto,

    semErros() {
      return r(!erros.length, erros.length ? erros.slice(0, 3).join(' | ') : 'nenhum');
    },

    async carregou() {
      await pronto();
      const classes = document.documentElement.className;
      const barraEscura = $('.header').classList.contains('cena-escura');
      const acesa = abaAcesa();
      const ok = /\bjs\b/.test(classes) && /\bpronto\b/.test(classes) && scrollY === 0 && !erros.length && barraEscura && !acesa;
      return r(ok, `classes "${classes}"; rolagem ${scrollY}; barra sobre o topo: ${barraEscura ? 'escura' : 'DO TEMA'}; aba acesa no topo: ${acesa || 'nenhuma'}; erros: ${erros.length}${erros.length ? ' (' + erros[0] + ')' : ''}`);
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

    // Topo: o texto entra em sequência, a foto acende e as chapas assentam
    async topo() {
      await pronto();
      // A última entrada é a etiqueta do bundle (1,7 s + 0,7 s depois de "pronto")
      await esperar(2600);
      const blocos = $$('.hero .tarja, .hero .titulo__linha, .hero__sub, .hero__acoes, .hero__prova');
      const apagados = blocos.filter((el) => opacidade(el) < 0.99).length;
      const foto = $('.hero__foto');
      const luzDaFoto = opacidade(foto);
      const fotoOk = foto.classList.contains('carregada') && foto.naturalWidth > 0 && Math.abs(luzDaFoto - 0.6) < 0.02;
      const linhas = $$('.titulo__linha').map((l) => Math.round(l.getBoundingClientRect().height / parseFloat(getComputedStyle(l).lineHeight)));
      const comum = `${blocos.length - apagados} de ${blocos.length} blocos do texto à vista; foto de pedra ${fotoOk ? 'acesa' : 'NÃO acendeu'} (opacidade ${fmt(luzDaFoto)}); título em ${linhas.join(' + ')} linha(s)`;
      if (!exibido($('.bundle'))) {
        // Menu compacto: só o texto, com os botões de lado a lado na tela estreita
        const larguras = $$('.hero__acoes .btn').map((b) => Math.round(b.getBoundingClientRect().width));
        const coluna = Math.round($('.hero__acoes').getBoundingClientRect().width);
        const cheios = innerWidth > 520 || larguras.every((l) => Math.abs(l - coluna) <= 1);
        return r(!apagados && fotoOk && cheios, `${comum}; pilha de chapas fora (só no computador); botões com ${larguras.join(' e ')} px numa coluna de ${coluna} px`);
      }
      const partes = $$('.chapa > i');
      const partesApagadas = partes.filter((el) => opacidade(el) < 0.99).length;
      const chapas = $$('.chapa').length;
      const em3d = getComputedStyle($('.bundle__pilha')).transformStyle === 'preserve-3d';
      const etiqueta = opacidade($('.bundle__etiqueta'));
      const ok = !apagados && fotoOk && chapas === 7 && !partesApagadas && em3d && etiqueta >= 0.99 && linhas.every((l) => l === 1);
      return r(ok, `${comum}; ${chapas} chapas, ${partes.length - partesApagadas} de ${partes.length} faces acesas, em 3D: ${simNao(em3d)}; etiqueta à vista: ${simNao(etiqueta >= 0.99)}`);
    },

    // O mouse inclina a pilha de chapas, com mola, e ela volta ao lugar quando ele sai
    async pilha() {
      await pronto();
      if (!comMouse() || !exibido($('.bundle'))) return r(true, 'sem mouse ou sem a pilha nesta tela: não se aplica');
      await rolarAte(0, 1);
      await esperar(300);
      mouseNoTopo(0.9, 0.2);
      await esperar(1400);
      const com = inclinacao();
      $('.hero').dispatchEvent(new PointerEvent('pointerleave', { pointerType: 'mouse' }));
      await esperar(1800);
      const sem = inclinacao();
      const inclinou = Math.abs(parseFloat(com.x) - 0.4) < 0.03 && Math.abs(parseFloat(com.y) + 0.3) < 0.03;
      const voltou = Math.abs(parseFloat(sem.x)) < 0.01 && Math.abs(parseFloat(sem.y)) < 0.01;
      return r(inclinou && voltou, `com o mouse no canto de cima, à direita, a pilha girou ${com.x || '(nada)'} e levantou ${com.y || '(nada)'} (esperado 0,4 e -0,3); com o mouse fora, voltou para ${sem.x || '(nada)'} e ${sem.y || '(nada)'}`);
    },

    async cabecalho() {
      await pronto();
      // Uma tela abaixo do alto: já sobre os Resultados, e o case ainda fora da tela
      await rolarAte(innerHeight);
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

    // Números do case: contam do zero quando aparecem e param no valor do texto;
    // antes deles, os desenhos dos quatro recursos se montam peça por peça
    async caso() {
      await pronto();
      const lista = $('.case__numeros');
      const numeros = $$('[data-contar]');
      // Salto direto para logo acima dos números: nada no caminho aparece antes da hora
      scrollTo(0, Math.max(0, topo(lista) - innerHeight - 60));
      await esperar(400);
      const cedo = numeros.filter((n) => n.dataset.contado).length;
      const menores = numeros.map(() => Infinity);
      let comMilhar = false;
      let medindo = true;
      const valorDe = (n) => {
        const visivel = n.querySelector('span[aria-hidden]');
        return visivel ? visivel.textContent.trim() : null;
      };
      (async () => {
        while (medindo) {
          numeros.forEach((n, i) => {
            const texto = valorDe(n);
            if (texto === null) return;
            menores[i] = Math.min(menores[i], parseInt(texto.replace(/\./g, ''), 10));
            if (/^\d\.\d{3}$/.test(texto)) comMilhar = true;
          });
          await quadro();
        }
      })();
      await rolarAte(topo(lista) - innerHeight * 0.45);
      // No celular os números ficam empilhados, mais altos que a tela: passa por todos
      for (const n of numeros) await rolarAte(Math.max(scrollY, topo(n) - innerHeight * 0.6));
      await esperar(3200);
      medindo = false;
      const textos = numeros.map((n) => n.textContent.trim());
      const parados = numeros.every((n) => n.dataset.contado === '1' && !n.querySelector('span'));
      const certos = textos.join(' / ') === NUMEROS_DO_CASE.join(' / ');
      const doZero = menores.every((v, i) => v < parseInt(NUMEROS_DO_CASE[i].replace(/\./g, ''), 10) * 0.2);
      // Os desenhos dos recursos (Vitrine, Reserva, Preço, Ofertas)
      const solucoes = $$('.solucao');
      for (const s of solucoes) await lerBloco(s);
      await esperar(2000);
      const pecas = $$('.solucao :is(.s-filtros i, .s-chapas .laje, .s-linha, .s-linha em, .s-faixa, .s-link)');
      const pecasAVista = pecas.filter((p) => opacidade(p) >= 0.99).length;
      const desenhosOk = solucoes.length === 4 && solucoes.every((s) => s.classList.contains('visivel')) && pecasAVista === pecas.length;
      const ok = !cedo && parados && certos && doZero && comMilhar && desenhosOk;
      return r(ok, `${cedo ? cedo + ' número(s) JÁ TINHAM CONTADO antes de aparecer; ' : ''}contaram a partir de ${menores.map((v) => (v === Infinity ? '(não contou)' : v)).join(', ')} e pararam em ${textos.join(', ')} (esperado ${NUMEROS_DO_CASE.join(', ')}); milhar com ponto no meio da contagem: ${simNao(comMilhar)}; ${solucoes.length} recursos à vista, com ${pecasAVista} de ${pecas.length} peças dos desenhos`);
    },

    // Resultados: o carrossel das quinze ferramentas anda sozinho, em laço, na
    // velocidade combinada, e para com o mouse em cima (scripts/sonda/vitrine.cjs
    // faz a conferência completa: arrastar, teclado, dedo e laço)
    async resultados() {
      await pronto();
      const janela = $('.fichas-janela');
      await lerBloco($('.vitrine'));
      await esperar(3500);
      const fichas = $$('.ficha');
      const originais = fichas.filter((f) => !f.hasAttribute('data-clone'));
      const desenhadas = fichas.filter((f) => f.classList.contains('vista')).length;
      const andou = (ms) => new Promise((ok) => { const a = window.Homio.vitrine.x(); setTimeout(() => ok(window.Homio.vitrine.x() - a), ms); });
      const velocidade = (await andou(2000)) / 2;
      const esperada = window.Homio.vitrine.passo() / 11;
      janela.dispatchEvent(new PointerEvent('pointerenter', { pointerType: 'mouse' }));
      await esperar(1800);
      const comMouse = Math.abs(await andou(800));
      janela.dispatchEvent(new PointerEvent('pointerleave', { pointerType: 'mouse' }));
      const cs = getComputedStyle($('.fichas'));
      const canto = parseFloat(cs.paddingLeft);
      const vao = parseFloat(cs.columnGap);
      const cabem = Math.floor((janela.clientWidth - 2 * canto + vao + 2) / (originais[0].getBoundingClientRect().width + vao));
      const esperadas = innerWidth > 960 ? 3 : innerWidth > 520 ? 2 : 1;
      const ok = originais.length === 15 && desenhadas === fichas.length && Math.abs(velocidade - esperada) / esperada < 0.15 && comMouse < 1 && cabem === esperadas;
      return r(ok, `${originais.length} ferramentas (e ${fichas.length - originais.length} cópias do laço), ${desenhadas} de ${fichas.length} desenhos montados; anda a ${fmt(velocidade, 1)} px/s (esperado ${fmt(esperada, 1)}); com o mouse em cima, ${fmt(comMouse, 1)} px em 0,8 s; ${cabem} ficha(s) por tela nesta largura (esperado ${esperadas})`);
    },

    // Dúvidas: a primeira já vem aberta; clicar abre e fecha, sem mexer nas outras nem na rolagem
    async duvidas() {
      await pronto();
      const perguntas = $$('.pergunta');
      await lerBloco($('.perguntas'));
      await esperar(1600);
      const aVista = perguntas.filter((p) => opacidade(p) >= 0.99).length;
      const soAPrimeira = perguntas[0].open && perguntas.slice(1).every((p) => !p.open);
      const alvo = perguntas[2];
      const pergunta = alvo.querySelector('summary');
      await rolarAte(topo(alvo) - innerHeight * 0.4);
      await esperar(500);
      const y0 = scrollY;
      const fechada = respostaAVista(alvo);
      pergunta.click();
      await esperar(1000);
      const aberta = respostaAVista(alvo);
      const abriu = alvo.open && aberta > 40;
      const virouX = getComputedStyle(pergunta, '::after').rotate === '45deg';
      pergunta.click();
      await esperar(1000);
      const fechou = !alvo.open && respostaAVista(alvo) <= fechada + 1;
      const outras = perguntas[0].open && perguntas.filter((p) => p.open).length === 1;
      const parada = Math.abs(scrollY - y0) < 2;
      const ok = perguntas.length === 7 && aVista === 7 && soAPrimeira && abriu && virouX && fechou && outras && parada;
      return r(ok, `${aVista} de ${perguntas.length} dúvidas à vista; só a primeira aberta ao chegar: ${simNao(soAPrimeira)}; clique em "${pergunta.textContent.trim()}": abriu ${aberta} px de resposta (${simNao(abriu)}), o "+" virou "×": ${simNao(virouX)}; outro clique fechou: ${simNao(fechou)}; as outras ficaram como estavam: ${simNao(outras)}; a rolagem não se mexeu: ${simNao(parada)}`);
    },

    // Os botões "Agendar demonstração" rolam até o cartão; o do cartão sai para a
    // agenda; o botão do canto volta ao topo
    async agendar() {
      await pronto();
      const alvo = document.getElementById('agendar');
      const internos = $$('a[href="#agendar"]');
      await rolarAte(0, 1);
      await esperar(500);
      $('.hero__acoes a[href="#agendar"]').click();
      await esperar(2300);
      const destino = Math.min(topo(alvo) - alturaHeader(), maxRolagem());
      const chegada = Math.round(scrollY);
      const chegou = Math.abs(scrollY - destino) < 3;
      const foco = document.activeElement === alvo;
      const doMenu = $('#menu .btn');
      const halo = doMenu.hasAttribute('aria-current');
      const final = $('.agende__acao a');
      const sai = final.getAttribute('href') === 'https://www.homio.com.br/agendar-demo';
      const cartao = $('.agende__cartao');
      const cartaoAVista = cartao.classList.contains('visivel') && opacidade(cartao) >= 0.99;
      const voltar = $('.topo');
      const mostrado = voltar.classList.contains('mostrar');
      voltar.click();
      await esperar(2300);
      const voltou = scrollY < 2;
      const ok = internos.length === 3 && chegou && foco && halo && sai && cartaoAVista && mostrado && voltou;
      return r(ok, `${internos.length} botões levam ao cartão (esperado 3); o do topo rolou até ${chegada} de ${Math.round(destino)} px, com o foco na seção: ${simNao(foco)}, o cartão à vista: ${simNao(cartaoAVista)} e o botão da barra aceso: ${simNao(halo)}; o do cartão sai para ${final.getAttribute('href')}; o botão do canto voltou ao topo: ${simNao(mostrado && voltou)}`);
    },

    // A barra é escura sobre os blocos escuros (topo, case e cartão de agendar) e
    // das cores do tema sobre as seções claras. Refaz a regra do interface/cena.js
    // em cada parada e compara com a classe da barra e com a cor da letra.
    async zonas() {
      await pronto();
      const h = alturaHeader();
      const paradas = [['alto da página', 0]];
      for (const id of SECOES) {
        const y = topo(document.getElementById(id));
        paradas.push([`chegando em ${id}`, y - h], [`dentro de ${id}`, y + 120]);
      }
      const cartao = $('.agende__cartao');
      const yCartao = topo(cartao);
      paradas.push(['cartão chegando por baixo da barra', yCartao - 30], ['sobre o cartão', yCartao + 60], ['cartão saindo por cima', yCartao + cartao.offsetHeight - 50]);
      const temaEscuro = document.documentElement.dataset.tema === 'escuro';
      // Em janela alta a página acaba antes de a barra chegar em cima do cartão
      const alcanca = maxRolagem() >= yCartao + 60;
      const rever = [];
      let escuras = 0;
      let noCartao = 0;
      for (const [nome, y] of paradas) {
        await rolarAte(y, 6, 25);
        await esperar(850); // a troca de cor leva 0,45 s
        const cab = $('.header');
        const barra = cab.getBoundingClientRect();
        const linha = barra.top + barra.height / 2;
        let cena = false;
        let sobreCartao = false;
        for (const c of $$('main .cena-escura')) {
          const cx = c.getBoundingClientRect();
          if (cx.height <= 0 || cx.bottom <= barra.top || cx.top >= barra.bottom) continue;
          if (cx.left <= 0.5 && cx.right >= document.documentElement.clientWidth - 0.5) {
            cena = cx.top <= linha && cx.bottom > linha;
            sobreCartao = false;
          } else {
            const raio = parseFloat(getComputedStyle(c).borderTopLeftRadius) || 0;
            cena = cx.top + raio <= barra.top && cx.bottom - raio >= barra.bottom;
            sobreCartao = cena;
          }
          if (cena) break;
        }
        const escura = cab.classList.contains('cena-escura');
        const cartaoNaBarra = cab.classList.contains('cena-cartao');
        const letra = getComputedStyle(cab.querySelector('.logo__nome')).color;
        const veu = parseFloat(getComputedStyle(cab, '::before').left) || 0;
        if (escura) escuras++;
        if (cartaoNaBarra) noCartao++;
        const certo = escura === cena && cartaoNaBarra === sobreCartao && clara(letra) === (cena || temaEscuro) && (!sobreCartao || veu > 0);
        if (!certo) rever.push(`${nome} (rolagem ${Math.round(scrollY)}): barra ${escura ? 'escura' : 'do tema'}, esperado ${cena ? 'escura' : 'do tema'}; letra ${letra}`);
      }
      const cartaoCerto = alcanca ? noCartao >= 1 : noCartao === 0;
      return r(!rever.length && cartaoCerto, `${paradas.length} paradas, do alto ao fim do cartão de agendar: barra escura em ${escuras}, das cores do tema nas outras, letra ${temaEscuro ? 'clara em todas' : 'clara sobre o escuro e escura sobre o claro'}; ` +
        (alcanca ? `sobre o cartão de agendar, escura e com o véu só na largura dele em ${noCartao} parada(s)` : 'nesta janela a página acaba antes de a barra ficar em cima do cartão de agendar') +
        (rever.length ? '; REVER: ' + rever.join(' | ') : ''));
    },

    async abas() {
      await pronto();
      if (getComputedStyle($('.menu-toggle')).display !== 'none') return r(true, 'menu compacto nesta largura: ver o item do celular');
      const nav = $('#menu');
      await rolarAte(0, 1);
      await esperar(500);
      const alvo = document.getElementById('duvidas');
      const vistas = new Set();
      nav.querySelector('a[href="#duvidas"]').click();
      const t0 = performance.now();
      while (performance.now() - t0 < 1600) {
        vistas.add(abaAcesa());
        await quadro();
      }
      await esperar(400);
      const destino = Math.min(topo(alvo) - alturaHeader(), maxRolagem());
      const chegada = Math.round(scrollY);
      const chegou = Math.abs(scrollY - destino) < 3;
      const direto = [...vistas].every((v) => v === '#duvidas');
      const foco = document.activeElement === alvo;
      const traco = $('.nav__indicador').classList.contains('visivel');
      // Interromper: volta para os Resultados e mexe na roda no meio do caminho
      nav.querySelector('a[href="#resultados"]').click();
      await esperar(250);
      dispatchEvent(new WheelEvent('wheel', { deltaY: 40 }));
      const y1 = scrollY;
      await esperar(400);
      const parou = Math.abs(scrollY - y1) < 2 && !window.Homio.estado.rolagemAutomatica;
      const ok = chegou && direto && foco && traco && parou;
      return r(ok, `clique em Dúvidas: chegou em ${chegada} de ${Math.round(destino)} px; abas acesas no caminho: ${[...vistas].join(', ')}; traço embaixo da aba: ${simNao(traco)}; foco na seção: ${simNao(foco)}; a roda no meio do caminho parou a rolagem: ${simNao(parou)}`);
    },

    async prepararLeitura() {
      await pronto();
      const item = $$('.pergunta')[3];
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
      const colunas = (s) => getComputedStyle($(s)).gridTemplateColumns.split(' ').length;
      // Fichas do carrossel dos resultados que cabem inteiras na tela
      const fichasPorTela = () => {
        const cs = getComputedStyle($('.fichas'));
        const canto = parseFloat(cs.paddingLeft);
        const vao = parseFloat(cs.columnGap);
        return Math.floor(($('.fichas-janela').clientWidth - 2 * canto + vao + 2) / ($('.ficha').getBoundingClientRect().width + vao));
      };
      return {
        resultados: fichasPorTela(),
        duvidas: colunas('.duvidas'),
        pilha: getComputedStyle($('.bundle')).display !== 'none',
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
      const itens = $$('#menu a').filter((a) => opacidade(a) >= 0.99).length;
      nav.querySelector('a[href="#case"]').click();
      await esperar(200);
      const fechouNoLink = !nav.classList.contains('aberto');
      await esperar(1800);
      const destino = Math.min(topo(document.getElementById('case')) - alturaHeader(), maxRolagem());
      const rolou = Math.abs(scrollY - destino) < 3;
      botao.click();
      await esperar(600);
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      await esperar(400);
      const fechouNoEsc = !nav.classList.contains('aberto');
      const ok = abriu && itens === 4 && semLinha && fechouNoLink && rolou && fechouNoEsc;
      return r(ok, `abriu: ${simNao(abriu)}, com ${itens} de 4 itens à vista; some em degradê, sem linha: ${simNao(semLinha)}; tocar no link fechou: ${simNao(fechouNoLink)} e rolou até a seção: ${simNao(rolou)}; Esc fechou: ${simNao(fechouNoEsc)}`);
    },

    async linkDireto(id) {
      await pronto();
      await esperar(2300);
      const alvo = document.getElementById(id);
      const destino = Math.min(topo(alvo) - alturaHeader(), maxRolagem());
      const ok = location.hash === '' && Math.abs(scrollY - destino) < 3;
      return r(ok, `o # saiu do endereço: ${location.hash === '' ? 'sim' : 'NÃO'}; rolou até ${Math.round(scrollY)} de ${Math.round(destino)} px`);
    },

    // "Reduzir movimento": tudo à vista de uma vez, nada contando, girando ou deslizando
    async reduzido() {
      await pronto();
      const escondidos = $$('[data-revelar]').filter((el) => opacidade(el) < 1).length;
      const doTopo = $$('.hero .tarja, .hero .titulo__linha, .hero__sub, .hero__acoes, .hero__prova, .chapa > i, .bundle__etiqueta')
        .filter((el) => opacidade(el) < 0.99).length;
      const numeros = $$('[data-contar]').map((n) => n.textContent.trim()).join(' / ');
      const fios = $$('.numero, .resultado, .agende__passos li').filter((el) => escala(el, '::before') < 0.99).length;
      // O mouse não inclina a pilha
      mouseNoTopo(0.9, 0.2);
      await esperar(500);
      const pilha = inclinacao();
      // A aba leva direto, sem rolagem animada
      const alvo = document.getElementById('duvidas');
      $('#menu a[href="#duvidas"]').click();
      await esperar(200);
      const destino = Math.min(topo(alvo) - alturaHeader(), maxRolagem());
      const direto = Math.abs(scrollY - destino) < 3;
      // A dúvida abre de uma vez
      const pergunta = $$('.pergunta')[2];
      pergunta.querySelector('summary').click();
      await esperar(120);
      const logo = respostaAVista(pergunta);
      await esperar(700);
      const depois = respostaAVista(pergunta);
      pergunta.querySelector('summary').click();
      const ok = escondidos === 0 && doTopo === 0 && numeros === NUMEROS_DO_CASE.join(' / ') && fios === 0 && !pilha.x && direto && logo === depois && logo > 40;
      return r(ok, `elementos esperando para aparecer: ${escondidos}; partes do topo apagadas: ${doTopo}; números já no valor final: ${numeros}; fios por desenhar: ${fios}; a pilha ${pilha.x ? 'INCLINOU com o mouse' : 'não inclina com o mouse'}; a aba levou direto à seção: ${simNao(direto)}; a dúvida abriu de uma vez: ${simNao(logo === depois && logo > 40)} (${logo} px)`);
    },

    async arquivo() {
      const c = await this.carregou();
      await document.fonts.ready;
      const letra = document.fonts.check('800 1em Montserrat');
      const foto = $('.hero__foto').naturalWidth > 0;
      return r(c.ok && letra && foto, `${c.detalhe}; Montserrat: ${letra ? 'carregada' : 'NÃO carregou'}; foto de pedra: ${foto ? 'carregada' : 'NÃO carregou'}`);
    },
  };
})();

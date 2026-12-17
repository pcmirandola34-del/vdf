// Homio Stones — roteiro de conferência (scripts/conferir/conferir.ps1)
//
// Injetado em cada página antes de qualquer script dela. Guarda os erros de
// JavaScript desde o começo e expõe window.__conferir: cada função é um item
// do roteiro do ENTREGA.md (seção 5), roda em tempo real e devolve
// { ok, detalhe }, com o que mediu. O conferir.ps1 chama uma por uma e faz o
// que só o navegador de fora consegue: recarregar, mudar o tamanho da janela,
// ligar "reduzir movimento", abrir outra aba.
//
// É o roteiro da landing de 16/12/2026 (topo, plataforma, resultados, case,
// dúvidas e agendar), com a prévia do cabeçalho da Homio e o índice da página. A
// ordem das chamadas importa: os números do case só contam uma vez por carga,
// então "caso" roda antes de quem rola a página inteira ("zonas", "abas",
// "agendar").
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
  // Até onde vai o cabeçalho da Homio, do alto da tela para baixo
  const alturaHeader = () => num(document.documentElement, '--cabecalho');
  const indicePreso = () => css($('.indice'), 'position') === 'sticky';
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

  // A aba que o índice deve acender: a da última seção cujo topo passou de 40% da área
  // visível. O topo e a agenda não têm aba.
  function abaEsperada() {
    const secoes = $$('main > section[id]');
    const linha = alturaHeader() + (innerHeight - alturaHeader()) * 0.4;
    let atual = secoes.filter((s) => s.getBoundingClientRect().top <= linha).pop();
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) atual = secoes[secoes.length - 1];
    return atual && $(`.nav a[href="#${atual.id}"]`) ? '#' + atual.id : null;
  }
  const abaAcesa = () => {
    const a = $('.nav [aria-current]');
    return a ? a.getAttribute('href') : null;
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

  // Lugar de um elemento na página pelo layout, sem as animações. Um fio é um <svg>, que
  // não tem offsetTop: vale a distância dele até o bloco em que está, que anda junto
  function lugar(el) {
    const dono = el instanceof SVGElement ? el.parentElement : el;
    let x = 0;
    let y = 0;
    for (let n = dono; n; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; }
    let largura = dono.offsetWidth;
    let altura = dono.offsetHeight;
    if (dono !== el) {
      const d = dono.getBoundingClientRect();
      const s = el.getBoundingClientRect();
      x += s.left - d.left;
      y += s.top - d.top;
      largura = s.width;
      altura = s.height;
    }
    return { esq: x, dir: x + largura, topo: y, pe: y + altura, meioX: x + largura / 2, meioY: y + altura / 2 };
  }

  // O organograma do case: todo recurso tem um fio só à vista, que sai do pé do catálogo
  // (ou continua o tronco, no pé do recurso de cima) e acaba na caixa do nome. Os três
  // arranjos estão em css/style.css (.solucoes); o fio do ramo vira 68 px abaixo de onde
  // começa, no meio da caixa.
  function fiosDoOrganograma() {
    const perto = (a, b) => Math.abs(a - b) <= 2;
    const recursos = $$('.solucao');
    const catalogo = lugar($('.rota__catalogo'));
    const leque = exibido(recursos[0].querySelector('.solucao__leque'));
    const emPe = !leque && exibido($('.rota > .rota__ramo'));
    const ligado = (li, i) => {
      const caixa = lugar(li.querySelector('h4'));
      const [doLeque, doRamo] = ['.solucao__leque', '.solucao__ramo'].map((s) => li.querySelector(s));
      if (exibido(doLeque) === exibido(doRamo)) return false;
      const fio = lugar(leque ? doLeque : doRamo);
      if (leque) {
        const [a, b] = [caixa.meioX, catalogo.meioX].sort((p, q) => p - q);
        return perto(fio.topo, catalogo.pe) && perto(fio.pe, caixa.topo) && perto(fio.esq, a) && perto(fio.dir, b);
      }
      const chega = perto(fio.topo + 68, caixa.meioY);
      const tronco = exibido(doRamo.querySelector('path'));
      if (emPe) {
        const deCima = i ? lugar(recursos[i - 1]) : lugar($('.rota__site'));
        return chega && perto(fio.dir, caixa.esq) && perto(fio.topo, deCima.pe) && tronco === i < recursos.length - 1;
      }
      const naEsquerda = i % 2 === 0;
      return chega && tronco === (i === 0) && perto(fio.topo, i < 2 ? catalogo.pe : lugar(recursos[i - 2]).pe)
        && perto(naEsquerda ? fio.esq : fio.dir, naEsquerda ? caixa.dir : caixa.esq)
        && perto(naEsquerda ? fio.dir - 2 : fio.esq + 2, catalogo.meioX);
    };
    const soltos = recursos.filter((li, i) => !ligado(li, i)).map((li) => li.querySelector('h4').textContent);
    if (emPe) {
      const fio = lugar($('.rota > .rota__ramo'));
      const site = lugar($('.rota__site'));
      if (!(perto(fio.topo, catalogo.pe) && perto(fio.dir, site.esq) && perto(fio.topo + 68, site.meioY) && perto(fio.pe, site.pe))) soltos.push('Site da empresa');
    }
    return { arranjo: leque ? 'em leque' : emPe ? 'em pé' : 'dois a dois', soltos, recursos: recursos.length };
  }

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
      const barraSolta = $('.cabecalho').classList.contains('rolou'); // no alto, ele é só uma faixa transparente
      const acesa = abaAcesa();
      const ok = /\bjs\b/.test(classes) && /\bpronto\b/.test(classes) && scrollY === 0 && !erros.length && !barraSolta && !acesa;
      return r(ok, `classes "${classes}"; rolagem ${scrollY}; cabeçalho no alto: ${barraSolta ? 'JÁ VIROU BARRA' : 'transparente'}; aba acesa no topo: ${acesa || 'nenhuma'}; erros: ${erros.length}${erros.length ? ' (' + erros[0] + ')' : ''}`);
    },

    async irPara(y) {
      await pronto();
      await rolarAte(y);
      await esperar(700);
      return r(true, `rolagem ${Math.round(scrollY)}`);
    },

    async recarregou() {
      await pronto();
      return r(scrollY === 0, `rolagem ${scrollY} depois de recarregar`);
    },

    // Topo: o texto entra em sequência, e as chapas assentam
    async topo() {
      await pronto();
      // A última entrada é a etiqueta do bundle (1,7 s + 0,7 s depois de "pronto")
      await esperar(2600);
      const blocos = $$('.hero .tarja, .hero .titulo__linha, .hero__sub, .hero__acoes, .hero__prova');
      const apagados = blocos.filter((el) => opacidade(el) < 0.99).length;
      const linhas = $$('.titulo__linha').map((l) => Math.round(l.getBoundingClientRect().height / parseFloat(getComputedStyle(l).lineHeight)));
      const comum = `${blocos.length - apagados} de ${blocos.length} blocos do texto à vista; título em ${linhas.join(' + ')} linha(s)`;
      if (!exibido($('.bundle'))) {
        // Tela estreita: só o texto, com os botões de lado a lado
        const larguras = $$('.hero__acoes .btn').map((b) => Math.round(b.getBoundingClientRect().width));
        const coluna = Math.round($('.hero__acoes').getBoundingClientRect().width);
        const cheios = innerWidth > 520 || larguras.every((l) => Math.abs(l - coluna) <= 1);
        return r(!apagados && cheios, `${comum}; pilha de chapas fora (só no computador); botões com ${larguras.join(' e ')} px numa coluna de ${coluna} px`);
      }
      const partes = $$('.chapa > i');
      const partesApagadas = partes.filter((el) => opacidade(el) < 0.99).length;
      const chapas = $$('.chapa').length;
      const em3d = getComputedStyle($('.bundle__pilha')).transformStyle === 'preserve-3d';
      const etiqueta = opacidade($('.bundle__etiqueta'));
      const ok = !apagados && chapas === 7 && !partesApagadas && em3d && etiqueta >= 0.99 && linhas.every((l, i) => (i === 0 ? l <= 2 : l === 1)); // o primeiro trecho pode quebrar em duas linhas (texto de 15/12)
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

    // Rolando, o cabeçalho da Homio vira uma barra escura solta, que acaba em 84 px
    // (--cabecalho); o índice da página se prende 8 px abaixo dela
    async cabecalho() {
      await pronto();
      // Uma tela abaixo do alto: já sobre a Plataforma ou os Resultados, e o case ainda fora da tela
      await rolarAte(innerHeight);
      await esperar(900);
      const c = $('.cabecalho').getBoundingClientRect();
      const barra = $('.cabecalho').classList.contains('rolou') && Math.abs(c.bottom - alturaHeader()) <= 1;
      const i = $('.indice').getBoundingClientRect();
      const indice = Math.abs(i.top - alturaHeader() - 8) <= 1 && num($('.indice'), 'opacity') === 1;
      const botao = $('.topo');
      const lido = num(botao, '--lido');
      const anel = botao.classList.contains('mostrar') && lido > 0;
      const esperada = abaEsperada();
      const acesa = abaAcesa();
      const ok = barra && indice && anel && esperada === acesa;
      return r(ok, `cabeçalho solto, acabando em ${fmt(c.bottom, 1)} px (esperado ${alturaHeader()}): ${simNao(barra)}; índice a ${fmt(i.top, 1)} px do alto: ${simNao(indice)}; anel: ${fmt(lido * 100, 0)}% lido; aba acesa: ${acesa} (esperada ${esperada})`);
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

    // Organograma do case: os fios ligam o catálogo ao site e aos quatro recursos
    async organograma() {
      await pronto();
      await lerBloco($('.rota'));
      await lerBloco($('.solucoes'));
      await esperar(2200); // os fios se desenham depois das caixas
      const { arranjo, soltos, recursos } = fiosDoOrganograma();
      const fios = $$('.rota__liga').filter(exibido);
      const apagados = fios.filter((f) => opacidade(f) < 0.99 || /100%/.test(getComputedStyle(f).clipPath)).length;
      return r(recursos === 4 && !soltos.length && !apagados, `${recursos} recursos ${arranjo}; ${fios.length} fios à vista${apagados ? `, ${apagados} SEM SE DESENHAR` : ''}; ${soltos.length ? 'FIO SOLTO em ' + soltos.join(', ') : 'todos chegam na caixa certa'}`);
    },

    // Resultados: o carrossel das quinze ferramentas anda sozinho, em ciclo e sem cópias, na
    // velocidade combinada, e segue andando com o mouse em cima (scripts/sonda/vitrine.cjs
    // faz a conferência completa: arrastar, teclado, dedo e ciclo)
    async resultados() {
      await pronto();
      const janela = $('.fichas-janela');
      await lerBloco($('.vitrine'));
      await esperar(3500);
      const fichas = $$('.ficha');
      const borda = janela.getBoundingClientRect();
      const aVista = fichas.filter((f) => { const q = f.getBoundingClientRect(); return q.right > borda.left && q.left < borda.right; });
      const desenhadas = aVista.filter((f) => f.classList.contains('vista')).length;
      const andou = (ms) => new Promise((ok) => { const a = window.Homio.vitrine.x(); setTimeout(() => ok(window.Homio.vitrine.x() - a), ms); });
      const velocidade = (await andou(2000)) / 2;
      const esperada = window.Homio.vitrine.passo() / 11;
      janela.dispatchEvent(new PointerEvent('pointerenter', { pointerType: 'mouse' }));
      await esperar(800);
      const comMouse = Math.abs(await andou(800));
      janela.dispatchEvent(new PointerEvent('pointerleave', { pointerType: 'mouse' }));
      const cs = getComputedStyle($('.fichas'));
      const canto = parseFloat(cs.paddingLeft);
      const vao = parseFloat(cs.columnGap);
      const cabem = Math.floor((janela.clientWidth - 2 * canto + vao + 2) / (fichas[0].getBoundingClientRect().width + vao));
      const esperadas = innerWidth > 960 ? 3 : innerWidth > 520 ? 2 : 1;
      const ok = fichas.length === 15 && desenhadas === aVista.length && Math.abs(velocidade - esperada) / esperada < 0.15 && comMouse > esperada * 0.8 * 0.5 && cabem === esperadas;
      return r(ok, `${fichas.length} ferramentas, sem cópias; ${desenhadas} de ${aVista.length} desenhos à vista montados; anda a ${fmt(velocidade, 1)} px/s (esperado ${fmt(esperada, 1)}); com o mouse em cima, segue andando: ${fmt(comMouse, 1)} px em 0,8 s (uns ${fmt(esperada * 0.8, 1)} esperados); ${cabem} ficha(s) por tela nesta largura (esperado ${esperadas})`);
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
      const indice = $('.indice');
      const recolhido = !indicePreso() || (indice.classList.contains('recolhido') && css(indice, 'visibility') === 'hidden');
      const final = $('.agende__acao a');
      const sai = final.getAttribute('href') === 'https://www.homio.com.br/agendar-demo';
      const cartao = $('.agende__cartao');
      const cartaoAVista = cartao.classList.contains('visivel') && opacidade(cartao) >= 0.99;
      const voltar = $('.topo');
      const mostrado = voltar.classList.contains('mostrar');
      voltar.click();
      await esperar(2300);
      const voltou = scrollY < 2;
      const ok = internos.length === 4 && chegou && foco && recolhido && sai && cartaoAVista && mostrado && voltou;
      return r(ok, `${internos.length} botões levam ao cartão (esperado 4, dois deles no cabeçalho); o do topo rolou até ${chegada} de ${Math.round(destino)} px, com o foco na seção: ${simNao(foco)}, o cartão à vista: ${simNao(cartaoAVista)} e o índice recolhido: ${simNao(recolhido)}; o do cartão sai para ${final.getAttribute('href')}; o botão do canto voltou ao topo: ${simNao(mostrado && voltou)}`);
    },

    // O índice da página: claro sobre as seções claras, escuro sobre o case e recolhido na
    // agenda. Refaz a regra do interface/cena.js em cada parada e compara com as classes
    // dele e com a cor da letra.
    async zonas() {
      await pronto();
      const indice = $('.indice');
      if (!indicePreso()) return r(true, 'nesta tela o índice não acompanha a leitura: não se aplica');
      const meio = alturaHeader() + 8 + indice.offsetHeight / 2;
      const paradas = [];
      for (const id of SECOES) {
        const y = topo(document.getElementById(id));
        paradas.push([`chegando em ${id}`, y - meio - 40], [`dentro de ${id}`, y + 120]);
      }
      const rever = [];
      let escuros = 0;
      let recolhidos = 0;
      for (const [nome, y] of paradas) {
        await rolarAte(y, 6, 25);
        await esperar(850); // a troca de cor leva 0,45 s
        const c = indice.getBoundingClientRect();
        const linha = c.top + c.height / 2;
        const cena = $$('main .cena-escura').filter((el) => el !== indice)
          .some((el) => { const q = el.getBoundingClientRect(); return q.top < linha - 1 && q.bottom > linha + 1; });
        const naAgenda = $('.agende').getBoundingClientRect().top < alturaHeader() + indice.offsetHeight;
        const escuro = indice.classList.contains('cena-escura');
        const recolhido = indice.classList.contains('recolhido');
        const sumiu = css(indice, 'visibility') === 'hidden';
        const letra = css($('.indice__nome'), 'color');
        if (escuro) escuros++;
        if (recolhido) recolhidos++;
        const certo = escuro === cena && recolhido === naAgenda && sumiu === naAgenda && (naAgenda || clara(letra) === cena);
        if (!certo) rever.push(`${nome} (rolagem ${Math.round(scrollY)}): ${escuro ? 'escuro' : 'claro'}${recolhido ? ', recolhido' : ''}, esperado ${cena ? 'escuro' : 'claro'}${naAgenda ? ', recolhido' : ''}; letra ${letra}`);
      }
      return r(!rever.length && escuros >= 1 && recolhidos >= 1, `${paradas.length} paradas, da virada do topo à agenda: índice escuro em ${escuros}, recolhido em ${recolhidos}, claro nas outras` +
        (rever.length ? '; REVER: ' + rever.join(' | ') : ''));
    },

    async abas() {
      await pronto();
      if (!indicePreso()) return r(true, 'nesta tela o índice não acompanha a leitura: ver o item do celular');
      const nav = $('.nav');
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
      // Colunas de uma grade: 1 quando o elemento é bloco (modelo 1 das dúvidas); senão, as faixas de
      // nível de cima (minmax(0px, 380px) conta uma, e não duas)
      const colunas = (s) => {
        const cs = getComputedStyle($(s));
        if (cs.display !== 'grid') return 1;
        return cs.gridTemplateColumns.match(/minmax\([^)]*\)|\S+/g).length;
      };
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
        duvidasCentro: $('.duvidas').classList.contains('duvidas--centro'),
        pilha: getComputedStyle($('.bundle')).display !== 'none',
        indice: indicePreso(),
        organograma: fiosDoOrganograma().soltos.length ? 'FIO SOLTO' : fiosDoOrganograma().arranjo,
      };
    },

    // No celular, o menu é o da Homio (um painel de tela cheia), e o índice fica na virada
    // do topo para a Plataforma, sem acompanhar a leitura
    async menuCelular() {
      await pronto();
      const botao = $('.cabecalho__abrir');
      const painel = $('.gaveta');
      if (css(botao, 'display') === 'none') return r(false, 'o botão do menu não apareceu');
      await rolarAte(600);
      botao.click();
      await esperar(700);
      const c = painel.getBoundingClientRect();
      const abriu = !painel.hidden && botao.getAttribute('aria-expanded') === 'true' && $('main').inert;
      const inteiro = Math.abs(c.top) < 1 && Math.abs(c.left) < 1 && Math.abs(c.width - innerWidth) < 1 && Math.abs(c.height - innerHeight) < 1;
      const foco = document.activeElement === $('.gaveta__fechar');
      $('.gaveta__agendar').click();
      await esperar(500);
      const fechouNoLink = painel.hidden && !$('main').inert;
      await esperar(1900);
      const chegou = (id) => Math.abs(scrollY - Math.min(topo(document.getElementById(id)) - alturaHeader(), maxRolagem())) < 3;
      const rolou = chegou('agendar');
      botao.click();
      await esperar(600);
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      await esperar(600);
      const fechouNoEsc = painel.hidden && document.activeElement === botao;
      // As abas do índice, na virada do topo
      await rolarAte(topo($('#plataforma')) - innerHeight / 2);
      $('.nav a[href="#case"]').click();
      await esperar(2300);
      const aba = chegou('case');
      const ok = abriu && inteiro && foco && fechouNoLink && rolou && fechouNoEsc && aba && !indicePreso();
      return r(ok, `o painel abriu: ${simNao(abriu)}, na tela inteira: ${simNao(inteiro)}, com o foco no X: ${simNao(foco)}; "Agendar demonstração" o fechou: ${simNao(fechouNoLink)} e rolou até o cartão: ${simNao(rolou)}; Esc fechou e devolveu o foco: ${simNao(fechouNoEsc)}; a aba "Case" do índice levou à seção: ${simNao(aba)}`);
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
      $('.nav a[href="#duvidas"]').click();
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
      return r(c.ok && letra, `${c.detalhe}; Montserrat: ${letra ? 'carregada' : 'NÃO carregou'}`);
    },
  };
})();

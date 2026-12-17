// Homio Stones — roteiro de conferência (scripts/conferir/conferir.ps1)
//
// Injetado em cada página antes de qualquer script dela. Guarda os erros de
// JavaScript desde o começo e expõe window.__conferir: cada função é um item
// do roteiro do ENTREGA.md (seção 5), roda em tempo real e devolve
// { ok, detalhe }, com o que mediu. O conferir.ps1 chama uma por uma e faz o
// que só o navegador de fora consegue: recarregar, mudar o tamanho da janela,
// ligar "reduzir movimento", abrir outra aba.
//
// É o roteiro da landing de 17/12/2026 (topo, plataforma com o catálogo único,
// diferenciais, depoimento, fecho, resultados, dúvidas e agendar), com a prévia do
// cabeçalho da Homio, que é o único menu. A ordem das chamadas importa: o "+40" só
// conta uma vez por carga, então "diferenciais" roda antes de quem rola a página
// inteira ("menuSo", "rolagem", "agendar").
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
  const SECOES = ['plataforma', 'diferenciais', 'depoimento', 'estrutura', 'resultados', 'duvidas', 'agendar'];
  const NUMERO = '+40'; // o único número que conta, nos Diferenciais
  // A fala do Eduardo, parceiro da Homio, como ela chegou (17/12/2026). Na página ela tem que
  // sair igual: só o destaque é nosso
  const FALA = 'O que eu mais vejo no mercado hoje é gente sofrendo com falta de organização e de processo padronizado. Sem monitoramento do que acontece na operação, a venda simplesmente não escala. E o cenário fica ainda mais crítico quando você vê profissional caro da equipe preso em serviço repetitivo, que deveria estar rodando no automático ou em outro nível.';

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
  const maxRolagem = () => document.documentElement.scrollHeight - innerHeight;
  const linhaDosOlhos = () => alturaHeader() + (innerHeight - alturaHeader()) * 0.3;
  const exibido = (el) => !!el && getComputedStyle(el).display !== 'none' && el.getClientRects().length > 0;
  const comMouse = () => matchMedia('(hover: hover) and (pointer: fine)').matches;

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

  // O que está preso no alto da tela, por cima da leitura, além do cabeçalho da Homio.
  // O brilho do fundo também é preso, mas fica atrás de tudo e não recebe o mouse
  const presosNoAlto = () => $$('body *').filter((el) => {
    if (el.closest('.cabecalho, .gaveta, .fundo-brilho, .cabecalho__pular')) return false;
    const c = getComputedStyle(el);
    if (c.position !== 'fixed' && c.position !== 'sticky') return false;
    const q = el.getBoundingClientRect();
    return q.width && q.height && c.visibility !== 'hidden' && opacidade(el) > 0 && q.top < alturaHeader() + 120 && q.bottom > 0;
  }).map((el) => el.className || el.tagName.toLowerCase());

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
      const barraSolta = $('.cabecalho').classList.contains('rolou'); // no alto, ele é só uma faixa transparente
      const ok = /\bjs\b/.test(classes) && /\bpronto\b/.test(classes) && scrollY === 0 && !erros.length && !barraSolta;
      return r(ok, `classes "${classes}"; rolagem ${scrollY}; cabeçalho no alto: ${barraSolta ? 'JÁ VIROU BARRA' : 'transparente'}; erros: ${erros.length}${erros.length ? ' (' + erros[0] + ')' : ''}`);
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
    // (--cabecalho), e o botão de voltar ao topo aparece com o anel de leitura
    async cabecalho() {
      await pronto();
      // Uma tela abaixo do alto: já sobre a Plataforma, e os Diferenciais ainda fora da tela
      await rolarAte(innerHeight);
      await esperar(900);
      const c = $('.cabecalho').getBoundingClientRect();
      const barra = $('.cabecalho').classList.contains('rolou') && Math.abs(c.bottom - alturaHeader()) <= 1;
      const botao = $('.topo');
      const lido = num(botao, '--lido');
      const anel = botao.classList.contains('mostrar') && lido > 0;
      return r(barra && anel, `cabeçalho solto, acabando em ${fmt(c.bottom, 1)} px (esperado ${alturaHeader()}): ${simNao(barra)}; anel: ${fmt(lido * 100, 0)}% lido`);
    },

    // Catálogo único, na primeira das quatro frentes da Plataforma: os depósitos, a janela do
    // catálogo e o site, com os fios encostando nas caixas, desenhados e andando. O desenho é
    // pequeno de propósito (pedido de 17/12/2026): não pode crescer além do das outras frentes
    async catalogoUnico() {
      await pronto();
      const frentes = $$('.frentes > .frente');
      const frente = frentes[0];
      const naPrimeira = !!frente.querySelector('.unico') && frentes.length === 4;
      const frase = frente.querySelector('.frente__texto').textContent.includes('todos os estoques da sua empresa em um catálogo único');
      await lerBloco(frente);
      await esperar(2400); // os fios se desenham depois das caixas
      const nomes = [...frente.querySelectorAll('.unico__origens span, .arte__titulo, .unico__site')].map((n) => n.textContent).join(', ');
      const nomesOk = nomes === 'Depósito 1, Depósito 2, Catálogo único, Site da empresa';
      const perto = (a, b) => Math.abs(a - b) <= 2;
      const meio = (q) => q.left + q.width / 2;
      const [origens, janela, site] = ['.unico__origens', '.arte--catalogo', '.unico__site'].map((s) => frente.querySelector(s).getBoundingClientRect());
      const fios = [...frente.querySelectorAll('.pontilhado')];
      const [cima, baixo] = fios.map((f) => f.getBoundingClientRect());
      const encostam = fios.length === 2 && perto(cima.top, origens.bottom) && perto(cima.bottom, janela.top) && perto(baixo.top, janela.bottom) && perto(baixo.bottom, site.top)
        && perto(meio(cima), meio(janela)) && perto(meio(baixo), meio(site));
      const desenhados = fios.every((f) => opacidade(f) >= 0.99 && !/100%/.test(getComputedStyle(f).clipPath));
      const andam = fios.every((f) => f.querySelector('path').getAnimations().some((a) => a.playState === 'running'));
      const altura = Math.round(frente.querySelector('.unico').offsetHeight);
      const ok = naPrimeira && frase && nomesOk && encostam && desenhados && andam && altura <= 460;
      return r(ok, `na primeira das quatro frentes: ${simNao(naPrimeira)}; a frase do catálogo único: ${simNao(frase)}; ${nomes}; os fios encostam nas caixas: ${simNao(encostam)}, desenhados: ${simNao(desenhados)}, andando: ${simNao(andam)}; desenho com ${altura} px de altura (no máximo 460)`);
    },

    // Diferenciais: o "+40" conta do zero quando o cartão dele aparece, e não antes; e os oito
    // cartões entram, com os degraus e a etiqueta de preço no lugar
    async diferenciais() {
      await pronto();
      const numero = $('[data-contar]');
      const cartao = numero.closest('[data-revelar]');
      // Salto direto para logo acima do cartão: nada no caminho aparece antes da hora
      scrollTo(0, Math.max(0, topo(cartao) - innerHeight - 60));
      await esperar(400);
      const cedo = !!numero.dataset.contado;
      let menor = Infinity;
      let medindo = true;
      (async () => {
        while (medindo) {
          const contando = numero.querySelector('span[aria-hidden]');
          if (contando) menor = Math.min(menor, parseInt(contando.textContent.replace(/\D/g, ''), 10));
          await quadro();
        }
      })();
      await rolarAte(topo(cartao) - innerHeight * 0.4);
      await esperar(3200);
      medindo = false;
      const texto = numero.textContent.trim();
      const contou = !cedo && menor < 8 && texto === NUMERO && numero.dataset.contado === '1' && !numero.querySelector('span');
      await lerBloco($('#diferenciais'));
      await esperar(2200);
      const cartoes = $$('.dif');
      const acesos = cartoes.filter((c) => c.classList.contains('visivel') && opacidade(c) >= 0.99).length;
      const pecas = [...$$('.degraus .laje'), $('.preco b')];
      const montadas = pecas.filter((p) => ['none', '1'].includes(getComputedStyle(p).scale)).length;
      const ok = contou && cartoes.length === 8 && acesos === 8 && montadas === pecas.length;
      return r(ok, `${cedo ? 'o número JÁ TINHA CONTADO antes de aparecer; ' : ''}contou a partir de ${menor === Infinity ? '(não contou)' : menor} e parou em ${texto} (esperado ${NUMERO}); ${acesos} de ${cartoes.length} cartões à vista; ${montadas} de ${pecas.length} peças dos desenhos no lugar`);
    },

    // O problema e a solução: a fala sai palavra por palavra, com as três dores em destaque, e
    // cada dor tem uma resposta, com o visto escrito. Lado a lado, os dois rótulos ficam na
    // mesma linha; numa coluna, a solução vem embaixo do problema
    async depoimento() {
      await pronto();
      await lerBloco($('#depoimento'));
      await esperar(1800);
      const fala = $('.depoimento__fala').textContent.replace(/\s+/g, ' ').trim();
      const igual = fala === FALA;
      const dores = $$('.depoimento__fala strong').length;
      const respostas = $$('.respostas__lista li');
      const prontas = respostas.filter((li) => li.classList.contains('visivel') && opacidade(li) >= 0.99 && Math.abs(num(li.querySelector('.marca path'), 'stroke-dashoffset')) < 0.5).length;
      const [problema, solucao] = $$('#depoimento .tarja');
      const rotulos = problema.textContent === 'O problema' && solucao.textContent === 'A solução';
      const [p, s] = [problema, solucao].map((el) => el.getBoundingClientRect());
      const doLado = innerWidth > 860;
      const lugar = doLado ? Math.abs(p.top - s.top) <= 1 && s.left > p.right : s.top > $('.depoimento').getBoundingClientRect().bottom;
      const ok = igual && dores === 3 && respostas.length === 3 && prontas === 3 && rotulos && lugar;
      return r(ok, `a fala sai palavra por palavra: ${simNao(igual)}${igual ? '' : ` ("${fala.slice(0, 80)}...")`}; ${dores} dores em destaque e ${prontas} de ${respostas.length} respostas à vista; "O problema" e "A solução" ${doLado ? 'lado a lado, na mesma linha' : 'um embaixo do outro'}: ${simNao(rotulos && lugar)}`);
    },

    // Resultados: o carrossel das quinze ferramentas anda sozinho, em ciclo e sem cópias, na
    // velocidade combinada; para com o mouse em cima e volta a andar quando ele sai; a seta passa
    // uma ficha, alinhada com a página (scripts/sonda/vitrine.cjs faz a conferência completa:
    // arrastar, teclado, dedo e ciclo)
    async resultados() {
      await pronto();
      const janela = $('.fichas-janela');
      const vitrine = $('.vitrine');
      await lerBloco(vitrine);
      await esperar(3500);
      const fichas = $$('.ficha');
      const borda = janela.getBoundingClientRect();
      const aVista = fichas.filter((f) => { const q = f.getBoundingClientRect(); return q.right > borda.left && q.left < borda.right; });
      const desenhadas = aVista.filter((f) => f.classList.contains('vista')).length;
      const andou = (ms) => new Promise((ok) => { const a = window.Homio.vitrine.x(); setTimeout(() => ok(window.Homio.vitrine.x() - a), ms); });
      const velocidade = (await andou(2000)) / 2;
      const esperada = window.Homio.vitrine.passo() / 11;
      const mouse = (tipo) => vitrine.dispatchEvent(new PointerEvent(tipo, { pointerType: 'mouse' }));
      mouse('pointerenter');
      await esperar(1300);
      const comMouse = Math.abs(await andou(800));
      mouse('pointerleave');
      await esperar(2600);
      const depois = await andou(1000);
      // A seta: até a ficha seguinte, e para ali, alinhada
      const setas = $$('.seta').filter(exibido);
      const alvo = setas.length === 2 && Math.min(...setas.map((s) => s.getBoundingClientRect().width)) >= 44;
      const passo = window.Homio.vitrine.passo();
      const de = window.Homio.vitrine.x();
      $('[data-passar="1"]').click();
      await esperar(1700);
      const ate = window.Homio.vitrine.x();
      const passou = (ate - de + window.Homio.vitrine.jogo()) % window.Homio.vitrine.jogo();
      const torta = Math.abs(ate / passo - Math.round(ate / passo)) * passo;
      const setaOk = alvo && passou > 0 && passou < passo + 2 && torta < 1.5;
      const cs = getComputedStyle($('.fichas'));
      const canto = parseFloat(cs.paddingLeft);
      const vao = parseFloat(cs.columnGap);
      const cabem = Math.floor((janela.clientWidth - 2 * canto + vao + 2) / (fichas[0].getBoundingClientRect().width + vao));
      const esperadas = innerWidth > 960 ? 3 : innerWidth > 520 ? 2 : 1;
      const ok = fichas.length === 15 && desenhadas === aVista.length && Math.abs(velocidade - esperada) / esperada < 0.15 && comMouse < 1 && depois > esperada * 0.6 && setaOk && cabem === esperadas;
      return r(ok, `${fichas.length} ferramentas, sem cópias; ${desenhadas} de ${aVista.length} desenhos à vista montados; anda a ${fmt(velocidade, 1)} px/s (esperado ${fmt(esperada, 1)}); com o mouse em cima, parou: ${simNao(comMouse < 1)} (${fmt(comMouse, 1)} px em 0,8 s); quando ele saiu, voltou a andar: ${simNao(depois > esperada * 0.6)}; a seta levou à ficha seguinte, alinhada: ${simNao(setaOk)}; ${cabem} ficha(s) por tela nesta largura (esperado ${esperadas})`);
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
      const final = $('.agende__acao a');
      const sai = final.getAttribute('href') === 'https://www.homio.com.br/agendar-demo';
      const cartao = $('.agende__cartao');
      const cartaoAVista = cartao.classList.contains('visivel') && opacidade(cartao) >= 0.99;
      const voltar = $('.topo');
      const mostrado = voltar.classList.contains('mostrar');
      voltar.click();
      await esperar(2300);
      const voltou = scrollY < 2;
      const ok = internos.length === 3 && chegou && foco && sai && cartaoAVista && mostrado && voltou;
      return r(ok, `${internos.length} botões levam ao cartão (esperado 3, dois deles no cabeçalho); o do topo rolou até ${chegada} de ${Math.round(destino)} px, com o foco na seção: ${simNao(foco)} e o cartão à vista: ${simNao(cartaoAVista)}; o do cartão sai para ${final.getAttribute('href')}; o botão do canto voltou ao topo: ${simNao(mostrado && voltou)}`);
    },

    // O botão "Ver resultados" rola até a seção com a curva da página, e mexer na roda no
    // meio do caminho devolve o controle
    async rolagem() {
      await pronto();
      const botao = $('.hero__acoes a[href="#resultados"]');
      const alvo = document.getElementById('resultados');
      await rolarAte(0, 1);
      await esperar(500);
      botao.click();
      let pelomeio = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 1900) {
        if (scrollY > 40 && scrollY < topo(alvo) - alturaHeader() - 40) pelomeio++;
        await quadro();
      }
      const destino = Math.min(topo(alvo) - alturaHeader(), maxRolagem());
      const chegada = Math.round(scrollY);
      const chegou = Math.abs(scrollY - destino) < 3;
      const foco = document.activeElement === alvo;
      // Interromper: volta ao começo e mexe na roda no meio do caminho
      await rolarAte(0, 1);
      await esperar(300);
      botao.click();
      await esperar(350);
      dispatchEvent(new WheelEvent('wheel', { deltaY: 40 }));
      const y1 = scrollY;
      await esperar(400);
      const parou = y1 > 0 && y1 < destino && Math.abs(scrollY - y1) < 2 && !window.Homio.estado.rolagemAutomatica;
      return r(chegou && foco && pelomeio > 10 && parou, `"Ver resultados": chegou em ${chegada} de ${Math.round(destino)} px, em ${pelomeio} quadros; foco na seção: ${simNao(foco)}; a roda no meio do caminho (${Math.round(y1)} px) parou a rolagem: ${simNao(parou)}`);
    },

    // Só o menu original da Homio (pedido de 17/12/2026): da virada do topo à agenda, nada
    // mais fica preso no alto da tela, e não sobra outra barra de navegação na página. No
    // caminho, confere também a ordem das seções
    async menuSo() {
      await pronto();
      const presos = new Set();
      for (const id of SECOES) {
        const y = topo(document.getElementById(id));
        for (const parada of [y - alturaHeader() - 60, y + 200]) {
          await rolarAte(parada, 6, 25);
          await esperar(300);
          presosNoAlto().forEach((p) => presos.add(p));
        }
      }
      // As barras de navegação da página são as do cabeçalho da Homio: a do computador e a do celular
      const outras = $$('nav').filter((n) => !n.closest('.cabecalho, .gaveta')).length;
      const ordem = $$('main > section').map((s) => s.id).join(', ');
      const naOrdem = ordem === ['topo', ...SECOES].join(', ');
      return r(!presos.size && !outras && naOrdem, `${SECOES.length * 2} paradas: ${presos.size ? 'PRESO NO ALTO: ' + [...presos].join(', ') : 'no alto da tela, só o cabeçalho da Homio'}; outras barras de navegação na página: ${outras}; seções na ordem combinada: ${naOrdem ? 'sim' : 'NÃO (' + ordem + ')'}`);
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
        ouvimos: colunas('.ouvimos__lados'), // o problema e a solução, lado a lado ou não
      };
    },

    // No celular, o menu é o da Homio: um painel de tela cheia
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
      const rolou = Math.abs(scrollY - Math.min(topo($('#agendar')) - alturaHeader(), maxRolagem())) < 3;
      botao.click();
      await esperar(600);
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      await esperar(600);
      const fechouNoEsc = painel.hidden && document.activeElement === botao;
      const ok = abriu && inteiro && foco && fechouNoLink && rolou && fechouNoEsc;
      return r(ok, `o painel abriu: ${simNao(abriu)}, na tela inteira: ${simNao(inteiro)}, com o foco no X: ${simNao(foco)}; "Agendar demonstração" o fechou: ${simNao(fechouNoLink)} e rolou até o cartão: ${simNao(rolou)}; Esc fechou e devolveu o foco: ${simNao(fechouNoEsc)}`);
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
      const fios = $$('.agende__passos li').filter((el) => escala(el, '::before') < 0.99).length;
      // O mouse não inclina a pilha
      mouseNoTopo(0.9, 0.2);
      await esperar(500);
      const pilha = inclinacao();
      // O botão leva direto, sem rolagem animada
      const alvo = document.getElementById('resultados');
      $('.hero__acoes a[href="#resultados"]').click();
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
      const ok = escondidos === 0 && doTopo === 0 && numeros === NUMERO && fios === 0 && !pilha.x && direto && logo === depois && logo > 40;
      return r(ok, `elementos esperando para aparecer: ${escondidos}; partes do topo apagadas: ${doTopo}; número já no valor final: ${numeros}; fios por desenhar: ${fios}; a pilha ${pilha.x ? 'INCLINOU com o mouse' : 'não inclina com o mouse'}; "Ver resultados" levou direto à seção: ${simNao(direto)}; a dúvida abriu de uma vez: ${simNao(logo === depois && logo > 40)} (${logo} px)`);
    },

    async arquivo() {
      const c = await this.carregou();
      await document.fonts.ready;
      const letra = document.fonts.check('800 1em Montserrat');
      return r(c.ok && letra, `${c.detalhe}; Montserrat: ${letra ? 'carregada' : 'NÃO carregou'}`);
    },
  };
})();

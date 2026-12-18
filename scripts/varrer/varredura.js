// Homio Stones — varredura de defeitos (scripts/varrer/varrer.ps1)
//
// Injetado em cada página antes de qualquer script dela. Guarda os erros de
// JavaScript e os arquivos que não carregaram, e expõe window.__varrer():
// rola a página inteira como uma pessoa, espera tudo aparecer e devolve a
// lista do que achou estranho, cada item com { tipo, onde, detalhe }.
//
// O que procura:
//   erro        erro de JavaScript ou arquivo que não carregou
//   transbordo  a página rola para o lado, ou algo passa da borda da janela
//   cortado     texto maior que a própria caixa (enfeite que passa por dentro e
//               sai pela borda, como o brilho de um botão, não conta)
//   escondido   elemento com data-revelar que não apareceu depois da rolagem
//   contraste   texto com pouco contraste (WCAG AA: 4,5, ou 3 para texto grande).
//               Lê degradê (de fundo e de texto pintado) pela cor mais
//               desfavorável dele, e o que está atrás de uma barra presa
//   toque       no celular, link ou botão menor que 40 px
//   foco        link ou botão sem marca visível ao receber o foco do teclado
//   estrutura   id repetido, link para #seção que não existe, imagem sem alt
//               ou quebrada, título fora de ordem
//
// A prévia do cabeçalho da Homio (cabecalho-homio/) fica fora do contraste e do
// toque: as cores e as medidas são as do site de verdade, e não se mexe nelas aqui.
(() => {
  'use strict';

  const erros = [];
  addEventListener('error', (e) => {
    const alvo = e.target;
    if (alvo && alvo !== window && (alvo.src || alvo.href)) erros.push('não carregou: ' + (alvo.src || alvo.href));
    else erros.push(String(e.message || e));
  }, true);
  addEventListener('unhandledrejection', (e) => erros.push('promessa: ' + String(e.reason)));
  const erroOriginal = console.error;
  console.error = function (...a) {
    erros.push(a.map(String).join(' '));
    return erroOriginal.apply(this, a);
  };

  const esperar = (ms) => new Promise((ok) => setTimeout(ok, ms));
  const $$ = (s, raiz = document) => [...raiz.querySelectorAll(s)];
  const PREVIA = '.cabecalho, .gaveta, .cabecalho__pular';

  // Nome curto para achar o elemento no HTML
  function nome(el) {
    let n = el.tagName.toLowerCase();
    if (el.id) n += '#' + el.id;
    else if (typeof el.className === 'string' && el.className.trim()) n += '.' + el.className.trim().split(/\s+/).join('.');
    const texto = (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 28);
    return texto ? `${n} "${texto}"` : n;
  }

  const visivel = (el) => {
    const e = getComputedStyle(el);
    if (e.visibility === 'hidden' || e.display === 'none' || parseFloat(e.opacity) === 0) return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };

  /* ── Cores ── */

  // "rgb(1, 2, 3)", "rgba(1, 2, 3, 0.5)" ou "color(srgb 0.1 0.2 0.3 / 0.5)" → [r, g, b, a]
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
    const [r, g, b] = c.slice(0, 3).map((v) => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const contraste = (a, b) => {
    const [l1, l2] = [luminancia(a), luminancia(b)].sort((x, y) => y - x);
    return (l1 + 0.05) / (l2 + 0.05);
  };

  // As cores de um degradê, tiradas do valor calculado de background-image
  // ("linear-gradient(100deg, rgb(84, 23, 178) 10%, rgb(20, 86, 201))")
  function coresDoDegrade(imagem) {
    if (!/gradient\(/.test(imagem || '')) return [];
    return (imagem.match(/rgba?\([^)]*\)|color\(srgb[^)]*\)/g) || []).map(cor);
  }

  // As camadas de um fundo, na ordem do CSS: a primeira é a de cima. Separa nas
  // vírgulas de fora dos parênteses ("linear-gradient(...), linear-gradient(...)")
  function camadasDe(valor) {
    const camadas = [];
    const s = valor || '';
    let dentro = 0;
    let inicio = 0;
    for (let i = 0; i < s.length; i++) {
      if (s[i] === '(') dentro++;
      else if (s[i] === ')') dentro--;
      else if (s[i] === ',' && dentro === 0) { camadas.push(s.slice(inicio, i).trim()); inicio = i + 1; }
    }
    camadas.push(s.slice(inicio).trim());
    return camadas;
  }

  // Texto pintado com degradê: a letra é transparente e o fundo, recortado na forma dela
  const pintado = (estilo) => estilo.webkitTextFillColor === 'rgba(0, 0, 0, 0)' &&
    (estilo.webkitBackgroundClip === 'text' || estilo.backgroundClip === 'text');

  // Preso à janela (o cabeçalho, o botão de voltar ao topo): o fundo é o que
  // estiver passando por baixo, e não o que os pais pintam
  function presoEm(el) {
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
      const p = getComputedStyle(n).position;
      if (p === 'fixed' || p === 'sticky') return n;
    }
    return null;
  }

  // Quem pinta atrás do elemento, de baixo para cima. No fluxo comum, os pais.
  // Dentro de um bloco preso que está na tela, o que o navegador diz haver
  // atrás do meio dele (com os pais de dentro do bloco por cima).
  function quemPintaAtras(el, desde) {
    const pais = [];
    for (let n = desde; n && n.nodeType === 1; n = n.parentElement) pais.push(n);
    const preso = presoEm(el);
    if (!preso) return pais.reverse();
    const r = el.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) return pais.reverse();
    const atras = document.elementsFromPoint(x, y).filter((n) => !preso.contains(n));
    const deDentro = pais.filter((n) => preso.contains(n)).reverse();
    // O bloco preso, o véu dele e só então os pais de dentro
    return atras.reverse().concat(deDentro.slice(0, 1), veusDe(preso), deDentro.slice(1));
  }

  // O véu do próprio bloco preso, se ele tiver um: clareia (ou escurece) o que passa
  // por baixo com um ::before e um ::after. Entra por cima do que está atrás,
  // com a cor mais cheia dele e a opacidade do momento. O embaçado mistura as
  // cores vizinhas e não dá para calcular: perto do limite, vale olhar a foto.
  function veusDe(preso) {
    const veus = [];
    for (const pseudo of ['::before', '::after']) {
      const e = getComputedStyle(preso, pseudo);
      const opacidade = parseFloat(e.opacity);
      if (e.content === 'none' || e.display === 'none' || !(opacidade > 0.01)) continue;
      const cores = [cor(e.backgroundColor), ...coresDoDegrade(e.backgroundImage)].filter((c) => c[3] > 0);
      if (!cores.length) continue;
      const cheia = cores.reduce((a, b) => (b[3] > a[3] ? b : a));
      veus.push([cheia[0], cheia[1], cheia[2], cheia[3] * opacidade]);
    }
    return veus;
  }

  // Os fundos possíveis atrás do elemento: as cores chapadas uma sobre a outra,
  // em cima do fundo da página. Onde há degradê, cada cor dele vira um fundo
  // possível (a conta do contraste fica com o pior). As camadas de um mesmo fundo
  // pintam uma sobre a outra, a de baixo primeiro: uma camada chapada do tamanho
  // do fundo cobre as de baixo (o branco de uma ficha de Resultados cobre o
  // degradê da linha em volta dela); uma camada menor que o fundo pode estar ou
  // não atrás do texto, e as duas contas valem. Imagens e o que é pintado
  // por ::before e ::after não entram, fora o véu do bloco preso (aproximação).
  // desde: de onde começa a pilha (o pai, quando o fundo do próprio elemento é a tinta do texto)
  function fundosDe(el, desde) {
    let base = cor(getComputedStyle(document.body).backgroundColor);
    if (base[3] === 0) base = [255, 255, 255, 1];
    let fundos = [base];
    for (const n of quemPintaAtras(el, desde)) {
      // Um véu (cor já pronta) entra direto por cima
      if (Array.isArray(n)) { fundos = fundos.map((f) => sobre(n, f)); continue; }
      const e = getComputedStyle(n);
      // Fundo recortado na forma da letra (texto em degradê) pinta a letra, não o que está atrás dos filhos
      if (e.webkitBackgroundClip === 'text' || e.backgroundClip === 'text') continue;
      const c = cor(e.backgroundColor);
      if (c[3] > 0) fundos = fundos.map((f) => sobre(c, f));
      const camadas = camadasDe(e.backgroundImage);
      const tamanhos = camadasDe(e.backgroundSize);
      for (let i = camadas.length - 1; i >= 0; i--) {
        const degrade = coresDoDegrade(camadas[i]);
        if (!degrade.length) continue;
        const inteira = /^(auto( auto)?|cover|100%( 100%| auto)?)$/.test(tamanhos[i % tamanhos.length]);
        const pintados = fundos.flatMap((f) => degrade.map((d) => sobre(d, f)));
        const vistos = new Set();
        fundos = (inteira ? pintados : fundos.concat(pintados))
          .filter((f) => { const chave = f.map(Math.round).join(); return !vistos.has(chave) && vistos.add(chave); })
          .slice(0, 64);
      }
    }
    return fundos;
  }

  /* ── A varredura ── */

  async function pronto() {
    const t0 = performance.now();
    while (!(window.homioPronto && document.documentElement.classList.contains('pronto')) && performance.now() - t0 < 8000) {
      await esperar(50);
    }
    await esperar(1500);
  }

  // Desce a página aos poucos, para tudo que aparece ao entrar na tela aparecer
  async function rolarTudo() {
    const passo = Math.round(innerHeight * 0.45);
    for (let y = 0; y < document.documentElement.scrollHeight - innerHeight + passo; y += passo) {
      scrollTo(0, y);
      await esperar(110);
    }
    await esperar(2200);
  }

  // Foco do teclado: o varrer.ps1 aperta Tab de verdade (só assim o navegador
  // mostra a marca de foco) e pergunta aqui, a cada vez, onde o foco parou e se
  // dá para ver. A marca pode estar no elemento, num filho ou num ::after.
  window.__varrerFoco = function varrerFoco() {
    const el = document.activeElement;
    if (!el || el === document.body || el === document.documentElement) return { nome: null };
    const temMarca = (e, pseudo) => {
      const s = getComputedStyle(e, pseudo);
      return (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) || /inset|\dpx/.test(s.boxShadow === 'none' ? '' : s.boxShadow);
    };
    const marcado = temMarca(el) || temMarca(el, '::after') || temMarca(el, '::before') ||
      $$('*', el).some((f) => temMarca(f));
    const r = el.getBoundingClientRect();
    const naTela = r.bottom > 0 && r.top < innerHeight && r.width > 0;
    return { nome: nome(el), marcado, naTela };
  };

  window.__varrer = async function varrer(celular) {
    const achados = [];
    const achar = (tipo, onde, detalhe) => achados.push({ tipo, onde, detalhe });
    const largura = document.documentElement.clientWidth;

    await pronto();
    await rolarTudo();

    erros.forEach((e) => achar('erro', 'console', e));

    // Transbordo para o lado
    if (document.documentElement.scrollWidth > largura + 1) {
      achar('transbordo', 'página', `rola ${document.documentElement.scrollWidth - largura} px para o lado`);
    }
    for (const el of $$('main *, .topo, .cabecalho *')) {
      if (!visivel(el) || el.closest('svg')) continue;
      const r = el.getBoundingClientRect();
      if (r.right > largura + 1 || r.left < -1) {
        // Dentro de um pai que corta o que sobra (overflow), não aparece
        let cortado = false;
        for (let n = el.parentElement; n && n !== document.body; n = n.parentElement) {
          if (getComputedStyle(n).overflowX !== 'visible') { cortado = true; break; }
        }
        if (!cortado) achar('transbordo', nome(el), `de ${Math.round(r.left)} a ${Math.round(r.right)} px numa janela de ${largura} px`);
      }
    }

    // Texto maior que a caixa
    for (const el of $$('h1, h2, h3, p, a, button, dt, dd, li, figcaption, .rotulo')) {
      if (!visivel(el) || el.classList.contains('visualmente-oculto') || el.closest('.visualmente-oculto')) continue;
      // Só quem segura texto direto: uma caixa com blocos dentro "transborda"
      // quando um deles está girado ou inclinado
      if (el.querySelector('div, p, h3, ul, ol')) continue;
      if (el.scrollWidth > el.clientWidth + 1 && el.clientWidth > 0 && getComputedStyle(el).display !== 'inline') {
        // Enfeite que atravessa a caixa por dentro e sai pela borda (o brilho do
        // botão roxo é um ::before que passa de um lado ao outro) também aumenta a
        // largura de rolagem enquanto passa, e não é texto: só conta se o que está
        // escrito na caixa (o texto e os filhos dela) sai mesmo para um dos lados
        const escrito = document.createRange();
        escrito.selectNodeContents(el);
        const c = escrito.getBoundingClientRect();
        const r = el.getBoundingClientRect();
        const s = getComputedStyle(el);
        const sai = c.width > 0 && (c.right > r.right - parseFloat(s.borderRightWidth) + 1 || c.left < r.left + parseFloat(s.borderLeftWidth) - 1);
        if (sai) achar('cortado', nome(el), `conteúdo de ${el.scrollWidth} px numa caixa de ${el.clientWidth} px`);
      }
    }

    // Ficou esperando para aparecer
    for (const el of $$('[data-revelar]')) {
      if (parseFloat(getComputedStyle(el).opacity) < 0.99) achar('escondido', nome(el), `opacidade ${getComputedStyle(el).opacity} depois de rolar a página inteira`);
    }

    // Contraste do texto
    const vistos = new Set();
    const andador = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let no = andador.nextNode(); no; no = andador.nextNode()) {
      const el = no.parentElement;
      if (!no.nodeValue.trim() || vistos.has(el) || !visivel(el)) continue;
      if (el.closest('script, style, .visualmente-oculto, [aria-hidden="true"]') || el.closest(PREVIA)) continue;
      vistos.add(el);
      const estilo = getComputedStyle(el);
      // Texto pintado com degradê (os números): as cores são as do degradê dele
      const comDegrade = pintado(estilo);
      const tintas = comDegrade ? coresDoDegrade(estilo.backgroundImage) : [cor(estilo.color)];
      if (!tintas.length) continue;
      // Apagando com a rolagem (o hero): não é o estado de leitura
      let apagado = false;
      for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
        if (parseFloat(getComputedStyle(n).opacity) < 0.99) { apagado = true; break; }
      }
      if (apagado) continue;
      // O pior caso entre as tintas do texto e os fundos possíveis atrás dele
      let taxa = Infinity;
      for (const fundo of fundosDe(el, comDegrade ? el.parentElement : el)) {
        for (const tinta of tintas) taxa = Math.min(taxa, contraste(sobre(tinta, fundo), fundo));
      }
      const tamanho = parseFloat(estilo.fontSize);
      const grande = tamanho >= 24 || (tamanho >= 18.66 && parseInt(estilo.fontWeight, 10) >= 700);
      const minimo = grande ? 3 : 4.5;
      // Dentro de um bloco preso com véu, a conta é aproximada (o embaçado clareia mais do que o véu sozinho)
      const preso = presoEm(el);
      const sobVeu = !!preso && veusDe(preso).length > 0;
      if (taxa < minimo) achar('contraste', nome(el), `${taxa.toFixed(2)} (mínimo ${minimo}), letra de ${Math.round(tamanho)} px${comDegrade ? ', texto em degradê' : ''}${sobVeu ? ', sob véu embaçado (conta aproximada: conferir na foto)' : ''}`);
    }

    // Alvos de toque
    if (celular) {
      for (const el of $$('a, button')) {
        if (!visivel(el) || el.closest(PREVIA)) continue;
        // Botão cuja área de toque é um ::after que cobre o cartão: vale o cartão
        const cobre = getComputedStyle(el, '::after');
        const area = cobre.content !== 'none' && cobre.position === 'absolute' && el.offsetParent ? el.offsetParent : el;
        const r = area.getBoundingClientRect();
        if (r.width < 40 || r.height < 40) achar('toque', nome(el), `${Math.round(r.width)} × ${Math.round(r.height)} px`);
      }
    }

    // Estrutura
    const ids = {};
    $$('[id]').forEach((el) => { ids[el.id] = (ids[el.id] || 0) + 1; });
    Object.keys(ids).filter((id) => ids[id] > 1).forEach((id) => achar('estrutura', '#' + id, `id repetido ${ids[id]} vezes`));
    $$('a[href^="#"]').forEach((a) => {
      const id = decodeURIComponent(a.getAttribute('href').slice(1));
      if (id && !document.getElementById(id)) achar('estrutura', nome(a), `aponta para #${id}, que não existe`);
    });
    $$('img').forEach((img) => {
      if (!img.hasAttribute('alt')) achar('estrutura', nome(img), 'imagem sem alt');
      if (img.complete && !img.naturalWidth) achar('estrutura', nome(img), 'imagem quebrada: ' + img.getAttribute('src'));
    });
    let nivel = 0;
    $$('h1, h2, h3, h4, h5, h6').forEach((h) => {
      if (!visivel(h)) return;
      const n = +h.tagName[1];
      if (nivel && n > nivel + 1) achar('estrutura', nome(h), `título pula do nível ${nivel} para o ${n}`);
      nivel = n;
    });

    scrollTo(0, 0);
    await esperar(600);
    return achados;
  };
})();

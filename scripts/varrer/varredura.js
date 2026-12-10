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
//   cortado     texto maior que a própria caixa
//   escondido   elemento com data-revelar que não apareceu depois da rolagem
//   contraste   texto com pouco contraste (WCAG AA: 4,5, ou 3 para texto grande)
//   toque       no celular, link ou botão menor que 40 px
//   foco        link ou botão sem marca visível ao receber o foco do teclado
//   estrutura   id repetido, link para #seção que não existe, imagem sem alt
//               ou quebrada, título fora de ordem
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

  // Fundo atrás do elemento: as cores chapadas dos pais, uma sobre a outra, em
  // cima do fundo da página. Degradês e imagens não entram na conta (aproximação).
  function fundoDe(el) {
    const camadas = [];
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
      const c = cor(getComputedStyle(n).backgroundColor);
      if (c[3] > 0) camadas.push(c);
    }
    let base = cor(getComputedStyle(document.body).backgroundColor);
    if (base[3] === 0) base = [255, 255, 255, 1];
    for (const c of camadas.reverse()) base = sobre(c, base);
    return base;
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
    for (const el of $$('main *, .header *, .topo')) {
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
      // quando um deles está girado (as peças do Desafio na bagunça)
      if (el.querySelector('div, p, h3, ul, ol')) continue;
      if (el.scrollWidth > el.clientWidth + 1 && el.clientWidth > 0 && getComputedStyle(el).display !== 'inline') {
        achar('cortado', nome(el), `conteúdo de ${el.scrollWidth} px numa caixa de ${el.clientWidth} px`);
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
      if (el.closest('script, style, .visualmente-oculto, [aria-hidden="true"]')) continue;
      vistos.add(el);
      const estilo = getComputedStyle(el);
      // Texto pintado com degradê (o "à frente" do título): a cor é a do degradê
      if (estilo.webkitTextFillColor === 'rgba(0, 0, 0, 0)') continue;
      // Apagando com a rolagem (o hero): não é o estado de leitura
      let apagado = false;
      for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
        if (parseFloat(getComputedStyle(n).opacity) < 0.99) { apagado = true; break; }
      }
      if (apagado) continue;
      const fundo = fundoDe(el);
      const frente = sobre(cor(estilo.color), fundo);
      const taxa = contraste(frente, fundo);
      const tamanho = parseFloat(estilo.fontSize);
      const grande = tamanho >= 24 || (tamanho >= 18.66 && parseInt(estilo.fontWeight, 10) >= 700);
      const minimo = grande ? 3 : 4.5;
      if (taxa < minimo) achar('contraste', nome(el), `${taxa.toFixed(2)} (mínimo ${minimo}), letra de ${Math.round(tamanho)} px`);
    }

    // Alvos de toque
    if (celular) {
      for (const el of $$('a, button')) {
        if (!visivel(el)) continue;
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

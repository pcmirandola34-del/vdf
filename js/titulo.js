// Homio Stones — título em letra cursiva, sobre um arco
//
// O título usa uma fonte cursiva de verdade (Grand Hotel, a mesma do
// fallback em texto), desenhada em SVG sobre arcos concêntricos, como uma lua
// inclinada para baixo. Ao carregar, cada linha aparece da esquerda para a
// direita com a borda suave, como tinta sendo passada. Depois, flutua de leve.
//
// Antes isto usava uma fonte de traço único (EMS Allure) desenhada linha a
// linha. Ela foi feita para plotter, não para tela: as letras saíam tortas e
// encavaladas, com cara de letra de criança. Por isso a troca.

(function () {
  const alvo = document.querySelector('.titulo__arte');
  if (!alvo) return;

  const hero = alvo.closest('.hero');
  const NS = 'http://www.w3.org/2000/svg';
  const FONTE = 'Grand Hotel';

  // ── Ajustes finos ──────────────────────────────────────────────
  const TAMANHO = 100;        // tamanho da letra em unidades do desenho
  const ENTRELINHA = 104;     // distância entre as linhas
  const ATRASO_INICIAL = 250; // ms antes de começar
  const DURACAO = 2200;       // ms para revelar o título inteiro
  const BORDA = 70;           // largura da borda suave da revelação
  const ESPERA_FONTE = 3000;  // ms no máximo esperando a fonte carregar

  // Quebra de linha por tamanho de tela. `curva` = ângulo total (radianos)
  // que a linha mais longa ocupa no arco: maior = mais curvo.
  // Os trechos marcados com `destaque` saem na cor de destaque.
  const LAYOUTS = {
    largo: {
      curva: 0.5,
      linhas: [
        [['Tecnologia que coloca']],
        [['sua marmoraria '], ['à frente', 'destaque']],
      ],
    },
    estreito: {
      curva: 0.42,
      linhas: [
        [['Tecnologia que']],
        [['coloca sua']],
        [['marmoraria']],
        [['à frente', 'destaque']],
      ],
    },
  };

  const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const telaEstreita = window.matchMedia('(max-width: 700px)');
  const limitar = (v, a, b) => Math.min(b, Math.max(a, v));
  const suave = (t) => -(Math.cos(Math.PI * t) - 1) / 2;

  function el(nome, atributos = {}) {
    const n = document.createElementNS(NS, nome);
    for (const [k, v] of Object.entries(atributos)) n.setAttribute(k, v);
    return n;
  }

  // Arco no topo de um círculo de centro (0, cy): metade de cima, da esquerda
  // para a direita. Sobra arco dos dois lados; o texto fica centralizado nele.
  function arco(raio, cy) {
    return `M${-raio} ${cy} A${raio} ${raio} 0 0 1 ${raio} ${cy}`;
  }

  // ── Construção do SVG ───────────────────────────────────────────

  let execucao = 0; // invalida uma animação em andamento se a tela mudar de layout

  function montar(animar) {
    const id = ++execucao;
    alvo.innerHTML = '';
    hero && hero.classList.remove('desenhado');

    const layout = telaEstreita.matches ? LAYOUTS.estreito : LAYOUTS.largo;

    const flutua = document.createElement('div');
    flutua.className = 'titulo__flutua';
    const svg = el('svg', { role: 'presentation', focusable: 'false' });
    flutua.appendChild(svg);
    alvo.appendChild(flutua);

    const defs = el('defs');
    svg.appendChild(defs);
    const grupo = el('g', { class: 't-texto' });
    grupo.style.fontFamily = `'${FONTE}', cursive`;
    grupo.style.fontSize = TAMANHO + 'px';
    svg.appendChild(grupo);

    // 1) Mede cada linha em reta para saber o raio do arco
    const larguras = layout.linhas.map((trechos) => {
      const t = el('text');
      t.textContent = trechos.map(([s]) => s).join('');
      grupo.appendChild(t);
      const w = t.getComputedTextLength();
      t.remove();
      return w;
    });
    const raioTopo = Math.max(...larguras) / layout.curva;
    const cy = raioTopo; // centro comum: o topo da 1ª linha fica em y = 0

    // 2) Cada linha num arco, centralizada
    const linhas = layout.linhas.map((trechos, i) => {
      const raio = raioTopo - i * ENTRELINHA;
      const caminho = el('path', { id: `t-arco-${id}-${i}`, d: arco(raio, cy) });
      defs.appendChild(caminho);

      const texto = el('text', { 'text-anchor': 'middle' });
      const tp = el('textPath', { href: `#t-arco-${id}-${i}`, startOffset: '50%' });
      for (const [s, classe] of trechos) {
        const span = el('tspan', classe ? { class: 't-' + classe } : {});
        span.textContent = s;
        tp.appendChild(span);
      }
      texto.appendChild(tp);
      grupo.appendChild(texto);
      // Extensão horizontal da linha, pela geometria do arco. (O getBBox de
      // texto em textPath não é confiável: no Chrome vem deslocado.)
      const meia = raio * Math.sin(Math.min(larguras[i] / 2 / raio, Math.PI / 2));
      return { texto, x0: -meia, x1: meia };
    });

    // 3) Enquadra o desenho
    const caixa = grupo.getBBox();
    const m = 12;
    svg.setAttribute('viewBox', `${caixa.x - m} ${caixa.y - m} ${caixa.width + m * 2} ${caixa.height + m * 2}`);

    if (!animar || reduzirMovimento) {
      hero && hero.classList.add('desenhado');
      return;
    }

    // 4) Máscara por linha: um degradê que anda da esquerda para a direita
    let total = 0;
    for (const [i, l] of linhas.entries()) {
      const b = { x: l.x0, width: l.x1 - l.x0, y: caixa.y, height: caixa.height };
      const grad = el('linearGradient', {
        id: `t-grad-${id}-${i}`, gradientUnits: 'userSpaceOnUse', y1: 0, y2: 0,
      });
      grad.innerHTML = '<stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#000"/>';
      // A região da máscara precisa ser explícita: o padrão (-10%..120% a
      // partir da origem) começaria no meio do título, que é centrado em x = 0.
      const regiao = { x: b.x - BORDA, y: b.y - 20, width: b.width + BORDA * 2, height: b.height + 40 };
      const mascara = el('mask', { id: `t-mask-${id}-${i}`, maskUnits: 'userSpaceOnUse', ...regiao });
      mascara.appendChild(el('rect', { ...regiao, fill: `url(#t-grad-${id}-${i})` }));
      defs.append(grad, mascara);
      l.texto.setAttribute('mask', `url(#t-mask-${id}-${i})`);

      Object.assign(l, { grad, ini: b.x - BORDA, fim: b.x + b.width + BORDA, antes: total });
      total += l.fim - l.ini;
      posicionar(l, 0);
    }

    const t0 = performance.now() + ATRASO_INICIAL;
    function quadro(agora) {
      if (id !== execucao) return;
      const progresso = limitar((agora - t0) / DURACAO, 0, 1);
      const avanco = (0.35 * progresso + 0.65 * suave(progresso)) * total;
      for (const l of linhas) {
        posicionar(l, limitar((avanco - l.antes) / (l.fim - l.ini), 0, 1));
      }
      if (progresso < 1) {
        requestAnimationFrame(quadro);
      } else {
        for (const l of linhas) l.texto.removeAttribute('mask');
        hero && hero.classList.add('desenhado');
      }
    }
    requestAnimationFrame(quadro);
  }

  // Coloca a borda suave da linha na fração p do caminho
  function posicionar(l, p) {
    const x = l.ini + (l.fim - l.ini) * p;
    l.grad.setAttribute('x1', x - BORDA);
    l.grad.setAttribute('x2', x);
  }

  // ── Início ──────────────────────────────────────────────────────
  // Espera a fonte: medir com a fonte de reserva deixaria o arco errado.

  const fonte = document.fonts
    ? document.fonts.load(`${TAMANHO}px '${FONTE}'`, 'Tecnologia à')
    : Promise.resolve();
  const espera = new Promise((r) => setTimeout(r, ESPERA_FONTE));

  Promise.race([fonte, espera]).catch(() => {}).then(() => {
    montar(true);
    // Mudou de largo para estreito (ou o contrário): remonta já pronto
    telaEstreita.addEventListener('change', () => montar(false));
  });
})();

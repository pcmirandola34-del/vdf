// Homio Stones — fundo de partículas conectadas
// Pontos flutuando (escuros no tema claro, brancos no escuro), ligados por linhas quando estão perto.
// Perto do cursor, as linhas acendem no roxo da marca e os pontos se afastam de leve.

(function () {
  const canvas = document.querySelector('.fundo-particulas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const DISTANCIA_LINHA = 130;
  const RAIO_CURSOR = 170;
  const ROXO = '165, 82, 251'; // --accent

  // Cores vêm do CSS (--particula, --particula-alfa, --particula-linha-alfa),
  // que mudam conforme o tema do navegador.
  const cores = { rgb: '255, 255, 255', ponto: 0.75, linha: 0.22 };
  function lerCores() {
    const css = getComputedStyle(document.documentElement);
    cores.rgb = css.getPropertyValue('--particula').trim() || cores.rgb;
    cores.ponto = parseFloat(css.getPropertyValue('--particula-alfa')) || cores.ponto;
    cores.linha = parseFloat(css.getPropertyValue('--particula-linha-alfa')) || cores.linha;
  }
  lerCores();
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    lerCores();
    if (reduzirMovimento) desenhar();
  });

  let largura = 0;
  let altura = 0;
  let particulas = [];
  let animacao = null;
  const cursor = { x: -9999, y: -9999 };

  function criarParticulas() {
    // Quantidade proporcional à área da tela, com teto para não pesar no celular
    const total = Math.min(110, Math.round((largura * altura) / 13000));
    particulas = Array.from({ length: total }, () => ({
      x: Math.random() * largura,
      y: Math.random() * altura,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.4 + 0.6,
    }));
  }

  function redimensionar() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    largura = window.innerWidth;
    altura = window.innerHeight;
    canvas.width = largura * dpr;
    canvas.height = altura * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    criarParticulas();
    if (reduzirMovimento) desenhar();
  }

  function atualizar() {
    for (const p of particulas) {
      // Afasta suavemente do cursor
      const dx = p.x - cursor.x;
      const dy = p.y - cursor.y;
      const d2 = dx * dx + dy * dy;
      if (d2 < RAIO_CURSOR * RAIO_CURSOR && d2 > 0.01) {
        const d = Math.sqrt(d2);
        const forca = (1 - d / RAIO_CURSOR) * 0.6;
        p.x += (dx / d) * forca;
        p.y += (dy / d) * forca;
      }

      p.x += p.vx;
      p.y += p.vy;

      // Reaparece do outro lado ao sair da tela
      if (p.x < -10) p.x = largura + 10;
      if (p.x > largura + 10) p.x = -10;
      if (p.y < -10) p.y = altura + 10;
      if (p.y > altura + 10) p.y = -10;
    }
  }

  function desenhar() {
    ctx.clearRect(0, 0, largura, altura);

    // Linhas entre partículas próximas
    for (let i = 0; i < particulas.length; i++) {
      const a = particulas[i];
      for (let j = i + 1; j < particulas.length; j++) {
        const b = particulas[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const d2 = dx * dx + dy * dy;
        if (d2 > DISTANCIA_LINHA * DISTANCIA_LINHA) continue;

        const alfa = (1 - Math.sqrt(d2) / DISTANCIA_LINHA) * cores.linha;
        ctx.strokeStyle = `rgba(${cores.rgb}, ${alfa})`;
        ctx.lineWidth = 0.6;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // Linha até o cursor, no roxo da marca
      const cx = a.x - cursor.x;
      const cy = a.y - cursor.y;
      const dc = Math.sqrt(cx * cx + cy * cy);
      if (dc < RAIO_CURSOR) {
        ctx.strokeStyle = `rgba(${ROXO}, ${(1 - dc / RAIO_CURSOR) * 0.55})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(cursor.x, cursor.y);
        ctx.stroke();
      }
    }

    // Pontos
    ctx.fillStyle = `rgba(${cores.rgb}, ${cores.ponto})`;
    for (const p of particulas) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function quadro() {
    atualizar();
    desenhar();
    animacao = requestAnimationFrame(quadro);
  }

  function iniciar() {
    if (!animacao && !reduzirMovimento) animacao = requestAnimationFrame(quadro);
  }

  function parar() {
    cancelAnimationFrame(animacao);
    animacao = null;
  }

  window.addEventListener('resize', redimensionar);
  window.addEventListener('pointermove', (e) => {
    cursor.x = e.clientX;
    cursor.y = e.clientY;
  });
  window.addEventListener('pointerleave', () => { cursor.x = cursor.y = -9999; });
  document.addEventListener('mouseleave', () => { cursor.x = cursor.y = -9999; });

  // Não gasta bateria com a aba em segundo plano
  document.addEventListener('visibilitychange', () => {
    document.hidden ? parar() : iniciar();
  });

  redimensionar();
  iniciar();
})();

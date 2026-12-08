// Homio Stones — sistema de interface: fundo de partículas conectadas
//
// Pontos flutuando (escuros no tema claro, brancos no escuro), ligados por
// linhas quando estão perto. Tudo se move sem tranco:
//   - na primeira visita, os pontos acendem aos poucos e se abrem do centro;
//   - ao recarregar, o fundo continua de onde estava (estado guardado na aba);
//   - ao mudar o tamanho da janela, nada é sorteado de novo: só entram ou
//     saem pontos, acendendo e apagando devagar. O canvas já nasce do tamanho
//     do monitor, então redimensionar não obriga a refazê-lo a cada quadro;
//   - perto do cursor, os pontos abrem caminho e voltam ao lugar como mola,
//     e linhas roxas ligam o cursor aos pontos próximos;
//   - ao rolar a página, os pontos acompanham em profundidades diferentes
//     (menos quando a rolagem é só a correção do redimensionamento);
//   - quando o tema muda, as cores passam de uma para outra (ou trocam junto
//     com o círculo do seletor de tema).
// A velocidade é por tempo (não por quadro): igual em telas de 60 Hz e 144 Hz.
//
// Carregado logo depois do <canvas>, antes do resto da página, para o primeiro
// quadro já sair desenhado. Não depende dos outros arquivos do sistema.

(() => {
  'use strict';

  const canvas = document.querySelector('.fundo-particulas');
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  const raiz = document.documentElement;

  const mqReduzir = window.matchMedia('(prefers-reduced-motion: reduce)');

  const CFG = {
    areaPorPonto: 13000,   // um ponto a cada tantos px² de tela
    minimo: 26,
    maximo: 110,
    distanciaLinha: 130,
    raioCursor: 170,
    velocidade: 0.2,       // px por quadro de 60 Hz
    paralaxe: 0.16,        // quanto os pontos acompanham a rolagem
    roxo: '165, 82, 251',  // --accent
    chave: 'homio-stones:fundo',
    validade: 10000,       // ms: estado guardado mais velho que isso é ignorado
  };
  // Os pontos dão a volta fora da tela, longe o bastante para nenhuma linha
  // visível aparecer ou sumir de repente.
  const MARGEM = CFG.distanciaLinha + 10;
  const QUADRO = 1000 / 60;

  let L = 0;   // largura da janela (px CSS)
  let A = 0;   // altura
  let pontos = [];
  let relogio = 0;

  // Tamanho reservado no canvas (px CSS) e a densidade de pixels dele
  const reserva = { l: 0, a: 0, dpr: 0 };

  const cursor = { x: 0, y: 0, alvoX: 0, alvoY: 0, forca: 0, ativo: false };
  const rolagem = { suave: window.scrollY, alvo: window.scrollY };

  // Cores: vêm do CSS e mudam com o tema. "alvo" é para onde a cor está indo.
  const cor = { r: 255, g: 255, b: 255, ponto: 0.75, linha: 0.22 };
  const corAlvo = { ...cor };

  function lerCores(imediato) {
    const css = getComputedStyle(raiz);
    const rgb = css.getPropertyValue('--particula').split(',').map(Number);
    if (rgb.length === 3 && rgb.every((n) => !Number.isNaN(n))) {
      [corAlvo.r, corAlvo.g, corAlvo.b] = rgb;
    }
    corAlvo.ponto = parseFloat(css.getPropertyValue('--particula-alfa')) || corAlvo.ponto;
    corAlvo.linha = parseFloat(css.getPropertyValue('--particula-linha-alfa')) || corAlvo.linha;
    if (imediato) Object.assign(cor, corAlvo);
  }

  /* ── Pontos ── */

  function novoPonto(x, y) {
    return {
      x, y,                                      // posição (sem o empurrão do cursor)
      dir: Math.random() * Math.PI * 2,          // direção em que anda
      curva: (Math.random() - 0.5) * 0.0005,     // quanto a direção vira por ms
      vel: CFG.velocidade * (0.45 + Math.random() * 0.9),
      r: 0.6 + Math.random() * 1.4,
      prof: 0.3 + Math.random() * 0.7,           // profundidade: perto (1) anda mais na rolagem
      fase: Math.random() * Math.PI * 2,         // cintilar
      ox: 0, oy: 0, vx: 0, vy: 0,                // empurrão do cursor (mola)
      alfa: 0,                                   // quanto está aceso agora
      alvo: 1,                                   // 1 = acendendo/aceso, 0 = apagando
      espera: 0,                                 // ms até começar a acender
    };
  }

  const sortearX = () => -MARGEM + Math.random() * (L + 2 * MARGEM);
  const sortearY = () => -MARGEM + Math.random() * (A + 2 * MARGEM);

  function limitar(v, min, max) {
    return Math.min(max, Math.max(min, v));
  }

  // Quantos pontos para a área (contando a margem fora da tela)
  function quantidadeIdeal() {
    const naTela = limitar((L * A) / CFG.areaPorPonto, CFG.minimo, CFG.maximo);
    const fator = ((L + 2 * MARGEM) * (A + 2 * MARGEM)) / Math.max(1, L * A);
    return Math.round(naTela * fator);
  }

  // Primeira visita: acendem em ondas e se abrem a partir do centro
  function povoar() {
    pontos = [];
    const cx = L / 2;
    const cy = A / 2;
    const total = quantidadeIdeal();
    for (let i = 0; i < total; i++) {
      const p = novoPonto(sortearX(), sortearY());
      p.espera = Math.random() * 1200;
      const dx = p.x - cx;
      const dy = p.y - cy;
      const d = Math.hypot(dx, dy) || 1;
      const recuo = 24 + Math.random() * 46;
      p.ox = (-dx / d) * recuo;
      p.oy = (-dy / d) * recuo;
      pontos.push(p);
    }
  }

  // Mantém a densidade: faltando, novos pontos acendem; sobrando, alguns apagam
  function ajustarQuantidade() {
    const ideal = quantidadeIdeal();
    const vivos = pontos.filter((p) => p.alvo === 1);
    if (vivos.length < ideal) {
      for (let i = vivos.length; i < ideal; i++) {
        const p = novoPonto(sortearX(), sortearY());
        p.espera = Math.random() * 700;
        pontos.push(p);
      }
    } else if (vivos.length > ideal) {
      for (let i = vivos.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [vivos[i], vivos[j]] = [vivos[j], vivos[i]];
      }
      vivos.slice(ideal).forEach((p) => { p.alvo = 0; });
    }
  }

  /* ── Tamanho ── */

  // Reserva o canvas do tamanho do monitor (ou da janela, se for maior).
  // Só refaz se a janela passar do reservado ou a densidade de pixels mudar
  // (ex.: a janela foi para outro monitor).
  function reservar(largura, altura) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const tela = window.screen || {};
    const l = Math.ceil(Math.max(largura, tela.availWidth || 0, tela.width || 0));
    const a = Math.ceil(Math.max(altura, tela.availHeight || 0, tela.height || 0));
    if (l <= reserva.l && a <= reserva.a && dpr === reserva.dpr) return;
    reserva.l = Math.max(l, reserva.dpr === dpr ? reserva.l : 0);
    reserva.a = Math.max(a, reserva.dpr === dpr ? reserva.a : 0);
    reserva.dpr = dpr;
    canvas.style.width = reserva.l + 'px';
    canvas.style.height = reserva.a + 'px';
    canvas.width = Math.round(reserva.l * dpr);
    canvas.height = Math.round(reserva.a * dpr);
  }

  function medir() {
    const novaL = raiz.clientWidth || window.innerWidth;
    const novaA = raiz.clientHeight || window.innerHeight;
    reservar(novaL, novaA);
    ctx.setTransform(reserva.dpr, 0, 0, reserva.dpr, 0, 0);
    const mudou = novaL !== L || novaA !== A;
    L = novaL;
    A = novaA;
    return mudou;
  }

  function aoRedimensionar() {
    if (!medir()) return;
    // Pontos que ficaram fora da nova área renascem dentro dela, acendendo devagar
    for (const p of pontos) {
      if (p.x > L + MARGEM || p.y > A + MARGEM) {
        p.x = sortearX();
        p.y = sortearY();
        p.alfa = 0;
        p.espera = Math.random() * 500;
        p.ox = p.oy = p.vx = p.vy = 0;
      }
    }
    ajustarQuantidade();
    // Redesenha na hora: se o canvas precisou crescer, ele foi apagado
    desenhar();
  }

  /* ── Movimento ── */

  // Fração de aproximação ajustada ao tempo do quadro (igual em qualquer taxa de quadros)
  const fracao = (porQuadro, k) => 1 - Math.pow(1 - porQuadro, k);

  function passo(dt) {
    const k = dt / QUADRO;
    relogio += dt;

    // Cor indo para a do tema atual
    const fc = fracao(0.08, k);
    cor.r += (corAlvo.r - cor.r) * fc;
    cor.g += (corAlvo.g - cor.g) * fc;
    cor.b += (corAlvo.b - cor.b) * fc;
    cor.ponto += (corAlvo.ponto - cor.ponto) * fc;
    cor.linha += (corAlvo.linha - cor.linha) * fc;

    // Rolagem suavizada: os pontos acompanham com um leve atraso (profundidade)
    const antes = rolagem.suave;
    rolagem.suave += (rolagem.alvo - rolagem.suave) * fracao(0.14, k);
    const deslocamento = (rolagem.suave - antes) * CFG.paralaxe;

    // Cursor suavizado; a força entra e sai aos poucos
    const fCursor = fracao(0.25, k);
    cursor.x += (cursor.alvoX - cursor.x) * fCursor;
    cursor.y += (cursor.alvoY - cursor.y) * fCursor;
    cursor.forca += ((cursor.ativo ? 1 : 0) - cursor.forca) * fracao(0.06, k);

    const R = CFG.raioCursor;
    const R2 = R * R;
    const largura = L + 2 * MARGEM;
    const altura = A + 2 * MARGEM;
    const amortecer = Math.pow(0.82, k);
    let algumApagou = false;

    for (const p of pontos) {
      // Acender / apagar
      if (p.espera > 0) p.espera -= dt;
      else p.alfa += (p.alvo - p.alfa) * fracao(0.05, k);
      if (p.alvo === 0 && p.alfa < 0.01) algumApagou = true;

      // Deriva em curva leve + profundidade na rolagem
      p.dir += p.curva * dt;
      p.x += Math.cos(p.dir) * p.vel * k;
      p.y += Math.sin(p.dir) * p.vel * k - deslocamento * p.prof;
      if (p.x < -MARGEM) p.x += largura;
      else if (p.x > L + MARGEM) p.x -= largura;
      if (p.y < -MARGEM) p.y += altura;
      else if (p.y > A + MARGEM) p.y -= altura;

      // Mola que puxa de volta ao lugar + empurrão do cursor
      let ax = -p.ox * 0.04;
      let ay = -p.oy * 0.04;
      if (cursor.forca > 0.01) {
        const dx = p.x + p.ox - cursor.x;
        const dy = p.y + p.oy - cursor.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < R2 && d2 > 0.01) {
          const d = Math.sqrt(d2);
          const f = (1 - d / R) * 1.2 * cursor.forca;
          ax += (dx / d) * f;
          ay += (dy / d) * f;
        }
      }
      p.vx = (p.vx + ax * k) * amortecer;
      p.vy = (p.vy + ay * k) * amortecer;
      p.ox += p.vx * k;
      p.oy += p.vy * k;
    }

    if (algumApagou) pontos = pontos.filter((p) => !(p.alvo === 0 && p.alfa < 0.01));
  }

  /* ── Desenho ── */

  function desenhar() {
    // Limpa o canvas inteiro (inclusive o que está fora da janela agora)
    ctx.clearRect(0, 0, reserva.l, reserva.a);
    const n = pontos.length;
    const D = CFG.distanciaLinha;
    const D2 = D * D;
    const rgb = `rgb(${cor.r | 0}, ${cor.g | 0}, ${cor.b | 0})`;

    for (const p of pontos) {
      p.sx = p.x + p.ox;
      p.sy = p.y + p.oy;
      // Mais fundo = mais apagado; e um cintilar bem leve
      p.luz = p.alfa * (0.7 + 0.3 * p.prof) * (0.88 + 0.12 * Math.sin(relogio * 0.0011 + p.fase));
    }

    // Linhas entre pontos próximos
    ctx.strokeStyle = rgb;
    ctx.lineWidth = 0.6;
    for (let i = 0; i < n; i++) {
      const a = pontos[i];
      if (a.alfa < 0.01) continue;
      for (let j = i + 1; j < n; j++) {
        const b = pontos[j];
        const dx = a.sx - b.sx;
        if (dx > D || dx < -D) continue;
        const dy = a.sy - b.sy;
        if (dy > D || dy < -D) continue;
        const d2 = dx * dx + dy * dy;
        if (d2 > D2) continue;
        const alfa = (1 - Math.sqrt(d2) / D) * cor.linha * Math.min(a.alfa, b.alfa);
        if (alfa < 0.004) continue;
        ctx.globalAlpha = alfa;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();
      }
    }

    // Linhas até o cursor, no roxo da marca
    if (cursor.forca > 0.01) {
      const R = CFG.raioCursor;
      const R2 = R * R;
      ctx.strokeStyle = `rgb(${CFG.roxo})`;
      ctx.lineWidth = 0.8;
      for (const p of pontos) {
        const dx = p.sx - cursor.x;
        const dy = p.sy - cursor.y;
        const d2 = dx * dx + dy * dy;
        if (d2 > R2) continue;
        const alfa = (1 - Math.sqrt(d2) / R) * 0.55 * cursor.forca * p.alfa;
        if (alfa < 0.004) continue;
        ctx.globalAlpha = alfa;
        ctx.beginPath();
        ctx.moveTo(p.sx, p.sy);
        ctx.lineTo(cursor.x, cursor.y);
        ctx.stroke();
      }
    }

    // Pontos
    ctx.fillStyle = rgb;
    for (const p of pontos) {
      if (p.luz < 0.01) continue;
      ctx.globalAlpha = cor.ponto * p.luz;
      ctx.beginPath();
      ctx.arc(p.sx, p.sy, p.r * (0.75 + 0.25 * p.prof), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  /* ── Continuar depois de recarregar ── */

  function guardar() {
    try {
      const lista = pontos
        .filter((p) => p.alvo === 1 && p.alfa > 0.3)
        .map((p) => [
          Math.round((p.x + p.ox) * 10) / 10,
          Math.round((p.y + p.oy) * 10) / 10,
          +p.dir.toFixed(3), +p.curva.toFixed(6), +p.vel.toFixed(3),
          +p.r.toFixed(2), +p.prof.toFixed(2), +p.fase.toFixed(2),
        ]);
      sessionStorage.setItem(CFG.chave, JSON.stringify({ t: Date.now(), l: L, a: A, p: lista }));
    } catch (e) {
      // Sem sessionStorage (ex.: bloqueado): na volta, o fundo só começa de novo
    }
  }

  function recuperar() {
    let dados = null;
    try {
      const bruto = sessionStorage.getItem(CFG.chave);
      sessionStorage.removeItem(CFG.chave);
      dados = bruto ? JSON.parse(bruto) : null;
    } catch (e) {
      return false;
    }
    if (!dados || !Array.isArray(dados.p) || !dados.p.length || !dados.l || !dados.a) return false;
    const idade = Date.now() - dados.t;
    if (!(idade >= 0 && idade < CFG.validade)) return false;

    // Se a janela mudou de tamanho entre uma página e outra, acompanha a proporção
    const ex = L / dados.l;
    const ey = A / dados.a;
    pontos = dados.p.map(([x, y, dir, curva, vel, r, prof, fase]) =>
      Object.assign(novoPonto(x * ex, y * ey), { dir, curva, vel, r, prof, fase, alfa: 1 }));

    // Anda o tempo que o recarregamento levou, para o movimento seguir sem "voltar"
    for (let t = Math.min(idade, 2000); t > 0; t -= QUADRO) passo(QUADRO);
    ajustarQuantidade();
    return true;
  }

  /* ── Laço ── */

  let quadro = 0;
  let ultimo = 0;

  function animar(agora) {
    const dt = ultimo ? Math.min(agora - ultimo, 50) : QUADRO;
    ultimo = agora;
    passo(dt);
    desenhar();
    quadro = requestAnimationFrame(animar);
  }

  function iniciar() {
    if (quadro || mqReduzir.matches || document.hidden) return;
    ultimo = 0;
    quadro = requestAnimationFrame(animar);
  }

  function parar() {
    cancelAnimationFrame(quadro);
    quadro = 0;
  }

  // Menos movimento: tudo aceso, parado no lugar
  function congelar() {
    for (const p of pontos) {
      p.alfa = p.alvo;
      p.espera = 0;
      p.ox = p.oy = p.vx = p.vy = 0;
    }
    pontos = pontos.filter((p) => p.alfa > 0);
    Object.assign(cor, corAlvo);
    desenhar();
  }

  /* ── Eventos ── */

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    // Rolagem que só corrige o redimensionamento (interface/adaptacao.js): o
    // conteúdo ficou no lugar, então o fundo também fica.
    if (raiz.classList.contains('redimensionando')) rolagem.suave += y - rolagem.alvo;
    rolagem.alvo = y;
  }, { passive: true });

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    cursor.alvoX = e.clientX;
    cursor.alvoY = e.clientY;
    // Voltando de fora da janela: a força parte do zero, a posição não "viaja"
    if (cursor.forca < 0.05) {
      cursor.x = e.clientX;
      cursor.y = e.clientY;
    }
    cursor.ativo = true;
  }, { passive: true });
  window.addEventListener('mouseout', (e) => { if (!e.relatedTarget) cursor.ativo = false; });
  window.addEventListener('blur', () => { cursor.ativo = false; });

  // Troca de tema (tema/tema.js): com o círculo do seletor, a cor troca junto, de uma vez
  document.addEventListener('homio:tema', (e) => {
    lerCores(Boolean(e.detail && e.detail.imediato));
    if (!quadro) congelar();
  });

  mqReduzir.addEventListener('change', () => {
    if (mqReduzir.matches) {
      parar();
      congelar();
    } else {
      iniciar();
    }
  });

  // Aba em segundo plano: para (economiza bateria) e volta sem salto
  document.addEventListener('visibilitychange', () => (document.hidden ? parar() : iniciar()));

  // Guarda o estado ao sair (recarregar, navegar); a próxima página continua daqui
  window.addEventListener('pagehide', guardar);

  // Observa o <html>: pega a janela mudando de tamanho e também a barra de
  // rolagem aparecendo ou sumindo (que muda a largura útil sem "resize").
  if ('ResizeObserver' in window) new ResizeObserver(aoRedimensionar).observe(raiz);
  window.addEventListener('resize', aoRedimensionar);

  /* ── Começo ── */

  medir();
  lerCores(true);
  if (recuperar()) raiz.classList.add('continua');
  else povoar();
  if (mqReduzir.matches) congelar();
  else desenhar();
  iniciar();
})();

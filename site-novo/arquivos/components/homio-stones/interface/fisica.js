// Gerado de interface/fisica.js do repositório vdf (scripts/site-novo/gerar.cjs).
//
// Homio Stones — sistema de interface: física (molas)
//
// Para o movimento que precisa parecer de verdade. Em vez de uma curva com
// duração fixa, o valor é puxado até o alvo por uma mola e freado por atrito:
// se o alvo muda no meio do caminho, o movimento segue de onde está, com a
// velocidade que tinha, sem recomeçar. Rolar rápido dá mais impulso; parar
// deixa um balanço curto, como uma peça se assentando.
//
//   const m = H.mola({ valor: 0, rigidez: 170, amortecimento: 26,
//                      aoMudar: (valor, velocidade) => { ... } });
//   m.ir(1);       // vai até 1, como mola
//   m.saltar(0);   // põe em 0 na hora, sem animar
//
//   rigidez        quanto a mola puxa (mais = chega mais rápido)
//   amortecimento  quanto o atrito freia (menos = passa do ponto e balança)
//   precisao       a que distância do alvo (e com que velocidade) ela para
//
// Todas as molas andam num laço só, medido por tempo (igual em telas de 60 e
// de 144 Hz), que para sozinho quando todas chegam. Quem pede "reduzir
// movimento" vê o valor ir direto ao alvo. Usado por bundle.js (a inclinação
// da pilha de chapas do topo), vitrine.js (as setas do teclado) e duvidas.js.

export default function fisica(H) {
  const PASSO = 1 / 240;        // s: passos pequenos deixam a mola estável em qualquer taxa de quadros
  const MAIOR_QUADRO = 0.064;   // s: aba voltando do segundo plano não vira um salto

  const ativas = new Set();
  let quadro = 0;
  let ultimo = 0;

  function andar(m, dt) {
    for (let t = dt; t > 1e-6; t -= PASSO) {
      const h = Math.min(PASSO, t);
      const forca = -m.rigidez * (m.valor - m.alvo) - m.amortecimento * m.vel;
      m.vel += (forca / m.massa) * h;
      m.valor += m.vel * h;
    }
    // Chegou e quase parou: assenta no alvo e sai do laço
    if (Math.abs(m.vel) < m.precisao && Math.abs(m.valor - m.alvo) < m.precisao) {
      m.valor = m.alvo;
      m.vel = 0;
      ativas.delete(m);
    }
  }

  function laco(agora) {
    const dt = ultimo ? Math.min((agora - ultimo) / 1000, MAIOR_QUADRO) : 1 / 60;
    ultimo = agora;
    for (const m of [...ativas]) {
      andar(m, dt);
      try { m.aoMudar(m.valor, m.vel); } catch (e) { console.error(e); }
    }
    if (ativas.size) {
      quadro = H.noQuadro(laco);
    } else {
      quadro = 0;
      ultimo = 0;
    }
  }

  function acordar() {
    if (!quadro) quadro = H.noQuadro(laco);
  }

  H.mola = function mola(opcoes = {}) {
    const m = {
      valor: opcoes.valor || 0,
      alvo: opcoes.valor || 0,
      vel: 0,
      rigidez: opcoes.rigidez || 170,
      amortecimento: opcoes.amortecimento || 26,
      massa: opcoes.massa || 1,
      precisao: opcoes.precisao || 0.001,
      aoMudar: opcoes.aoMudar || (() => {}),

      ir(alvo) {
        if (H.midia.reduzir.matches) {
          m.saltar(alvo);
          return;
        }
        m.alvo = alvo;
        if (!ativas.has(m) && Math.abs(m.valor - alvo) < m.precisao) return;
        ativas.add(m);
        acordar();
      },

      saltar(valor) {
        const mudou = valor !== m.valor || m.vel !== 0;
        m.valor = valor;
        m.alvo = valor;
        m.vel = 0;
        ativas.delete(m);
        if (mudou) m.aoMudar(valor, 0);
      },

      get parada() {
        return !ativas.has(m);
      },
    };
    return m;
  };
}

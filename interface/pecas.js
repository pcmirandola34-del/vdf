// Homio Stones — sistema de interface: peças do Desafio
//
// As quatro dores entram na tela "jogadas na mesa": cada peça um pouco torta
// e fora do lugar. Conforme a leitura desce, elas se assentam, uma depois da
// outra, e chegam alinhadas antes da Solução. É a história da página em
// movimento: a venda espalhada que a Homio Stones organiza.
//
//   - O movimento é de mola (interface/fisica.js): rolar rápido faz as peças
//     passarem um pouco do ponto e balançarem antes de parar.
//   - Rolando de volta para cima, elas se desarrumam de novo.
//   - Com o mouse em cima, a peça se acerta na hora.
//   - A pose vai para o CSS em --peca-x, --peca-y, --peca-r e --caos
//     (1 = bagunça, 0 = no lugar). O ícone passa de cinza a roxo com o --caos.
//   - Com "reduzir movimento", as peças ficam alinhadas e paradas.

(() => {
  'use strict';

  const H = window.Homio;
  const pecas = [...document.querySelectorAll('.peca')];
  if (!pecas.length || !H.mola) return;

  // Como cada peça cai na mesa: graus de giro e px fora do lugar.
  // Fixo de propósito: a bagunça é desenhada, não sorteada.
  const BAGUNCA = [
    { r: -3.4, x: -10, y: 12 },
    { r: 2.8, x: 8, y: -6 },
    { r: 4, x: -6, y: 16 },
    { r: -2.6, x: 12, y: -2 },
  ];

  const CFG = {
    comeca: 0.92,   // a peça começa a se acertar quando o topo dela passa de 92% da tela...
    percurso: 0.36, // ...e fica no lugar 36% da tela depois (em 56%, antes da altura da leitura)
    escada: 0.035,  // peças lado a lado: cada uma espera mais 3,5% da tela que a anterior
  };

  function pintar(peca, v) {
    const { el, pose } = peca;
    el.style.setProperty('--peca-r', (pose.r * v).toFixed(2) + 'deg');
    el.style.setProperty('--peca-x', (pose.x * v).toFixed(1) + 'px');
    el.style.setProperty('--peca-y', (pose.y * v).toFixed(1) + 'px');
    el.style.setProperty('--caos', H.limitar(v, 0, 1).toFixed(3));
  }

  const lista = pecas.map((el, i) => {
    const peca = { el, pose: BAGUNCA[i % BAGUNCA.length], alvo: 1, segurando: false };
    peca.mola = H.mola({
      valor: 1,
      rigidez: 110,
      amortecimento: 11, // pouco atrito: passa do ponto e balança antes de parar
      precisao: 0.002,
      aoMudar: (v) => pintar(peca, v),
    });
    return peca;
  });

  // Reduzir movimento: tudo no lugar, sem bagunça
  function arrumarTudo() {
    lista.forEach((p) => {
      p.mola.saltar(0);
      pintar(p, 0);
    });
  }
  if (H.midia.reduzir.matches) arrumarTudo();
  else lista.forEach((p) => pintar(p, 1));
  H.midia.reduzir.addEventListener('change', () => {
    if (H.midia.reduzir.matches) arrumarTudo();
    else H.quadro.pedir();
  });

  // Topo na tela pelo layout: não conta o giro e o deslize da própria peça
  function topoNaTela(el) {
    let y = 0;
    for (let n = el; n; n = n.offsetParent) y += n.offsetTop;
    return y - window.scrollY;
  }

  H.quadro.registrar({
    ler: () => {
      const alto = window.innerHeight;
      const topos = lista.map((p) => topoNaTela(p.el));
      return topos.map((topo, i) => {
        // Lugar na fileira: quantas peças antes desta estão na mesma altura
        let lugar = 0;
        for (let j = 0; j < i; j++) if (Math.abs(topos[j] - topo) < 4) lugar++;
        const inicio = alto * (CFG.comeca - CFG.escada * lugar);
        return H.limitar((inicio - topo) / (alto * CFG.percurso), 0, 1);
      });
    },
    escrever: (progresso) => {
      if (H.midia.reduzir.matches) return;
      lista.forEach((p, i) => {
        p.alvo = 1 - progresso[i];
        if (!p.segurando) p.mola.ir(p.alvo);
      });
    },
  });

  // Mouse em cima: a peça se acerta na hora; ao sair, volta a seguir a leitura
  if (H.midia.comMouse.matches) {
    lista.forEach((p) => {
      p.el.addEventListener('pointerenter', () => {
        p.segurando = true;
        p.mola.ir(0);
      });
      p.el.addEventListener('pointerleave', () => {
        p.segurando = false;
        p.mola.ir(p.alvo);
      });
    });
  }
})();

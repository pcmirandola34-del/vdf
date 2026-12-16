// Gerado de interface/bundle.js do repositório vdf (scripts/site-novo/gerar.cjs).
//
// Homio Stones — sistema de interface: bundle 3D do topo
//
// Só no computador, com mouse: o ponteiro inclina a pilha de chapas alguns
// graus, como quem dá a volta nela para olhar. A inclinação segue o ponteiro
// com mola (interface/fisica.js): não gruda nele, e ao sair do topo a pilha
// volta ao lugar com um balanço curto, como um objeto de verdade.
//
// O desenho da pilha e o resto do movimento (as chapas assentando, a pilha
// respirando, a de cima se levantando) são só CSS: ver .bundle em
// css/style.css. Daqui saem apenas duas variáveis, de -0,5 a 0,5:
//   --bx  onde o ponteiro está na largura do topo (gira a pilha)
//   --by  onde está na altura (deita ou levanta a pilha)
// Quem pede "reduzir movimento" vê a pilha parada.

export default function bundle(H) {
  const hero = H.achar('.hero');
  const pilha = H.achar('.bundle__pilha');
  if (!hero || !pilha || !H.mola || !H.midia.comMouse.matches) return;

  const mola = (variavel) => H.mola({
    rigidez: 90,
    amortecimento: 16, // um pouco menos que o crítico (19): passa de leve do ponto e assenta
    precisao: 0.0005,
    aoMudar: (v) => pilha.style.setProperty(variavel, v.toFixed(4)),
  });
  const molaX = mola('--bx');
  const molaY = mola('--by');

  H.escutar(hero, 'pointermove', (e) => {
    // Em tela estreita o bundle não aparece (css/style.css)
    if (e.pointerType !== 'mouse' || H.midia.reduzir.matches || H.midia.estreita.matches) return;
    const r = hero.getBoundingClientRect();
    molaX.ir(H.limitar((e.clientX - r.left) / r.width - 0.5, -0.5, 0.5));
    molaY.ir(H.limitar((e.clientY - r.top) / r.height - 0.5, -0.5, 0.5));
  });

  H.escutar(hero, 'pointerleave', () => {
    molaX.ir(0);
    molaY.ir(0);
  });
}

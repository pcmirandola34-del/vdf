// Gerado de interface/duvidas.js do repositório vdf (scripts/site-novo/gerar.cjs).
//
// Homio Stones — sistema de interface: principais dúvidas
//
// Abrir e fechar cada pergunta com mola (interface/fisica.js): a caixa cresce
// até a altura da resposta, que desce e acende junto. Clicar de novo no meio do
// caminho inverte o movimento de onde ele está, sem tranco.
//
// Cada pergunta continua sendo um <details> do navegador: sem JavaScript abre e
// fecha do mesmo jeito, só que de uma vez; Enter e Espaço funcionam; e a busca
// da página (Ctrl+F) pode abrir uma sozinha, que este arquivo acompanha. Quem
// pede "reduzir movimento" vê a resposta aparecer direto.
//
// A classe "fechando" fica na caixa enquanto ela fecha: o "×" já volta a ser
// "+" no começo do movimento, e não no fim (css/style.css).

export default function duvidas(H) {
  H.acharTodos('.pergunta').forEach((caixa) => {
    const pergunta = caixa.querySelector('summary');
    const resposta = caixa.querySelector('.pergunta__resposta');
    if (!pergunta || !resposta) return;

    let aberta = caixa.open; // para onde a caixa está indo
    let fechadaPx = 0;       // altura só com a pergunta
    let respostaPx = 0;      // quanto a resposta soma

    function medir() {
      fechadaPx = pergunta.offsetHeight + caixa.offsetHeight - caixa.clientHeight;
      respostaPx = resposta.offsetHeight;
    }

    // f vai de 0 (fechada) a 1 (aberta)
    function pintar(f) {
      caixa.style.height = `${(fechadaPx + Math.max(0, f) * respostaPx).toFixed(2)}px`;
      caixa.style.overflow = 'hidden';
      resposta.style.opacity = H.limitar(f * 1.25 - 0.25, 0, 1).toFixed(3);
      resposta.style.transform = `translateY(${((1 - f) * -12).toFixed(2)}px)`;
    }

    // Chegou: a altura volta a ser a natural, para acompanhar a janela
    function assentar() {
      caixa.open = aberta;
      caixa.classList.remove('fechando');
      caixa.style.height = '';
      caixa.style.overflow = '';
      resposta.style.opacity = '';
      resposta.style.transform = '';
    }

    const mola = H.mola({
      valor: aberta ? 1 : 0,
      rigidez: 190,
      amortecimento: 27,
      precisao: 0.002,
      aoMudar: (f) => (f === (aberta ? 1 : 0) ? assentar() : pintar(f)),
    });

    H.escutar(pergunta, 'click', (e) => {
      e.preventDefault();
      aberta = !aberta;
      caixa.classList.toggle('fechando', !aberta);
      if (aberta) caixa.open = true;
      medir();
      pintar(mola.valor);
      mola.ir(aberta ? 1 : 0);
    });

    // Abriu ou fechou sem clique (a busca da página, por exemplo)
    H.escutar(caixa, 'toggle', () => {
      if (caixa.open === aberta || caixa.classList.contains('fechando')) return;
      aberta = caixa.open;
      mola.saltar(aberta ? 1 : 0);
      assentar();
    });

    H.aoSair(assentar);
  });
}

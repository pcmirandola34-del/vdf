// Ferramenta de fotos (scripts/fotos/fotos.ps1): roda no fim do <body> da cópia
// de teste. Não faz parte da página.
//
//   ?y=N                 rola até N px
//   ?alvo=SELETOR&na=P   rola até o topo do elemento ficar a P px do alto da tela
//   ?medir               escreve no título as posições das seções (JSON)
//
// Começa 1,2 s depois de a página carregar e rola em 12 passos, como uma
// pessoa, para as molas receberem o movimento. No fim marca window.__rolou,
// que o fotos.ps1 espera antes de contar o tempo da foto.
(function () {
  var q = window.__q || new URLSearchParams(location.search);

  // Topo do elemento na página, pelo layout (sem as animações)
  function topo(sel) {
    var e = document.querySelector(sel);
    if (!e) return null;
    var y = 0;
    for (var n = e; n; n = n.offsetParent) y += n.offsetTop;
    return y;
  }

  addEventListener('load', function () {
    setTimeout(function () {
      var y = q.has('alvo') ? topo(q.get('alvo')) - (+q.get('na') || 0) : (+q.get('y') || 0);
      y = Math.max(0, Math.min(y, document.documentElement.scrollHeight - innerHeight));
      var passos = 12, i = 0;
      (function rolar() {
        i++;
        window.scrollTo(0, Math.round(y * i / passos));
        if (i < passos) setTimeout(rolar, 40);
        else window.__rolou = true;
      })();
    }, 1200);

    if (q.has('medir')) {
      setTimeout(function () {
        var trilho = document.querySelector('.trilho');
        document.title = JSON.stringify({
          desafio: topo('#desafio'), dores: topo('.dores'), solucao: topo('#solucao'),
          trilho: topo('.trilho'), curso: trilho && getComputedStyle(trilho).getPropertyValue('--curso'),
          caso: topo('#case-stonera'), beneficios: topo('#beneficios'), contato: topo('#contato'),
          altura: document.documentElement.scrollHeight, rolagem: Math.round(window.scrollY),
          classes: document.documentElement.className
        });
      }, 3500);
    }
  });
})();

// Ferramenta de fotos (scripts/fotos/fotos.ps1): roda no <head> da cópia de
// teste, antes do tema.js. Não faz parte da página.
//
//   ?escuro  força o tema escuro (sem ele, apaga a escolha guardada e vale o claro)
//
// Um erro de JavaScript vai para o título da página, que o fotos.ps1 imprime.
(function () {
  var q = new URLSearchParams(location.search);
  try {
    if (q.has('escuro')) localStorage.setItem('homio-stones:tema', 'escuro');
    else localStorage.removeItem('homio-stones:tema');
  } catch (e) {}
  window.__q = q;
  window.addEventListener('error', function (e) {
    document.title = 'ERRO: ' + e.message + ' @ ' + (e.filename || '').split('/').pop() + ':' + e.lineno;
  });
})();

// Homio Stones — sistema de interface: toque
//
// Só no computador (com mouse):
//   - data-luz: uma luz suave segue o cursor dentro do elemento
//     (o desenho da luz está no CSS de cada componente, com --mx e --my);
//   - data-ima: o botão segue um pouco o mouse, como um ímã, e volta macio ao sair.

(() => {
  'use strict';

  const H = window.Homio;
  if (!H.midia.comMouse.matches) return;

  document.querySelectorAll('[data-luz]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${Math.round(e.clientX - r.left)}px`);
      el.style.setProperty('--my', `${Math.round(e.clientY - r.top)}px`);
    });
  });

  if (H.midia.reduzir.matches) return;

  document.querySelectorAll('[data-ima]').forEach((el) => {
    let x = 0;
    let y = 0;
    let alvoX = 0;
    let alvoY = 0;
    let quadro = 0;
    const animar = () => {
      x += (alvoX - x) * 0.18;
      y += (alvoY - y) * 0.18;
      el.style.setProperty('--ima-x', x.toFixed(2) + 'px');
      el.style.setProperty('--ima-y', y.toFixed(2) + 'px');
      quadro = Math.abs(alvoX - x) + Math.abs(alvoY - y) > 0.05 ? requestAnimationFrame(animar) : 0;
    };
    const pedir = () => { if (!quadro) quadro = requestAnimationFrame(animar); };
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      // Centro sem o deslocamento atual: o ímã não "foge" do próprio cursor
      alvoX = (e.clientX - (r.left - x + r.width / 2)) * 0.25;
      alvoY = (e.clientY - (r.top - y + r.height / 2)) * 0.35;
      pedir();
    });
    el.addEventListener('pointerleave', () => {
      alvoX = 0;
      alvoY = 0;
      pedir();
    });
  });
})();

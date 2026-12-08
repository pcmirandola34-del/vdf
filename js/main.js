// Homio Stones — menu mobile e destaque da seção atual na navegação

const toggle = document.querySelector('.menu-toggle');
const menu = document.getElementById('menu');

function definirMenu(aberto) {
  toggle.setAttribute('aria-expanded', String(aberto));
  toggle.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
  menu.classList.toggle('aberto', aberto);
}

toggle.addEventListener('click', () => {
  definirMenu(toggle.getAttribute('aria-expanded') !== 'true');
});

menu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => definirMenu(false));
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') definirMenu(false);
});

// Acende na navegação a aba da seção que está no meio da tela
const abas = [...menu.querySelectorAll('a:not(.btn)')];
const secoes = abas
  .map((a) => document.querySelector(a.getAttribute('href')))
  .filter(Boolean);

if ('IntersectionObserver' in window && secoes.length) {
  const observador = new IntersectionObserver((entradas) => {
    for (const e of entradas) {
      if (!e.isIntersecting) continue;
      abas.forEach((a) => {
        if (a.getAttribute('href') === '#' + e.target.id) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    }
  }, { rootMargin: '-45% 0px -50% 0px' });
  secoes.forEach((s) => observador.observe(s));

  // Voltando ao hero, nenhuma aba fica acesa
  const hero = document.querySelector('.hero');
  if (hero) {
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting) abas.forEach((a) => a.removeAttribute('aria-current'));
    }, { rootMargin: '-45% 0px -50% 0px' }).observe(hero);
  }
}

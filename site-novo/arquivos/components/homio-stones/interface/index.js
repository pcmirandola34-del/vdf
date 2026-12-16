// Homio Stones: liga e desliga o sistema de interface da landing
//
// Usado pela pages/HomioStonesPage.tsx. Cada arquivo desta pasta é um
// comportamento; a ordem importa (ver nucleo.js).

import nucleo from './nucleo.js';
import fisica from './fisica.js';
import rolagem from './rolagem.js';
import navegacao from './navegacao.js';
import cena from './cena.js';
import bundle from './bundle.js';
import adaptacao from './adaptacao.js';
import vitrine from './vitrine.js';
import descanso from './descanso.js';
import duvidas from './duvidas.js';
import revelar from './revelar.js';

const PARTES = [fisica, rolagem, navegacao, cena, bundle, adaptacao, vitrine, descanso, duvidas, revelar];

/**
 * Liga tudo dentro da landing.
 *
 * Um erro daqui nunca derruba a página: ele é relatado (a captura de erro do site
 * o recebe), a classe "js" sai, e a landing fica inteira e parada, com os links
 * funcionando pelo navegador.
 *
 * @param {HTMLElement} raiz a caixa da landing (.homio-stones)
 * @returns {{ irPara: (el: Element) => void, desligar: () => void }}
 */
export function ligar(raiz) {
  let H = null;

  try {
    H = nucleo(raiz);
    PARTES.forEach((parte) => parte(H));

    // Chegou por um link com #seção: rola até lá depois da entrada do topo
    const ancora = H.porId(window.location.hash);
    if (ancora && ancora.matches('section')) {
      H.depois(() => H.irPara(ancora), H.midia.reduzir.matches ? 0 : 900);
    }

    return { irPara: (el) => H.irPara(el), desligar: () => H.desligar() };
  } catch (erro) {
    if (window.reportError) window.reportError(erro);
    else console.error(erro);
    if (H) H.desligar();
    raiz.classList.remove('js');
    return { irPara: (el) => el.scrollIntoView({ block: 'start' }), desligar: () => {} };
  }
}

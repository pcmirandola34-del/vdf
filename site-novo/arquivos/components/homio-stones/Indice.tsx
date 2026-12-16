// Gerado do index.html do repositório vdf (scripts/site-novo/gerar.cjs).

import React from 'react';
import { useTextos } from '../../i18n';
import { HOMIO_STONES } from '../../i18n/homioStones';

/**
 * O índice da página: as âncoras da landing.
 *
 * Não é um segundo menu. Nasce na virada do topo para a Plataforma e, no
 * computador, acompanha a leitura logo abaixo do cabeçalho do site.
 */
const Indice: React.FC = () => {
  const t = useTextos(HOMIO_STONES).indice;

  return (
    <div className="indice">
      <a href="#topo" className="indice__nome" aria-label={t.voltarAoComeco}>{t.marca} <strong>{t.produto}</strong></a>
      <nav className="nav" id="menu" aria-label={t.rotulo}>
        <a href="#plataforma">{t.plataforma}</a>
        <a href="#resultados">{t.resultados}</a>
        <a href="#case">{t.case}</a>
        <a href="#duvidas">{t.duvidas}</a>
        {/* Traço que desliza até a aba da seção que está na tela (interface/navegacao.js) */}
        <span className="nav__indicador" aria-hidden="true" />
      </nav>
    </div>
  );
};

export default Indice;

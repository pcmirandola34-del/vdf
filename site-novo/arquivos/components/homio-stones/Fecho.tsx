// Gerado do index.html do repositório vdf (scripts/site-novo/gerar.cjs).

import React from 'react';
import { useTextos } from '../../i18n';
import { HOMIO_STONES } from '../../i18n/homioStones';

/** O que a empresa ganha com essa estrutura, em pílulas. */
const Fecho: React.FC = () => {
  const t = useTextos(HOMIO_STONES).fecho;

  return (
    <section className="secao secao--fecho" id="estrutura" aria-labelledby="estrutura-titulo">
      <div className="container">
        <div className="fecho" data-revelar="zoom">
          <h2 className="fecho__lead" id="estrutura-titulo">{t.titulo}</h2>
          <ul className="fecho__lista">
            <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.itens[0]}</li>
            <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.itens[1]}</li>
            <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.itens[2]}</li>
            <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.itens[3]}</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Fecho;

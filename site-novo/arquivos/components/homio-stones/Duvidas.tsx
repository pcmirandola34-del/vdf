// Gerado do index.html do repositório vdf (scripts/site-novo/gerar.cjs).

import React from 'react';
import { useTextos } from '../../i18n';
import { HOMIO_STONES } from '../../i18n/homioStones';

/** As dúvidas, em <details> do navegador: abrem e fecham também sem JavaScript. */
const Duvidas: React.FC = () => {
  const t = useTextos(HOMIO_STONES).duvidas;

  return (
    <section className="secao" id="duvidas" aria-labelledby="duvidas-titulo">
      <div className="container duvidas duvidas--centro">
        <div className="secao__topo" data-adaptar="">
          <h2 id="duvidas-titulo" data-revelar="desfoque">{t.titulo}</h2>
        </div>

        <div className="perguntas" data-adaptar="">
          <details className="pergunta" data-revelar="" open>
            <summary>{t.perguntas[0].p}</summary>
            <div className="pergunta__resposta">
              <p>{t.perguntas[0].r}</p>
            </div>
          </details>
          <details className="pergunta" data-revelar="">
            <summary>{t.perguntas[1].p}</summary>
            <div className="pergunta__resposta">
              <p>{t.perguntas[1].r}</p>
            </div>
          </details>
          <details className="pergunta" data-revelar="">
            <summary>{t.perguntas[2].p}</summary>
            <div className="pergunta__resposta">
              <p>{t.perguntas[2].r}</p>
            </div>
          </details>
          <details className="pergunta" data-revelar="">
            <summary>{t.perguntas[3].p}</summary>
            <div className="pergunta__resposta">
              <p>{t.perguntas[3].r}</p>
            </div>
          </details>
          <details className="pergunta" data-revelar="">
            <summary>{t.perguntas[4].p}</summary>
            <div className="pergunta__resposta">
              <p>{t.perguntas[4].r}</p>
            </div>
          </details>
          <details className="pergunta" data-revelar="">
            <summary>{t.perguntas[5].p}</summary>
            <div className="pergunta__resposta">
              <p>{t.perguntas[5].r}</p>
            </div>
          </details>
          <details className="pergunta" data-revelar="">
            <summary>{t.perguntas[6].p}</summary>
            <div className="pergunta__resposta">
              <p>{t.perguntas[6].r}</p>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
};

export default Duvidas;

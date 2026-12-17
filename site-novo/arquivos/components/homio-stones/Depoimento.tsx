// Gerado do index.html do repositório vdf (scripts/site-novo/gerar.cjs).

import React from 'react';
import { useTextos } from '../../i18n';
import { HOMIO_STONES } from '../../i18n/homioStones';

/**
 * O problema, na fala de um parceiro da Homio, e a solução, em três respostas.
 *
 * A fala é dele, palavra por palavra: não mudar o texto em português.
 */
const Depoimento: React.FC = () => {
  const t = useTextos(HOMIO_STONES).depoimento;

  return (
    <section className="secao ouvimos" id="depoimento" aria-labelledby="depoimento-titulo">
      <div className="container">
        <div className="secao__topo" data-adaptar="">
          <h2 id="depoimento-titulo" data-revelar="desfoque">{t.titulo1} <span className="ouvimos__fim">{t.titulo2} <span className="ouvimos__destaque">{t.titulo3}</span></span></h2>
        </div>

        <div className="ouvimos__lados" data-adaptar="">
          <figure className="depoimento" data-revelar="">
            <p className="tarja">{t.problema.tarja}</p>
            <svg className="depoimento__aspas" viewBox="0 0 64 48" aria-hidden="true"><path d="M0 48V28C0 11 9 2 26 0v10c-8 2-12 6-12 13h12v25zM36 48V28C36 11 45 2 62 0v10c-8 2-12 6-12 13h12v25z" /></svg>
            <blockquote className="depoimento__fala">
              <p>{t.problema.fala1} <strong>{t.problema.dor1}</strong>. <strong>{t.problema.dor2}</strong> {t.problema.fala2} <strong>{t.problema.dor3}</strong>{t.problema.fala3}</p>
            </blockquote>
            <figcaption className="depoimento__quem">
              <span className="depoimento__foto" aria-hidden="true">{t.problema.inicial}</span>
              <span className="depoimento__nome">{t.problema.nome}<span>{t.problema.papel}</span></span>
            </figcaption>
          </figure>

          <div className="respostas">
            <p className="tarja" data-revelar="">{t.solucao.tarja}</p>
            <ul className="respostas__lista" role="list">
              <li data-revelar="">
                <svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                <h3>{t.solucao.processo.titulo}</h3>
                <p>{t.solucao.processo.texto}</p>
              </li>
              <li data-revelar="">
                <svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                <h3>{t.solucao.operacao.titulo}</h3>
                <p>{t.solucao.operacao.texto}</p>
              </li>
              <li data-revelar="">
                <svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                <h3>{t.solucao.rotina.titulo}</h3>
                <p>{t.solucao.rotina.texto}</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Depoimento;

// Gerado do index.html do repositório vdf (scripts/site-novo/gerar.cjs).

import React from 'react';
import { useTextos } from '../../i18n';
import { HOMIO_STONES } from '../../i18n/homioStones';

/**
 * O case em três atos: desafio, solução e resultados.
 *
 * O cliente não é nomeado aqui.
 */
const Case: React.FC = () => {
  const t = useTextos(HOMIO_STONES).case;

  return (
    <section className="secao case cena-escura" id="case" aria-labelledby="case-titulo">
      <div className="container">
        <div className="secao__topo" data-adaptar="">
          <p className="tarja" data-revelar="">{t.tarja}</p>
          <h2 id="case-titulo" data-revelar="desfoque">{t.titulo}</h2>
        </div>

        {/* Desafio */}
        <div className="ato ato--lado">
          <div className="ato__texto" data-adaptar="">
            <h3 className="ato__nome" data-revelar="">{t.desafio.titulo}</h3>
            <p className="ato__frase" data-revelar="">{t.desafio.frase}</p>
            <p data-revelar="">{t.desafio.texto1}</p>
            <p data-revelar="">{t.desafio.texto2} <strong>{t.desafio.destaque}</strong>.</p>
          </div>
          <div className="patio" aria-hidden="true" data-revelar="zoom">
            <span className="patio__balao">{t.desafio.desenho.pergunta}</span>
            <div className="patio__depositos">
              <div className="deposito">
                <span className="deposito__chapas"><i className="laje" /><i className="laje laje--2" /><i className="laje laje--3" /><i className="laje laje--4" /></span>
                <b>{t.desafio.desenho.deposito1}</b><small>{t.desafio.desenho.sistemaA}</small>
              </div>
              <div className="deposito deposito--2">
                <span className="deposito__chapas"><i className="laje laje--4" /><i className="laje laje--3 vendida"><em>{t.desafio.desenho.vendida}</em></i><i className="laje" /><i className="laje laje--2" /></span>
                <b>{t.desafio.desenho.deposito2}</b><small>{t.desafio.desenho.sistemaB}</small>
              </div>
            </div>
          </div>
        </div>

        {/* Solução implementada */}
        <div className="ato">
          <div className="ato__texto" data-adaptar="">
            <h3 className="ato__nome" data-revelar="">{t.solucao.titulo}</h3>
            <p className="ato__frase" data-revelar="">{t.solucao.frase}</p>
          </div>

          <div className="rota" aria-hidden="true" data-revelar="">
            <div className="rota__origens"><span>{t.desafio.desenho.deposito1}</span><span>{t.desafio.desenho.deposito2}</span></div>
            <svg className="rota__liga rota__liga--deitada" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 24C55 24 45 50 100 50M0 76C55 76 45 50 100 50" /></svg>
            <svg className="rota__liga rota__liga--em-pe" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M25 0C25 55 50 45 50 100M75 0C75 55 50 45 50 100" /></svg>
            <span className="rota__catalogo">{t.solucao.desenho.catalogo}</span>
            <svg className="rota__liga rota__liga--deitada" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 50H100" /></svg>
            <svg className="rota__liga rota__ramo"><path d="M2 0V1200" /><path d="M2 0V48Q2 68 20 68H34" /></svg>
            <span className="rota__site">{t.solucao.desenho.site}</span>
          </div>

          <ul className="solucoes" role="list" data-adaptar="">
            <li className="solucao" data-revelar="">
              <svg className="rota__liga solucao__leque" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M100 0V20Q100 50 95 50H5Q0 50 0 80V100" /></svg>
              <svg className="rota__liga solucao__ramo" aria-hidden="true"><path d="M2 0V1200" /><path d="M2 0V48Q2 68 20 68H34" /></svg>
              <h4>{t.vitrine.titulo}</h4>
              <div className="solucao__arte s-vitrine" aria-hidden="true">
                <span className="s-filtros"><i>{t.vitrine.filtros[0]}</i><i>{t.vitrine.filtros[1]}</i><i>{t.vitrine.filtros[2]}</i></span>
                <span className="s-chapas"><i className="laje" /><i className="laje laje--2" /><i className="laje laje--3" /><i className="laje laje--4" /></span>
              </div>
              <p>{t.vitrine.texto}</p>
            </li>
            <li className="solucao" data-revelar="">
              <svg className="rota__liga solucao__leque" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M100 0V20Q100 50 85 50H15Q0 50 0 80V100" /></svg>
              <svg className="rota__liga solucao__ramo" aria-hidden="true"><path d="M2 0V1200" /><path d="M2 0V48Q2 68 20 68H34" /></svg>
              <h4>{t.reserva.titulo}</h4>
              <div className="solucao__arte s-reserva" aria-hidden="true">
                <span className="s-linha"><i className="laje laje--3" /><b>{t.reserva.bundles[0]}</b><em className="sim">{t.reserva.aprovado}</em></span>
                <span className="s-linha"><i className="laje" /><b>{t.reserva.bundles[1]}</b><em className="sim">{t.reserva.aprovado}</em></span>
                <span className="s-linha"><i className="laje laje--2" /><b>{t.reserva.bundles[2]}</b><em>{t.reserva.recusado}</em></span>
              </div>
              <p>{t.reserva.texto}</p>
            </li>
            <li className="solucao" data-revelar="">
              <svg className="rota__liga solucao__leque" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M100 0V20Q100 50 85 50H15Q0 50 0 80V100" /></svg>
              <svg className="rota__liga solucao__ramo" aria-hidden="true"><path d="M2 0V1200" /><path d="M2 0V48Q2 68 20 68H34" /></svg>
              <h4>{t.preco.titulo}</h4>
              <div className="solucao__arte s-preco" aria-hidden="true">
                <span className="s-faixa"><b>{t.preco.faixas[0]}</b><i /></span>
                <span className="s-faixa s-faixa--sua"><b>{t.preco.faixas[1]}</b><i /><em>{t.preco.deste}</em></span>
                <span className="s-faixa"><b>{t.preco.faixas[2]}</b><i /></span>
              </div>
              <p>{t.preco.texto}</p>
            </li>
            <li className="solucao" data-revelar="">
              <svg className="rota__liga solucao__leque" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M100 0V20Q100 50 95 50H5Q0 50 0 80V100" /></svg>
              <svg className="rota__liga solucao__ramo" aria-hidden="true"><path d="M2 0V1200" /><path d="M2 0V48Q2 68 20 68H34" /></svg>
              <h4>{t.ofertas.titulo}</h4>
              <div className="solucao__arte s-oferta" aria-hidden="true">
                <span className="s-carta">
                  <span className="s-carta__topo"><b>{t.ofertas.oferta}</b><i>{t.ofertas.portugues}</i><i>{t.ofertas.ingles}</i></span>
                  <span className="s-chapas"><i className="laje laje--4" /><i className="laje" /><i className="laje laje--3" /></span>
                  <span className="s-link"><svg viewBox="0 0 24 24"><path d="M10 14a4 4 0 0 0 5.7 0l3-3A4 4 0 0 0 13 5.3l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.7l1-1" /></svg>{t.ofertas.link}</span>
                </span>
              </div>
              <p>{t.ofertas.texto1} <span>{t.ofertas.email}</span>{t.ofertas.texto2}</p>
            </li>
          </ul>
        </div>

        {/* Resultados do case */}
        <div className="ato">
          <div className="ato__texto">
            <h3 className="ato__nome" data-revelar="">{t.resultados.titulo}</h3>
          </div>
          <dl className="case__numeros" data-adaptar="">
            <div className="numero numero--grande" data-revelar="">
              <dt>{t.resultados.chapas.texto}</dt>
              <dd><span className="numero__lajes" aria-hidden="true"><i className="laje" /><i className="laje laje--2" /><i className="laje laje--3" /><i className="laje laje--4" /></span><span className="numero__antes">{t.resultados.chapas.antes}</span> <span data-contar="">{t.resultados.chapas.numero}</span></dd>
            </div>
            <div className="numero" data-revelar="">
              <dt>{t.resultados.fotos.texto}</dt>
              <dd><span data-contar="">{t.resultados.fotos.numero}</span><span className="numero__barra" aria-hidden="true"><i style={{ '--parte': '97%' } as React.CSSProperties} /></span></dd>
            </div>
            <div className="numero" data-revelar="">
              <dt>{t.resultados.leituras.texto}</dt>
              <dd><span data-contar="">{t.resultados.leituras.numero}</span><span className="numero__barra" aria-hidden="true"><i style={{ '--parte': '98%' } as React.CSSProperties} /></span></dd>
            </div>
            <div className="numero" data-revelar="">
              <dt>{t.resultados.vendidas.texto}</dt>
              <dd><span className="numero__antes">{t.resultados.vendidas.antes}</span> <span data-contar="">{t.resultados.vendidas.numero}</span></dd>
            </div>
            <div className="numero" data-revelar="">
              <dt>{t.resultados.compradores.texto}</dt>
              <dd><span data-contar="">{t.resultados.compradores.numero}</span></dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Chamada para quem já decidiu antes do fim da página */}
      <div className="container">
        <div className="case__chamada" data-revelar="">
          <p>{t.chamada.texto}</p>
          <a href="#agendar" className="btn btn--primary">{t.chamada.botao}</a>
        </div>
      </div>
    </section>
  );
};

export default Case;

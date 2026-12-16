// Gerado do index.html do repositório vdf (scripts/site-novo/gerar.cjs).

import React from 'react';
import { useTextos } from '../../i18n';
import { HOMIO_STONES } from '../../i18n/homioStones';

/**
 * O topo: título, subtítulo, os dois botões e, no computador, o bundle em 3D.
 *
 * A pilha de chapas é enfeite, feita com CSS; a etiqueta dela é um exemplo.
 */
const Topo: React.FC = () => {
  const t = useTextos(HOMIO_STONES).topo;

  return (
    <section className="hero cena-escura" id="topo" aria-labelledby="hero-titulo">
      <div className="hero__fundo" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__texto">
          <p className="tarja">{t.tarja}</p>
          <h1 className="titulo" id="hero-titulo" data-adaptar="">
            <span className="titulo__linha">{t.titulo1}</span>{' '}
            <span className="titulo__linha">{t.titulo2}</span>
          </h1>
          <p className="hero__sub" data-adaptar="">{t.subtitulo}</p>
          <div className="hero__acoes" data-adaptar="">
            <a href="#agendar" className="btn btn--primary btn--grande">{t.botao}</a>
            <a href="#resultados" className="btn btn--contorno btn--grande">
              {t.botaoResultados}
              <svg className="btn__seta btn__seta--baixo" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
            </a>
          </div>
          <p className="hero__prova" data-adaptar="">{t.prova}</p>
        </div>

        <div className="bundle" aria-hidden="true">
          <span className="bundle__sombra" />
          <div className="bundle__flutua">
            <div className="bundle__pilha">
              <span className="chapa" style={{ '--i': 0 } as React.CSSProperties}><i className="chapa__face" /><i className="chapa__frente" /><i className="chapa__lado" /></span>
              <span className="chapa" style={{ '--i': 1 } as React.CSSProperties}><i className="chapa__face" /><i className="chapa__frente" /><i className="chapa__lado" /></span>
              <span className="chapa" style={{ '--i': 2 } as React.CSSProperties}><i className="chapa__face" /><i className="chapa__frente" /><i className="chapa__lado" /></span>
              <span className="chapa" style={{ '--i': 3 } as React.CSSProperties}><i className="chapa__face" /><i className="chapa__frente" /><i className="chapa__lado" /></span>
              <span className="chapa" style={{ '--i': 4 } as React.CSSProperties}><i className="chapa__face" /><i className="chapa__frente" /><i className="chapa__lado" /></span>
              <span className="chapa" style={{ '--i': 5 } as React.CSSProperties}><i className="chapa__face" /><i className="chapa__frente" /><i className="chapa__lado" /></span>
              <span className="chapa chapa--topo" style={{ '--i': 6 } as React.CSSProperties}><i className="chapa__face" /><i className="chapa__frente" /><i className="chapa__lado" /></span>
            </div>
          </div>
          <div className="bundle__etiqueta">
            <p className="bundle__codigo">{t.etiqueta.codigo}</p>
            <p className="bundle__detalhe">{t.etiqueta.detalhe}</p>
            <p className="bundle__estado">{t.etiqueta.estado}</p>
            <p className="bundle__origem">{t.etiqueta.origem}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Topo;

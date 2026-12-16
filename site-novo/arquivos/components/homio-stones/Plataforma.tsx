// Gerado do index.html do repositório vdf (scripts/site-novo/gerar.cjs).

import React from 'react';
import { useTextos } from '../../i18n';
import { HOMIO_STONES } from '../../i18n/homioStones';

/**
 * A plataforma em quatro frentes, com um desenho ao lado de cada uma, e o fecho em pílulas.
 *
 * Os desenhos são enfeite (aria-hidden): não trazem dado real.
 */
const Plataforma: React.FC = () => {
  const t = useTextos(HOMIO_STONES).plataforma;

  return (
    <section className="secao plataforma" id="plataforma" aria-labelledby="plataforma-titulo">
      <div className="container">
        <div className="secao__topo" data-adaptar="">
          <p className="tarja" data-revelar="">{t.tarja}</p>
          <h2 id="plataforma-titulo" data-revelar="desfoque">{t.titulo}</h2>
          <p className="secao__intro" data-revelar="">{t.intro}</p>
        </div>

        {/* O caminho que a frase de abertura descreve */}
        <div className="jornada" aria-hidden="true" data-revelar="">
          <span>{t.jornada.comeco}</span><i /><span>{t.jornada.fim}</span>
        </div>

        <ol className="frentes" data-adaptar="">
          {/* 01 · O histórico de cada cliente */}
          <li className="frente" data-revelar="">
            <span className="frente__n" aria-hidden="true">01</span>
            <div className="frente__texto">
              <p className="tarja">{t.relacionamento.tarja}</p>
              <h3>{t.relacionamento.titulo}</h3>
              <p className="frente__lead">{t.relacionamento.texto1} <strong>{t.relacionamento.destaque}</strong> {t.relacionamento.texto2}</p>
              <ul className="frente__lista">
                <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.relacionamento.itens[0]}</li>
                <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.relacionamento.itens[1]}</li>
                <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.relacionamento.itens[2]}</li>
                <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.relacionamento.itens[3]}</li>
              </ul>
            </div>
            <div className="frente__arte" aria-hidden="true">
              <div className="arte arte--historico">
                <div className="arte__barra"><span className="arte__pontos"><i /><i /><i /></span><span className="arte__titulo">{t.relacionamento.desenho.titulo}</span></div>
                <div className="arte__corpo">
                  <ul className="linha">
                    <li style={{ '--k': 0 } as React.CSSProperties}><span className="linha__ponto" /><b>{t.relacionamento.desenho.conversa}</b><span className="esq" style={{ '--w': '86%' } as React.CSSProperties} /></li>
                    <li style={{ '--k': 1 } as React.CSSProperties}><span className="linha__ponto" /><b>{t.relacionamento.desenho.cotacao}</b><span className="esq" style={{ '--w': '62%' } as React.CSSProperties} /></li>
                    <li style={{ '--k': 2 } as React.CSSProperties}><span className="linha__ponto" /><b>{t.relacionamento.desenho.compra}</b><span className="esq" style={{ '--w': '74%' } as React.CSSProperties} /></li>
                  </ul>
                  <div className="arte__aviso">
                    <svg viewBox="0 0 24 24"><path d="M20 11a8 8 0 1 0-2.3 5.7" /><path d="M20 5v6h-6" /></svg>
                    <span>{t.relacionamento.desenho.aviso}</span>
                    <em>{t.relacionamento.desenho.acao}</em>
                  </div>
                </div>
              </div>
            </div>
          </li>

          {/* 02 · Agentes de IA */}
          <li className="frente" data-revelar="">
            <span className="frente__n" aria-hidden="true">02</span>
            <div className="frente__texto">
              <p className="tarja">{t.atendimento.tarja}</p>
              <h3>{t.atendimento.titulo}</h3>
              <p className="frente__lead">{t.atendimento.texto} <strong>{t.atendimento.destaque}</strong>:</p>
              <ul className="frente__lista">
                <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.atendimento.itens[0]}</li>
                <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.atendimento.itens[1]}</li>
                <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.atendimento.itens[2]}</li>
              </ul>
            </div>
            <div className="frente__arte" aria-hidden="true">
              <div className="arte arte--ia">
                <div className="arte__barra"><span className="arte__pontos"><i /><i /><i /></span><span className="arte__titulo">{t.atendimento.desenho.titulo}</span><span className="arte__estado">{t.atendimento.desenho.estado}</span></div>
                <div className="arte__corpo">
                  <ul className="fusos">
                    <li style={{ '--k': 0 } as React.CSSProperties}><b>{t.atendimento.desenho.brasil}</b><span>{t.atendimento.desenho.horaBrasil}</span></li>
                    <li style={{ '--k': 1 } as React.CSSProperties}><b>{t.atendimento.desenho.eua}</b><span>{t.atendimento.desenho.horaEua}</span></li>
                    <li style={{ '--k': 2 } as React.CSSProperties}><b>{t.atendimento.desenho.europa}</b><span>{t.atendimento.desenho.horaEuropa}</span></li>
                  </ul>
                  <ol className="fluxo">
                    <li style={{ '--k': 0 } as React.CSSProperties}><span className="fluxo__no" />{t.atendimento.desenho.nova}</li>
                    <li style={{ '--k': 1 } as React.CSSProperties}><span className="fluxo__no" />{t.atendimento.desenho.qualificada}</li>
                    <li style={{ '--k': 2 } as React.CSSProperties}><span className="fluxo__no" />{t.atendimento.desenho.equipe}</li>
                  </ol>
                </div>
              </div>
            </div>
          </li>

          {/* 03 · Gestão */}
          <li className="frente" data-revelar="">
            <span className="frente__n" aria-hidden="true">03</span>
            <div className="frente__texto">
              <p className="tarja">{t.gestao.tarja}</p>
              <h3>{t.gestao.titulo}</h3>
              <p className="frente__lead">{t.gestao.texto1} <strong>{t.gestao.destaque1}</strong> {t.gestao.texto2}</p>
              <ul className="chips">
                <li>{t.gestao.itens[0]}</li>
                <li>{t.gestao.itens[1]}</li>
                <li>{t.gestao.itens[2]}</li>
                <li>{t.gestao.itens[3]}</li>
                <li>{t.gestao.itens[4]}</li>
              </ul>
              <p className="frente__lead">{t.gestao.texto3} <strong>{t.gestao.destaque2}</strong>{t.gestao.texto4}</p>
            </div>
            <div className="frente__arte" aria-hidden="true">
              <div className="arte arte--gestao">
                <div className="arte__barra"><span className="arte__pontos"><i /><i /><i /></span><span className="arte__titulo">{t.gestao.desenho.titulo}</span></div>
                <div className="arte__corpo">
                  <div className="abas"><span className="abas__ativa">{t.gestao.desenho.vendedor}</span><span>{t.gestao.desenho.carteira}</span><span>{t.gestao.desenho.mercado}</span></div>
                  <div className="grafico">
                    <span style={{ '--h': '34%', '--k': 0 } as React.CSSProperties} />
                    <span style={{ '--h': '48%', '--k': 1 } as React.CSSProperties} />
                    <span style={{ '--h': '42%', '--k': 2 } as React.CSSProperties} />
                    <span style={{ '--h': '62%', '--k': 3 } as React.CSSProperties} />
                    <span style={{ '--h': '56%', '--k': 4 } as React.CSSProperties} />
                    <span style={{ '--h': '78%', '--k': 5 } as React.CSSProperties} />
                    <span style={{ '--h': '92%', '--k': 6 } as React.CSSProperties} />
                    <svg className="grafico__linha" viewBox="0 0 100 40" preserveAspectRatio="none"><polyline points="7,30 21,24 36,26 50,16 64,18 79,9 93,4" /></svg>
                  </div>
                  <div className="legenda"><span className="legenda__barra">{t.gestao.itens[1]}</span><span className="legenda__linha">{t.gestao.itens[0]}</span></div>
                </div>
              </div>
            </div>
          </li>

          {/* 04 · Catálogo */}
          <li className="frente" data-revelar="">
            <span className="frente__n" aria-hidden="true">04</span>
            <div className="frente__texto">
              <p className="tarja">{t.catalogo.tarja}</p>
              <h3>{t.catalogo.titulo}</h3>
              <p className="frente__lead">{t.catalogo.texto} <strong>{t.catalogo.destaque}</strong>.</p>
              <p className="frente__nota"><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.catalogo.nota}</p>
            </div>
            <div className="frente__arte" aria-hidden="true">
              <div className="arte arte--catalogo">
                <div className="arte__barra"><span className="arte__pontos"><i /><i /><i /></span><span className="arte__titulo">{t.catalogo.desenho.titulo}</span><span className="arte__estado">{t.catalogo.desenho.estado}</span></div>
                <div className="arte__corpo">
                  <ul className="pedras">
                    <li className="pedras__novo" style={{ '--k': 0 } as React.CSSProperties}>
                      <span className="pedra" style={{ '--x': '14%', '--y': '34%' } as React.CSSProperties}><em>{t.catalogo.desenho.novo}</em></span>
                      <span className="esq" style={{ '--w': '80%' } as React.CSSProperties} /><span className="esq" style={{ '--w': '52%' } as React.CSSProperties} />
                      <span className="reserva"><span>{t.catalogo.desenho.reservar}</span><span>{t.catalogo.desenho.reservado}</span></span>
                    </li>
                    <li style={{ '--k': 1 } as React.CSSProperties}>
                      <span className="pedra" style={{ '--x': '68%', '--y': '72%' } as React.CSSProperties} />
                      <span className="esq" style={{ '--w': '70%' } as React.CSSProperties} /><span className="esq" style={{ '--w': '46%' } as React.CSSProperties} />
                      <span className="reserva"><span>{t.catalogo.desenho.reservar}</span></span>
                    </li>
                    <li style={{ '--k': 2 } as React.CSSProperties}>
                      <span className="pedra" style={{ '--x': '42%', '--y': '6%' } as React.CSSProperties} />
                      <span className="esq" style={{ '--w': '84%' } as React.CSSProperties} /><span className="esq" style={{ '--w': '58%' } as React.CSSProperties} />
                      <span className="reserva"><span>{t.catalogo.desenho.reservar}</span></span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </li>
        </ol>

        {/* O sexto parágrafo: o que a empresa ganha, em pílulas */}
        <div className="fecho" data-revelar="zoom">
          <p className="fecho__lead">{t.fecho.titulo}</p>
          <ul className="fecho__lista">
            <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.fecho.itens[0]}</li>
            <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.fecho.itens[1]}</li>
            <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.fecho.itens[2]}</li>
            <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.fecho.itens[3]}</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Plataforma;

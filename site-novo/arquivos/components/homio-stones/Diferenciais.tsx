// Gerado do index.html do repositório vdf (scripts/site-novo/gerar.cjs).

import React from 'react';
import { useTextos } from '../../i18n';
import { HOMIO_STONES } from '../../i18n/homioStones';

/**
 * Os diferenciais, numa faixa escura: o que é feito para rochas, as integrações e a operação.
 *
 * Os desenhos são enfeite (aria-hidden). O "+40" conta do zero ao aparecer.
 */
const Diferenciais: React.FC = () => {
  const t = useTextos(HOMIO_STONES).diferenciais;

  return (
    <section className="secao diferenciais cena-escura" id="diferenciais" aria-labelledby="diferenciais-titulo">
      <div className="container">
        <div className="secao__topo" data-adaptar="">
          <h2 id="diferenciais-titulo" data-revelar="desfoque">{t.titulo}</h2>
          <p className="diferenciais__frase" data-revelar="">{t.frase}</p>
        </div>

        {/* O que é feito para rochas, com a frase do catálogo em destaque ao lado */}
        <div className="difs difs--lado">
          <div className="dif-aberto" data-adaptar="">
            <h3 className="diferenciais__frase" data-revelar="">{t.rochas.titulo}</h3>
            <p data-revelar="">{t.rochas.texto}</p>
            <ul className="frente__lista" role="list" data-revelar="">
              <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.rochas.itens[0]}</li>
              <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.rochas.itens[1]}</li>
              <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.rochas.itens[2]}</li>
              <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.rochas.itens[3]}</li>
            </ul>
          </div>

          {/* A chapa vendida no estoque aparece vendida no catálogo, no mesmo instante */}
          <div className="dif dif--roxo" data-revelar="zoom">
            <div className="espelho" aria-hidden="true">
              <div className="espelho__lado">
                <span className="espelho__chapas"><i className="laje laje--4" /><i className="laje"><em>{t.unico.desenho.vendida}</em></i><i className="laje laje--3" /><i className="laje laje--2" /></span>
                <b>{t.unico.desenho.estoque}</b>
              </div>
              <svg className="pontilhado" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 50H100" /></svg>
              <div className="espelho__lado">
                <span className="espelho__chapas"><i className="laje laje--4" /><i className="laje"><em>{t.unico.desenho.vendida}</em></i><i className="laje laje--3" /><i className="laje laje--2" /></span>
                <b>{t.unico.desenho.catalogo}</b>
              </div>
            </div>
            <p className="diferenciais__frase">{t.unico.frase}</p>
          </div>
        </div>

        {/* As integrações */}
        <div className="difs difs--par" data-adaptar="">
          <div className="dif" data-revelar="">
            <div className="dif__sinal sistemas" aria-hidden="true">
              <div className="sistemas__origens"><span>{t.sistemas.desenho.mobgran}</span><span>{t.sistemas.desenho.proprio}</span></div>
              <svg className="pontilhado" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 24C55 24 45 50 100 50M0 76C55 76 45 50 100 50" /></svg>
              <span className="sistemas__homio">{t.sistemas.desenho.homio}</span>
            </div>
            <h3>{t.sistemas.titulo}</h3>
            <p>{t.sistemas.texto}</p>
          </div>
          <div className="dif" data-revelar="">
            <p className="dif__sinal dif__numero" aria-hidden="true"><span data-contar="">{t.ferramentas.numero}</span></p>
            <h3>{t.ferramentas.titulo}</h3>
            <p>{t.ferramentas.texto1}</p>
            <ul className="chips" role="list">
              <li>{t.ferramentas.lista[0]}</li>
              <li>{t.ferramentas.lista[1]}</li>
              <li>{t.ferramentas.lista[2]}</li>
              <li>{t.ferramentas.lista[3]}</li>
              <li>{t.ferramentas.lista[4]}</li>
              <li>{t.ferramentas.lista[5]}</li>
              <li>{t.ferramentas.lista[6]}</li>
              <li>{t.ferramentas.lista[7]}</li>
            </ul>
            <p>{t.ferramentas.texto2}</p>
          </div>
        </div>

        {/* O dia a dia da operação: um cartão grande e quatro pequenos */}
        <div className="difs difs--grade" data-adaptar="">
          <div className="dif" data-revelar="">
            <svg className="dif__sinal desenho" viewBox="0 0 460 424" aria-hidden="true">
              <g className="d-sombra"><rect className="d-folha" x="22" y="8" width="416" height="262" rx="14" /></g>
              <circle className="d-linha" cx="42" cy="26" r="4" />
              <circle className="d-linha" cx="55" cy="26" r="4" />
              <circle className="d-linha" cx="68" cy="26" r="4" />
              <rect className="d-linha" x="98" y="22" width="150" height="8" rx="4" />
              <rect className="d-risco" x="22" y="44" width="416" height="1" />
              <g className="d-entra" style={{ '--k': 0 } as React.CSSProperties}><svg x="42" y="60" width="118" height="82" viewBox="30 20 300 208"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg><rect className="d-tinta" x="42" y="152" width="74" height="7" rx="3.5" /><rect className="d-linha" x="42" y="165" width="48" height="7" rx="3.5" /></g>
              <g className="d-entra" style={{ '--k': 1 } as React.CSSProperties}><svg x="170" y="60" width="118" height="82" viewBox="470 40 300 208"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg><rect className="d-tinta" x="170" y="152" width="86" height="7" rx="3.5" /><rect className="d-linha" x="170" y="165" width="48" height="7" rx="3.5" /></g>
              <g className="d-entra" style={{ '--k': 2 } as React.CSSProperties}><svg x="298" y="60" width="118" height="82" viewBox="560 330 300 208"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg><rect className="d-tinta" x="298" y="152" width="66" height="7" rx="3.5" /></g>
              <g className="d-entra" style={{ '--k': 2 } as React.CSSProperties}><svg x="42" y="188" width="118" height="68" viewBox="120 400 300 173"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg></g>
              <g className="d-entra" style={{ '--k': 3 } as React.CSSProperties}><svg x="170" y="188" width="118" height="68" viewBox="330 330 300 173"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg></g>
              <path className="d-coluna" d="M0 270h460v6a14 14 0 0 1-14 14H14a14 14 0 0 1-14-14z" />
              <g className="d-entra" style={{ '--k': 4 } as React.CSSProperties}><g className="d-sombra"><rect className="d-coluna" x="300" y="174" width="128" height="242" rx="22" /></g><rect className="d-tela" x="307" y="181" width="114" height="228" rx="16" /><svg x="318" y="198" width="92" height="78" viewBox="560 20 280 237"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg><rect className="d-tinta" x="318" y="288" width="64" height="7" rx="3.5" /><rect className="d-linha" x="318" y="301" width="42" height="7" rx="3.5" /><rect className="d-cor" x="318" y="324" width="92" height="30" rx="10" /><rect className="d-branca" x="341" y="335" width="46" height="7" rx="3.5" /><rect className="d-linha" x="346" y="394" width="36" height="4" rx="2" /></g>
              <g className="d-entra" style={{ '--k': 6 } as React.CSSProperties}><path className="d-cor" d="M40 308h54a12 12 0 0 1 12 12v12a12 12 0 0 1-12 12H42l-14 9v-33a12 12 0 0 1 12-12z" /><text className="d-texto d-texto--claro" x="67" y="332">{t.internacional.desenho.portugues}</text></g>
              <g className="d-entra" style={{ '--k': 9 } as React.CSSProperties}><path className="d-coluna" d="M164 324h74a12 12 0 0 1 12 12v33l-14-9h-72a12 12 0 0 1-12-12v-12a12 12 0 0 1 12-12z" /><text className="d-texto" x="201" y="348">{t.internacional.desenho.ingles}</text></g>
              <g className="d-entra" style={{ '--k': 12 } as React.CSSProperties}><path className="d-cor" d="M74 370h62a12 12 0 0 1 12 12v12a12 12 0 0 1-12 12H76l-14 9v-33a12 12 0 0 1 12-12z" /><text className="d-texto d-texto--claro" x="105" y="394">{t.internacional.desenho.espanhol}</text></g>
            </svg>
            <h3>{t.internacional.titulo}</h3>
            <p>{t.internacional.texto}</p>
          </div>

          {/* Sete fios, um por etapa da frase, entrando numa peça só */}
          <div className="dif" data-revelar="">
            <svg className="dif__sinal" viewBox="0 0 216 64" aria-hidden="true"><g className="pontilhado"><path d="M12 5C84 5 80 32 148 32M12 14C84 14 84 32 148 32M12 23C84 23 88 32 148 32M12 32H148M12 41C84 41 88 32 148 32M12 50C84 50 84 32 148 32M12 59C84 59 80 32 148 32" /></g><path className="d-tinta" d="M2 5a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0M2 14a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0M2 23a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0M2 32a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0M2 41a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0M2 50a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0M2 59a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0" /><rect className="dif__peca" x="152" y="8" width="62" height="48" rx="14" /><path className="dif__visto" d="M171 32.5l8 8 16-17" /></svg>
            <h3>{t.jornada.titulo}</h3>
            <p>{t.jornada.texto}</p>
          </div>
          <div className="dif" data-revelar="">
            <svg className="dif__sinal infinito" viewBox="0 0 132 64" aria-hidden="true"><path d="M66 32C54 14 44 8 33 8a24 24 0 0 0 0 48C44 56 54 50 66 32C78 14 88 8 99 8a24 24 0 0 1 0 48C88 56 78 50 66 32" /><path className="infinito__volta" pathLength="1" d="M66 32C54 14 44 8 33 8a24 24 0 0 0 0 48C44 56 54 50 66 32C78 14 88 8 99 8a24 24 0 0 1 0 48C88 56 78 50 66 32" /></svg>
            <h3>{t.escala.titulo}</h3>
            <p>{t.escala.texto}</p>
          </div>
          <div className="dif" data-revelar="">
            <div className="dif__sinal preco" aria-hidden="true"><i className="laje" /><b>{t.preco.moeda}</b></div>
            <p className="dif__frase">{t.preco.frase}</p>
          </div>
          <div className="dif" data-revelar="">
            <div className="dif__sinal degraus" aria-hidden="true"><i className="laje laje--3" /><i className="laje laje--4" /><i className="laje laje--2" /><i className="laje" /></div>
            <h3>{t.apoio.titulo}</h3>
            <p>{t.apoio.texto}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Diferenciais;

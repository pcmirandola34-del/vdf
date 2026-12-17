// Gerado do index.html do repositório vdf (scripts/site-novo/gerar.cjs).

import React from 'react';
import { useTextos } from '../../i18n';
import { HOMIO_STONES } from '../../i18n/homioStones';

/**
 * Quinze ferramentas num carrossel que passa de lado sozinho (interface/vitrine.js).
 *
 * Com o mouse em cima ele para, e as duas setas passam uma ficha por vez. Sem JavaScript, ou
 * com "reduzir movimento", é uma fileira que rola de lado.
 */
const Resultados: React.FC = () => {
  const t = useTextos(HOMIO_STONES).resultados;

  return (
    <section className="secao" id="resultados" aria-labelledby="resultados-titulo">
      <div className="container">
        <div className="secao__topo" data-adaptar="">
          <p className="tarja" data-revelar="">{t.tarja}</p>
          <h2 id="resultados-titulo" data-revelar="desfoque">{t.titulo}</h2>
        </div>
      </div>

      <div className="vitrine" data-revelar="">
        {/* tabindex: com o foco, a fileira para, e as setas do teclado passam as fichas */}
        <div className="fichas-janela" tabIndex={0} role="region" aria-label={t.rotulo}>
          <ul className="fichas" role="list">
            <li className="ficha">
              <svg className="desenho" viewBox="0 0 360 216" aria-hidden="true">
                <g className="d-sombra"><rect className="d-folha" x="54" y="32" width="252" height="200" rx="12" /></g>
                <circle className="d-linha" cx="70" cy="47" r="3.5" />
                <circle className="d-linha" cx="81" cy="47" r="3.5" />
                <circle className="d-linha" cx="92" cy="47" r="3.5" />
                <rect className="d-linha" x="118" y="43" width="124" height="8" rx="4" />
                <g className="d-entra" style={{ '--k': 0 } as React.CSSProperties}><svg x="72" y="66" width="68" height="50" viewBox="30 20 240 176"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg><rect className="d-tinta" x="72" y="124" width="44" height="6" rx="3" /><rect className="d-linha" x="72" y="135" width="30" height="6" rx="3" /></g>
                <g className="d-entra" style={{ '--k': 1 } as React.CSSProperties}><svg x="146" y="66" width="68" height="50" viewBox="470 40 240 176"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg><rect className="d-tinta" x="146" y="124" width="52" height="6" rx="3" /><rect className="d-linha" x="146" y="135" width="30" height="6" rx="3" /></g>
                <g className="d-entra" style={{ '--k': 2 } as React.CSSProperties}><svg x="220" y="66" width="68" height="50" viewBox="620 330 240 176"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg><rect className="d-tinta" x="220" y="124" width="44" height="6" rx="3" /><rect className="d-linha" x="220" y="135" width="30" height="6" rx="3" /></g>
                <g className="d-entra" style={{ '--k': 2 } as React.CSSProperties}><svg x="72" y="156" width="68" height="50" viewBox="120 360 240 176"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg></g>
                <g className="d-entra" style={{ '--k': 3 } as React.CSSProperties}><svg x="146" y="156" width="68" height="50" viewBox="330 330 240 176"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg></g>
                <g className="d-entra" style={{ '--k': 4 } as React.CSSProperties}><svg x="220" y="156" width="68" height="50" viewBox="560 20 240 176"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg></g>
                <rect className="d-fio d-traca" style={{ '--k': 3 } as React.CSSProperties} pathLength="1" x="140" y="60" width="80" height="84" rx="7" />
                <g className="d-entra" style={{ '--k': 5 } as React.CSSProperties}><path className="d-seta" d="M204 118l0 25 6.4-6 4.4 10 5-2.2-4.4-9.8 8.6-.6z" /></g>
              </svg>
              <h3>{t.fichas[0].titulo}</h3>
              <p className="ficha__texto">{t.fichas[0].texto}</p>
              <p className="ficha__ferramenta"><span>{t.ferramenta}</span> {t.fichas[0].nome}</p>
            </li>
            <li className="ficha">
              <svg className="desenho" viewBox="0 0 360 216" aria-hidden="true">
                <g className="d-sombra"><rect className="d-folha" x="26" y="38" width="158" height="140" rx="10" /></g>
                <rect className="d-tinta" x="42" y="54" width="58" height="6" rx="3" />
                <svg x="42" y="74" width="24" height="16" viewBox="80 60 160 107"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg>
                <rect className="d-linha" x="76" y="79" width="52" height="6" rx="3" />
                <circle className="d-ok" cx="166" cy="82" r="5" />
                <svg x="42" y="99" width="24" height="16" viewBox="250 170 160 107"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg>
                <rect className="d-linha" x="76" y="104" width="40" height="6" rx="3" />
                <circle className="d-cor" cx="166" cy="107" r="5" />
                <svg x="42" y="124" width="24" height="16" viewBox="420 280 160 107"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg>
                <rect className="d-linha" x="76" y="129" width="58" height="6" rx="3" />
                <circle className="d-ok" cx="166" cy="132" r="5" />
                <svg x="42" y="149" width="24" height="16" viewBox="590 390 160 107"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg>
                <rect className="d-linha" x="76" y="154" width="34" height="6" rx="3" />
                <circle className="d-linha" cx="166" cy="157" r="5" />
                <path className="d-fio d-traca" style={{ '--k': 1 } as React.CSSProperties} pathLength="1" d="M184 107C210 107 204 100 232 100" />
                <circle className="d-cor" cx="184" cy="107" r="4" />
                <g className="d-entra" style={{ '--k': 2 } as React.CSSProperties}><g className="d-sombra"><rect className="d-folha" x="232" y="46" width="104" height="124" rx="10" /></g><svg x="242" y="56" width="84" height="62" viewBox="470 40 300 221"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg><rect className="d-tinta" x="242" y="127" width="56" height="6" rx="3" /><rect className="d-suave" x="242" y="142" width="84" height="18" rx="9" /><rect className="d-cor" x="262" y="148" width="48" height="6" rx="3" /><circle className="d-cor" cx="252" cy="151" r="6" /><path className="d-branco" d="M249.48 151.3l1.92 2.04 3.36-3.96" /></g>
              </svg>
              <h3>{t.fichas[1].titulo}</h3>
              <p className="ficha__texto">{t.fichas[1].texto}</p>
              <p className="ficha__ferramenta"><span>{t.ferramenta}</span> {t.fichas[1].nome}</p>
            </li>
            <li className="ficha">
              <svg className="desenho" viewBox="0 0 360 216" aria-hidden="true">
                <g className="d-sombra"><rect className="d-folha" x="28" y="40" width="124" height="136" rx="10" /></g>
                <svg x="38" y="50" width="104" height="90" viewBox="470 40 330 286"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg>
                <rect className="d-tinta" x="38" y="150" width="62" height="6" rx="3" />
                <rect className="d-linha" x="38" y="162" width="38" height="6" rx="3" />
                <path className="d-fio d-traca d-fio--neutro" style={{ '--k': 0 } as React.CSSProperties} pathLength="1" d="M152 108C184 108 182 44 212 44" />
                <g className="d-entra" style={{ '--k': 1 } as React.CSSProperties}><g className="d-sombra"><path className="d-folha" d="M212 44l14-19h100a8 8 0 0 1 8 8v22a8 8 0 0 1-8 8h-100z" /></g><circle className="d-linha" cx="228" cy="44" r="3" /><text className="d-texto" x="240" y="50">{t.fichas[2].moedas[0]}</text><rect className="d-linha" x="284" y="41" width="40" height="6" rx="3" /></g>
                <path className="d-fio d-traca" style={{ '--k': 1 } as React.CSSProperties} pathLength="1" d="M152 108C184 108 182 108 212 108" />
                <g className="d-entra" style={{ '--k': 2 } as React.CSSProperties}><g className="d-sombra"><path className="d-cor" d="M212 108l14-19h100a8 8 0 0 1 8 8v22a8 8 0 0 1-8 8h-100z" /></g><circle className="d-branca" cx="228" cy="108" r="3" /><text className="d-texto d-texto--claro" x="240" y="114">{t.fichas[2].moedas[1]}</text><rect className="d-branca" x="284" y="105" width="34" height="6" rx="3" /></g>
                <path className="d-fio d-traca d-fio--neutro" style={{ '--k': 2 } as React.CSSProperties} pathLength="1" d="M152 108C184 108 182 172 212 172" />
                <g className="d-entra" style={{ '--k': 3 } as React.CSSProperties}><g className="d-sombra"><path className="d-folha" d="M212 172l14-19h100a8 8 0 0 1 8 8v22a8 8 0 0 1-8 8h-100z" /></g><circle className="d-linha" cx="228" cy="172" r="3" /><text className="d-texto" x="240" y="178">{t.fichas[2].moedas[2]}</text><rect className="d-linha" x="284" y="169" width="36" height="6" rx="3" /></g>
              </svg>
              <h3>{t.fichas[2].titulo}</h3>
              <p className="ficha__texto">{t.fichas[2].texto}</p>
              <p className="ficha__ferramenta"><span>{t.ferramenta}</span> {t.fichas[2].nome}</p>
            </li>

            <li className="ficha">
              <svg className="desenho" viewBox="0 0 360 216" aria-hidden="true">
                <path className="d-fio d-traca d-fio--neutro" style={{ '--k': 0 } as React.CSSProperties} pathLength="1" d="M158 108C214 108 220 40 272 40" />
                <path className="d-fio d-traca" style={{ '--k': 0.6 } as React.CSSProperties} pathLength="1" d="M158 108C214 108 220 86 272 86" />
                <path className="d-fio d-traca d-fio--neutro" style={{ '--k': 1.2 } as React.CSSProperties} pathLength="1" d="M158 108C214 108 220 132 272 132" />
                <path className="d-fio d-traca d-fio--neutro" style={{ '--k': 1.8 } as React.CSSProperties} pathLength="1" d="M158 108C214 108 220 178 272 178" />
                <g className="d-sombra"><rect className="d-folha" x="34" y="32" width="132" height="152" rx="10" /></g>
                <svg x="44" y="42" width="112" height="74" viewBox="90 330 360 238"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg>
                <rect className="d-tinta" x="44" y="126" width="74" height="6" rx="3" />
                <rect className="d-linha" x="44" y="139" width="50" height="6" rx="3" />
                <rect className="d-cor" x="44" y="154" width="70" height="20" rx="10" />
                <rect className="d-branca" x="56" y="161" width="46" height="6" rx="3" />
                <g className="d-entra" style={{ '--k': 1 } as React.CSSProperties}><g className="d-sombra"><rect className="d-folha" x="272" y="23" width="56" height="34" rx="8" /></g><path className="d-contorno" d="M286 32h28v16h-28zM286 33l14 9 14-9" /></g>
                <g className="d-entra" style={{ '--k': 2 } as React.CSSProperties}><g className="d-sombra"><rect className="d-folha" x="272" y="69" width="56" height="34" rx="8" /></g><path className="d-contorno d-contorno--cor" d="M286 78h28v16h-28zM286 79l14 9 14-9" /></g>
                <g className="d-entra" style={{ '--k': 3 } as React.CSSProperties}><g className="d-sombra"><rect className="d-folha" x="272" y="115" width="56" height="34" rx="8" /></g><path className="d-contorno" d="M286 124h28v16h-28zM286 125l14 9 14-9" /></g>
                <g className="d-entra" style={{ '--k': 4 } as React.CSSProperties}><g className="d-sombra"><rect className="d-folha" x="272" y="161" width="56" height="34" rx="8" /></g><path className="d-contorno" d="M286 170h28v16h-28zM286 171l14 9 14-9" /></g>
              </svg>
              <h3>{t.fichas[3].titulo}</h3>
              <p className="ficha__texto">{t.fichas[3].texto}</p>
              <p className="ficha__ferramenta"><span>{t.ferramenta}</span> {t.fichas[3].nome}</p>
            </li>
            <li className="ficha">
              <svg className="desenho" viewBox="0 0 360 216" aria-hidden="true">
                <rect className="d-coluna" x="24" y="30" width="72" height="172" rx="8" />
                <rect className="d-tinta" x="34" y="42" width="34" height="6" rx="3" />
                <rect className="d-coluna" x="104" y="30" width="72" height="172" rx="8" />
                <rect className="d-tinta" x="114" y="42" width="42" height="6" rx="3" />
                <rect className="d-coluna" x="184" y="30" width="72" height="172" rx="8" />
                <rect className="d-tinta" x="194" y="42" width="30" height="6" rx="3" />
                <rect className="d-coluna" x="264" y="30" width="72" height="172" rx="8" />
                <rect className="d-tinta" x="274" y="42" width="38" height="6" rx="3" />
                <g className="d-entra" style={{ '--k': 0 } as React.CSSProperties}><rect className="d-folha" x="30" y="58" width="60" height="38" rx="6" /><rect className="d-linha" x="38" y="68" width="36" height="6" rx="3" /><rect className="d-linha" x="38" y="80" width="22" height="6" rx="3" /></g>
                <g className="d-entra" style={{ '--k': 0.5 } as React.CSSProperties}><rect className="d-folha" x="30" y="102" width="60" height="38" rx="6" /><rect className="d-linha" x="38" y="112" width="28" height="6" rx="3" /><rect className="d-linha" x="38" y="124" width="22" height="6" rx="3" /></g>
                <g className="d-entra" style={{ '--k': 1 } as React.CSSProperties}><rect className="d-folha" x="30" y="146" width="60" height="38" rx="6" /><rect className="d-linha" x="38" y="156" width="40" height="6" rx="3" /><rect className="d-linha" x="38" y="168" width="22" height="6" rx="3" /></g>
                <g className="d-entra" style={{ '--k': 1.5 } as React.CSSProperties}><rect className="d-folha" x="110" y="58" width="60" height="38" rx="6" /><rect className="d-linha" x="118" y="68" width="30" height="6" rx="3" /><rect className="d-linha" x="118" y="80" width="22" height="6" rx="3" /></g>
                <g className="d-entra" style={{ '--k': 2 } as React.CSSProperties}><rect className="d-folha" x="110" y="102" width="60" height="38" rx="6" /><rect className="d-linha" x="118" y="112" width="38" height="6" rx="3" /><rect className="d-linha" x="118" y="124" width="22" height="6" rx="3" /></g>
                <g className="d-entra" style={{ '--k': 2.5 } as React.CSSProperties}><rect className="d-folha" x="190" y="58" width="60" height="38" rx="6" /><rect className="d-linha" x="198" y="68" width="32" height="6" rx="3" /><rect className="d-linha" x="198" y="80" width="22" height="6" rx="3" /></g>
                <rect className="d-vaga" x="110" y="146" width="60" height="38" rx="6" />
                <path className="d-fio d-traca" style={{ '--k': 3 } as React.CSSProperties} pathLength="1" d="M174 165H208a12 12 0 0 0 12-12V148" />
                <g className="d-entra" style={{ '--k': 4 } as React.CSSProperties}><path className="d-fio" d="M213 154l7-7 7 7" /></g>
                <g className="d-entra" style={{ '--k': 4 } as React.CSSProperties}><g className="d-sombra"><rect className="d-cor" x="190" y="102" width="60" height="38" rx="6" /></g><rect className="d-branca" x="198" y="112" width="38" height="6" rx="3" /><rect className="d-branca" x="198" y="124" width="24" height="6" rx="3" /></g>
                <g className="d-entra" style={{ '--k': 5 } as React.CSSProperties}><rect className="d-folha" x="270" y="58" width="60" height="38" rx="6" /><rect className="d-linha" x="278" y="74" width="24" height="6" rx="3" /><circle className="d-ok" cx="318" cy="77" r="7" /><path className="d-branco" d="M315.06 77.3l2.24 2.38 3.92-4.62" /></g>
              </svg>
              <h3>{t.fichas[4].titulo}</h3>
              <p className="ficha__texto">{t.fichas[4].texto}</p>
              <p className="ficha__ferramenta"><span>{t.ferramenta}</span> {t.fichas[4].nome}</p>
            </li>
            <li className="ficha">
              <svg className="desenho" viewBox="0 0 360 216" aria-hidden="true">
                <path className="d-fio d-traca d-fio--neutro" style={{ '--k': 0 } as React.CSSProperties} pathLength="1" d="M72 56C104 56 100 108 132 108" />
                <path className="d-fio d-traca" style={{ '--k': 1 } as React.CSSProperties} pathLength="1" d="M72 108C104 108 100 108 132 108" />
                <path className="d-fio d-traca d-fio--neutro" style={{ '--k': 2 } as React.CSSProperties} pathLength="1" d="M72 160C104 160 100 108 132 108" />
                <g className="d-entra" style={{ '--k': 0 } as React.CSSProperties}><g className="d-sombra"><circle className="d-folha" cx="52" cy="56" r="21" /></g><path className="d-contorno" d="M42 49h20v14h-20zM42 50l10 7 10-7" /></g>
                <g className="d-entra" style={{ '--k': 0.5 } as React.CSSProperties}><g className="d-sombra"><circle className="d-folha" cx="52" cy="108" r="21" /></g><path className="d-contorno d-contorno--cor" d="M42 100h20v13h-11l-5 5v-5h-4z" /></g>
                <g className="d-entra" style={{ '--k': 1 } as React.CSSProperties}><g className="d-sombra"><circle className="d-folha" cx="52" cy="160" r="21" /></g><path className="d-contorno" d="M45 151l5-1 3 6-3 3c1.5 3 3 4.5 6 6l3-3 6 3-1 5c-11 1-20-8-19-19z" /></g>
                <g className="d-sombra"><rect className="d-folha" x="132" y="26" width="196" height="170" rx="12" /></g>
                <g><circle className="d-folha" cx="154" cy="48" r="0.01" /><circle className="d-tinta" cx="154" cy="48" r="0" /><path className="d-tinta" d="M153.99 48.01a0.01 0 0 0 1 0.01 0z" /></g>
                <circle className="d-suave" cx="154" cy="47" r="10" />
                <rect className="d-tinta" x="172" y="44" width="64" height="6" rx="3" />
                <rect className="d-risco" x="132" y="66" width="196" height="1" />
                <g className="d-entra" style={{ '--k': 2 } as React.CSSProperties}><rect className="d-coluna" x="146" y="78" width="108" height="30" rx="9" /><rect className="d-linha" x="158" y="86" width="80" height="6" rx="3" /><rect className="d-linha" x="158" y="96" width="50" height="6" rx="3" /></g>
                <g className="d-entra" style={{ '--k': 3 } as React.CSSProperties}><rect className="d-cor" x="206" y="116" width="108" height="30" rx="9" /><rect className="d-branca" x="218" y="124" width="82" height="6" rx="3" /><rect className="d-branca" x="218" y="134" width="56" height="6" rx="3" /></g>
                <g className="d-entra" style={{ '--k': 4 } as React.CSSProperties}><rect className="d-coluna" x="146" y="154" width="86" height="24" rx="9" /><rect className="d-linha" x="158" y="163" width="58" height="6" rx="3" /></g>
              </svg>
              <h3>{t.fichas[5].titulo}</h3>
              <p className="ficha__texto">{t.fichas[5].texto}</p>
              <p className="ficha__ferramenta"><span>{t.ferramenta}</span> {t.fichas[5].nome}</p>
            </li>

            <li className="ficha">
              <svg className="desenho" viewBox="0 0 360 216" aria-hidden="true">
                <path className="d-fio d-traca d-fio--neutro" style={{ '--k': 1 } as React.CSSProperties} pathLength="1" d="M66 88C66 128 110 152 150 152" />
                <path className="d-fio d-traca" style={{ '--k': 1.5 } as React.CSSProperties} pathLength="1" d="M180 82L180 122" />
                <path className="d-fio d-traca d-fio--neutro" style={{ '--k': 2 } as React.CSSProperties} pathLength="1" d="M294 88C294 128 250 152 210 152" />
                <g className="d-entra" style={{ '--k': 0 } as React.CSSProperties}><g className="d-sombra"><circle className="d-folha" cx="66" cy="58" r="27" /></g><path className="d-contorno" transform="rotate(0 66 58)" d="M66 36v4" /><path className="d-contorno" transform="rotate(90 66 58)" d="M66 36v4" /><path className="d-contorno" transform="rotate(180 66 58)" d="M66 36v4" /><path className="d-contorno" transform="rotate(270 66 58)" d="M66 36v4" /><path className="d-contorno" d="M66 58l-11 0M66 58l0 -17" /></g>
                <g className="d-entra" style={{ '--k': 1 } as React.CSSProperties}><g className="d-sombra"><circle className="d-cor" cx="180" cy="52" r="27" /></g><path className="d-branco" transform="rotate(0 180 52)" d="M180 30v4" /><path className="d-branco" transform="rotate(90 180 52)" d="M180 30v4" /><path className="d-branco" transform="rotate(180 180 52)" d="M180 30v4" /><path className="d-branco" transform="rotate(270 180 52)" d="M180 30v4" /><path className="d-branco" d="M180 52l-9 6M180 52l0 -17" /></g>
                <g className="d-entra" style={{ '--k': 2 } as React.CSSProperties}><g className="d-sombra"><circle className="d-folha" cx="294" cy="58" r="27" /></g><path className="d-contorno" transform="rotate(0 294 58)" d="M294 36v4" /><path className="d-contorno" transform="rotate(90 294 58)" d="M294 36v4" /><path className="d-contorno" transform="rotate(180 294 58)" d="M294 36v4" /><path className="d-contorno" transform="rotate(270 294 58)" d="M294 36v4" /><path className="d-contorno" d="M294 58l6 -10M294 58l0 -17" /></g>
                <g className="d-entra" style={{ '--k': 3 } as React.CSSProperties}><g className="d-sombra"><path className="d-folha" d="M160 122h40a12 12 0 0 1 12 12v34a12 12 0 0 1-12 12h-22l-14 13v-13h-4a12 12 0 0 1-12-12v-34a12 12 0 0 1 12-12z" /></g><path className="d-cor" d="M180 132c1.8 11 8 17 19 19-11 2-17.2 8-19 19-1.8-11-8-17-19-19 11-2 17.2-8 19-19z" /></g>
              </svg>
              <h3>{t.fichas[6].titulo}</h3>
              <p className="ficha__texto">{t.fichas[6].texto}</p>
              <p className="ficha__ferramenta"><span>{t.ferramenta}</span> {t.fichas[6].nome}</p>
            </li>
            <li className="ficha">
              <svg className="desenho" viewBox="0 0 360 216" aria-hidden="true">
                <path className="d-fio d-traca" style={{ '--k': 0 } as React.CSSProperties} pathLength="1" d="M96 108H136" />
                <path className="d-fio d-traca d-fio--neutro" style={{ '--k': 1 } as React.CSSProperties} pathLength="1" d="M200 108C226 108 222 50 250 50" />
                <path className="d-fio d-traca" style={{ '--k': 1 } as React.CSSProperties} pathLength="1" d="M200 108H250" />
                <path className="d-fio d-traca d-fio--neutro" style={{ '--k': 1 } as React.CSSProperties} pathLength="1" d="M200 108C226 108 222 166 250 166" />
                <g className="d-entra" style={{ '--k': 0 } as React.CSSProperties}><g className="d-sombra"><rect className="d-folha" x="28" y="88" width="68" height="40" rx="9" /></g><rect className="d-tinta" x="40" y="100" width="38" height="6" rx="3" /><rect className="d-linha" x="40" y="112" width="26" height="6" rx="3" /></g>
                <g className="d-entra" style={{ '--k': 1 } as React.CSSProperties}><g className="d-sombra"><rect className="d-cor" x="145" y="85" width="46" height="46" rx="9" transform="rotate(45 168 108)" /></g><path className="d-branco" d="M170.5 94l-11 16h9l-2.5 12 11-16h-9z" /></g>
                <g className="d-entra" style={{ '--k': 2 } as React.CSSProperties}><g className="d-sombra"><rect className="d-folha" x="250" y="30" width="84" height="40" rx="9" /></g><circle className="d-ok" cx="268" cy="50" r="8" /><path className="d-branco" d="M264.64 50.3l2.56 2.72 4.48-5.28" /><rect className="d-tinta" x="284" y="42" width="36" height="6" rx="3" /><rect className="d-linha" x="284" y="54" width="24" height="6" rx="3" /></g>
                <g className="d-entra" style={{ '--k': 3 } as React.CSSProperties}><g className="d-sombra"><rect className="d-folha" x="250" y="88" width="84" height="40" rx="9" /></g><circle className="d-cor" cx="268" cy="108" r="8" /><path className="d-branco" d="M264.64 108.3l2.56 2.72 4.48-5.28" /><rect className="d-tinta" x="284" y="100" width="36" height="6" rx="3" /><rect className="d-linha" x="284" y="112" width="24" height="6" rx="3" /></g>
                <g className="d-entra" style={{ '--k': 4 } as React.CSSProperties}><g className="d-sombra"><rect className="d-folha" x="250" y="146" width="84" height="40" rx="9" /></g><circle className="d-ok" cx="268" cy="166" r="8" /><path className="d-branco" d="M264.64 166.3l2.56 2.72 4.48-5.28" /><rect className="d-tinta" x="284" y="158" width="36" height="6" rx="3" /><rect className="d-linha" x="284" y="170" width="24" height="6" rx="3" /></g>
              </svg>
              <h3>{t.fichas[7].titulo}</h3>
              <p className="ficha__texto">{t.fichas[7].texto}</p>
              <p className="ficha__ferramenta"><span>{t.ferramenta}</span> {t.fichas[7].nome}</p>
            </li>
            <li className="ficha">
              <svg className="desenho" viewBox="0 0 360 216" aria-hidden="true">
                <g className="d-sombra"><rect className="d-folha" x="34" y="26" width="292" height="164" rx="12" /></g>
                <rect className="d-linha" x="50" y="42" width="40" height="6" rx="3" />
                <rect className="d-tinta" x="50" y="54" width="58" height="11" rx="4" />
                <rect className="d-linha" x="142" y="42" width="40" height="6" rx="3" />
                <rect className="d-cor" x="142" y="54" width="64" height="11" rx="4" />
                <rect className="d-linha" x="234" y="42" width="40" height="6" rx="3" />
                <rect className="d-tinta" x="234" y="54" width="50" height="11" rx="4" />
                <rect className="d-risco" x="50" y="78" width="260" height="1" />
                <rect className="d-linha d-cresce" style={{ '--k': 0 } as React.CSSProperties} x="52" y="148" width="20" height="30" rx="3" />
                <rect className="d-linha d-cresce" style={{ '--k': 0.6 } as React.CSSProperties} x="85" y="136" width="20" height="42" rx="3" />
                <rect className="d-linha d-cresce" style={{ '--k': 1.2 } as React.CSSProperties} x="118" y="142" width="20" height="36" rx="3" />
                <rect className="d-linha d-cresce" style={{ '--k': 1.8 } as React.CSSProperties} x="151" y="126" width="20" height="52" rx="3" />
                <rect className="d-linha d-cresce" style={{ '--k': 2.4 } as React.CSSProperties} x="184" y="132" width="20" height="46" rx="3" />
                <rect className="d-linha d-cresce" style={{ '--k': 3 } as React.CSSProperties} x="217" y="118" width="20" height="60" rx="3" />
                <rect className="d-linha d-cresce" style={{ '--k': 3.6 } as React.CSSProperties} x="250" y="106" width="20" height="72" rx="3" />
                <rect className="d-cor d-cresce" style={{ '--k': 4.2 } as React.CSSProperties} x="283" y="94" width="20" height="84" rx="3" />
                <path className="d-fio d-traca d-fio--tinta" style={{ '--k': 4 } as React.CSSProperties} pathLength="1" d="M62 138L95 124 128 130 161 112 194 118 227 102 260 92 293 80" />
                <circle className="d-tinta" cx="293" cy="80" r="5" />
              </svg>
              <h3>{t.fichas[8].titulo}</h3>
              <p className="ficha__texto">{t.fichas[8].texto}</p>
              <p className="ficha__ferramenta"><span>{t.ferramenta}</span> {t.fichas[8].nome}</p>
            </li>

            <li className="ficha">
              <svg className="desenho" viewBox="0 0 360 216" aria-hidden="true">
                <rect className="d-coluna" x="86" y="22" width="188" height="60" rx="10" />
                <rect className="d-folha d-fundo2" x="74" y="34" width="212" height="60" rx="10" />
                <g className="d-sombra"><rect className="d-folha" x="60" y="48" width="240" height="150" rx="12" /></g>
                <circle className="d-suave" cx="88" cy="78" r="17" />
                <circle className="d-cor" cx="88" cy="73" r="5.5" />
                <path className="d-cor" d="M78 88a10 8.5 0 0 1 20 0z" />
                <rect className="d-tinta" x="116" y="69" width="84" height="6" rx="3" />
                <rect className="d-linha" x="116" y="82" width="56" height="6" rx="3" />
                <g className="d-entra" style={{ '--k': 1 } as React.CSSProperties}><rect className="d-suave" x="220" y="66" width="64" height="22" rx="11" /><rect className="d-cor" x="234" y="74" width="36" height="6" rx="3" /></g>
                <rect className="d-risco" x="76" y="108" width="208" height="1" />
                <path className="d-contorno" d="M88 124V182" />
                <g className="d-entra" style={{ '--k': 1 } as React.CSSProperties}><circle className="d-cor" cx="88" cy="126" r="5" /><rect className="d-tinta" x="106" y="123" width="92" height="6" rx="3" /><rect className="d-linha" x="210" y="123" width="46" height="6" rx="3" /></g>
                <g className="d-entra" style={{ '--k': 2 } as React.CSSProperties}><circle className="d-tinta" cx="88" cy="153" r="5" /><rect className="d-tinta" x="106" y="150" width="120" height="6" rx="3" /><rect className="d-linha" x="238" y="150" width="30" height="6" rx="3" /></g>
                <g className="d-entra" style={{ '--k': 3 } as React.CSSProperties}><circle className="d-tinta" cx="88" cy="180" r="5" /><rect className="d-tinta" x="106" y="177" width="74" height="6" rx="3" /><rect className="d-linha" x="192" y="177" width="40" height="6" rx="3" /></g>
              </svg>
              <h3>{t.fichas[9].titulo}</h3>
              <p className="ficha__texto">{t.fichas[9].texto}</p>
              <p className="ficha__ferramenta"><span>{t.ferramenta}</span> {t.fichas[9].nome}</p>
            </li>
            <li className="ficha">
              <svg className="desenho" viewBox="0 0 360 216" aria-hidden="true">
                <circle className="d-contorno d-contorno--grosso" cx="180" cy="108" r="74" />
                <path className="d-fio d-traca d-fio--grosso" style={{ '--k': 1 } as React.CSSProperties} pathLength="1" d="M180 34A74 74 0 1 1 106 108" />
                <g className="d-entra" style={{ '--k': 4 } as React.CSSProperties}><path className="d-cor" d="M96 112l10-17 10 17z" /></g>
                <g className="d-sombra"><rect className="d-folha" x="140" y="68" width="80" height="80" rx="10" /></g>
                <svg x="148" y="76" width="64" height="48" viewBox="60 30 260 195"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg>
                <rect className="d-tinta" x="148" y="131" width="44" height="6" rx="3" />
                <g className="d-entra" style={{ '--k': 1 } as React.CSSProperties}><g className="d-sombra"><circle className="d-folha" cx="180" cy="34" r="17" /></g><path className="d-contorno" d="M172 29h16v11h-16zM172 30l8 5 8-5" /></g>
                <g className="d-entra" style={{ '--k': 2 } as React.CSSProperties}><g className="d-sombra"><circle className="d-folha" cx="254" cy="108" r="17" /></g><path className="d-contorno" d="M246 101h16v10h-8l-4 4v-4h-4z" /></g>
                <g className="d-entra" style={{ '--k': 3 } as React.CSSProperties}><g className="d-sombra"><circle className="d-folha" cx="180" cy="182" r="17" /></g><circle className="d-cor" cx="180" cy="182" r="9" /><path className="d-branco" d="M176.22 182.3l2.88 3.06 5.04-5.94" /></g>
              </svg>
              <h3>{t.fichas[10].titulo}</h3>
              <p className="ficha__texto">{t.fichas[10].texto}</p>
              <p className="ficha__ferramenta"><span>{t.ferramenta}</span> {t.fichas[10].nome}</p>
            </li>
            <li className="ficha">
              <svg className="desenho" viewBox="0 0 360 216" aria-hidden="true">
                <g className="d-sombra"><rect className="d-folha" x="36" y="28" width="288" height="204" rx="12" /></g>
                <circle className="d-linha" cx="52" cy="43" r="3.5" />
                <circle className="d-linha" cx="63" cy="43" r="3.5" />
                <circle className="d-linha" cx="74" cy="43" r="3.5" />
                <rect className="d-linha" x="100" y="39" width="148" height="8" rx="4" />
                <svg x="50" y="58" width="146" height="94" viewBox="500 60 360 232"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg>
                <rect className="d-tinta" x="50" y="164" width="118" height="6" rx="3" />
                <rect className="d-linha" x="50" y="177" width="86" height="6" rx="3" />
                <g className="d-entra" style={{ '--k': 1 } as React.CSSProperties}><rect className="d-campo" x="210" y="58" width="100" height="24" rx="6" /><rect className="d-linha" x="220" y="67" width="46" height="6" rx="3" /></g>
                <g className="d-entra" style={{ '--k': 2 } as React.CSSProperties}><rect className="d-campo" x="210" y="90" width="100" height="24" rx="6" /><rect className="d-linha" x="220" y="99" width="62" height="6" rx="3" /></g>
                <g className="d-entra" style={{ '--k': 3 } as React.CSSProperties}><rect className="d-campo" x="210" y="122" width="100" height="24" rx="6" /><rect className="d-linha" x="220" y="131" width="34" height="6" rx="3" /></g>
                <g className="d-entra" style={{ '--k': 4 } as React.CSSProperties}><rect className="d-cor" x="210" y="156" width="100" height="28" rx="7" /><rect className="d-branca" x="236" y="167" width="48" height="6" rx="3" /></g>
                <g className="d-entra" style={{ '--k': 5 } as React.CSSProperties}><path className="d-seta" d="M288 172l0 25 6.4-6 4.4 10 5-2.2-4.4-9.8 8.6-.6z" /></g>
              </svg>
              <h3>{t.fichas[11].titulo}</h3>
              <p className="ficha__texto">{t.fichas[11].texto}</p>
              <p className="ficha__ferramenta"><span>{t.ferramenta}</span> {t.fichas[11].nome}</p>
            </li>

            <li className="ficha">
              <svg className="desenho" viewBox="0 0 360 216" aria-hidden="true">
                <g className="d-sombra"><rect className="d-folha" x="56" y="28" width="136" height="166" rx="12" /></g>
                <rect className="d-olho" x="74.5" y="48.5" width="23" height="23" rx="3" />
                <rect className="d-tinta" x="81" y="55" width="10" height="10" rx="1.5" />
                <rect className="d-olho" x="150.5" y="48.5" width="23" height="23" rx="3" />
                <rect className="d-tinta" x="157" y="55" width="10" height="10" rx="1.5" />
                <rect className="d-olho" x="74.5" y="124.5" width="23" height="23" rx="3" />
                <rect className="d-tinta" x="81" y="131" width="10" height="10" rx="1.5" />
                <path className="d-tinta" d="M104 46h8v8h-8zM120 46h8v8h-8zM136 54h8v8h-8zM112 62h8v8h-8zM128 62h8v8h-8zM104 70h8v8h-8zM120 70h8v8h-8zM136 70h8v8h-8zM72 78h8v8h-8zM88 78h8v8h-8zM104 86h8v8h-8zM112 78h8v8h-8zM128 86h8v8h-8zM136 78h8v8h-8zM152 78h8v8h-8zM168 86h8v8h-8zM160 94h8v8h-8zM80 94h8v8h-8zM96 94h8v8h-8zM120 94h8v8h-8zM144 94h8v8h-8zM72 102h8v8h-8zM104 102h8v8h-8zM128 102h8v8h-8zM136 102h8v8h-8zM152 110h8v8h-8zM168 110h8v8h-8zM88 110h8v8h-8zM112 110h8v8h-8zM120 118h8v8h-8zM104 126h8v8h-8zM136 118h8v8h-8zM144 126h8v8h-8zM160 126h8v8h-8zM168 134h8v8h-8zM112 134h8v8h-8zM128 134h8v8h-8zM152 142h8v8h-8zM136 142h8v8h-8zM104 142h8v8h-8zM120 142h8v8h-8zM160 142h8v8h-8zM96 78h8v8h-8zM120 78h8v8h-8zM144 110h8v8h-8zM168 118h8v8h-8z" />
                <rect className="d-tinta" x="72" y="166" width="72" height="6" rx="3" />
                <rect className="d-linha" x="72" y="178" width="46" height="6" rx="3" />
                <g className="d-entra" style={{ '--k': 1 } as React.CSSProperties}><rect className="d-cor" x="50" y="96" width="148" height="3" rx="1.5" /></g>
                <path className="d-fio d-traca" style={{ '--k': 2 } as React.CSSProperties} pathLength="1" d="M198 98C226 98 214 108 238 108" />
                <g className="d-entra" style={{ '--k': 3 } as React.CSSProperties}><g className="d-sombra"><rect className="d-folha" x="238" y="74" width="98" height="68" rx="10" /></g><circle className="d-suave" cx="258" cy="97" r="11" /><circle className="d-cor" cx="258" cy="94" r="3.6" /><path className="d-cor" d="M251.5 103.5a6.5 5.5 0 0 1 13 0z" /><rect className="d-tinta" x="276" y="91" width="46" height="6" rx="3" /><rect className="d-linha" x="276" y="102" width="30" height="6" rx="3" /><rect className="d-suave" x="248" y="118" width="78" height="14" rx="7" /><rect className="d-cor" x="262" y="122" width="50" height="6" rx="3" /></g>
              </svg>
              <h3>{t.fichas[12].titulo}</h3>
              <p className="ficha__texto">{t.fichas[12].texto}</p>
              <p className="ficha__ferramenta"><span>{t.ferramenta}</span> {t.fichas[12].nome}</p>
            </li>
            <li className="ficha">
              <svg className="desenho" viewBox="0 0 360 216" aria-hidden="true">
                <g className="d-sombra"><rect className="d-folha" x="54" y="26" width="252" height="172" rx="12" /></g>
                <rect className="d-tinta" x="72" y="42" width="72" height="6" rx="3" />
                <path className="d-contorno" d="M246 40l-5 5 5 5M260 40l5 5-5 5" />
                <rect className="d-risco" x="54" y="62" width="252" height="1" />
                <rect className="d-coluna" x="68" y="72" width="32" height="24" rx="5" />
                <g className="d-entra" style={{ '--k': 0.4 } as React.CSSProperties}><rect className="d-tinta" x="106" y="72" width="32" height="24" rx="5" /><rect className="d-branca d-vazada" x="113" y="81" width="18" height="6" rx="3" /></g>
                <rect className="d-coluna" x="144" y="72" width="32" height="24" rx="5" />
                <rect className="d-coluna" x="182" y="72" width="32" height="24" rx="5" />
                <rect className="d-coluna" x="220" y="72" width="32" height="24" rx="5" />
                <rect className="d-coluna" x="258" y="72" width="32" height="24" rx="5" />
                <rect className="d-coluna" x="68" y="102" width="32" height="24" rx="5" />
                <rect className="d-coluna" x="106" y="102" width="32" height="24" rx="5" />
                <rect className="d-coluna" x="144" y="102" width="32" height="24" rx="5" />
                <g className="d-entra" style={{ '--k': 2.2 } as React.CSSProperties}><rect className="d-cor" x="182" y="102" width="32" height="24" rx="5" /><rect className="d-branca d-vazada" x="189" y="111" width="18" height="6" rx="3" /></g>
                <rect className="d-coluna" x="220" y="102" width="32" height="24" rx="5" />
                <rect className="d-coluna" x="258" y="102" width="32" height="24" rx="5" />
                <rect className="d-coluna" x="68" y="132" width="32" height="24" rx="5" />
                <rect className="d-coluna" x="106" y="132" width="32" height="24" rx="5" />
                <g className="d-entra" style={{ '--k': 2.8 } as React.CSSProperties}><rect className="d-cor" x="144" y="132" width="32" height="24" rx="5" /><rect className="d-branca d-vazada" x="151" y="141" width="18" height="6" rx="3" /></g>
                <rect className="d-coluna" x="182" y="132" width="32" height="24" rx="5" />
                <g className="d-entra" style={{ '--k': 3.6 } as React.CSSProperties}><rect className="d-tinta" x="220" y="132" width="32" height="24" rx="5" /><rect className="d-branca d-vazada" x="227" y="141" width="18" height="6" rx="3" /></g>
                <rect className="d-coluna" x="258" y="132" width="32" height="24" rx="5" />
                <rect className="d-coluna" x="68" y="162" width="32" height="24" rx="5" />
                <rect className="d-coluna" x="106" y="162" width="32" height="24" rx="5" />
                <rect className="d-coluna" x="144" y="162" width="32" height="24" rx="5" />
                <rect className="d-coluna" x="182" y="162" width="32" height="24" rx="5" />
                <rect className="d-coluna" x="220" y="162" width="32" height="24" rx="5" />
                <g className="d-entra" style={{ '--k': 5 } as React.CSSProperties}><rect className="d-tinta" x="258" y="162" width="32" height="24" rx="5" /><rect className="d-branca d-vazada" x="265" y="171" width="18" height="6" rx="3" /></g>
                <g className="d-entra" style={{ '--k': 4 } as React.CSSProperties}><g className="d-sombra"><circle className="d-cor" cx="306" cy="40" r="19" /></g><path className="d-branco" d="M298 45h16c-2-2-2.5-4-2.5-8a5.5 5.5 0 0 0-11 0c0 4-.5 6-2.5 8zM304 49a2.2 2.2 0 0 0 4 0" /></g>
              </svg>
              <h3>{t.fichas[13].titulo}</h3>
              <p className="ficha__texto">{t.fichas[13].texto}</p>
              <p className="ficha__ferramenta"><span>{t.ferramenta}</span> {t.fichas[13].nome}</p>
            </li>
            <li className="ficha">
              <svg className="desenho" viewBox="0 0 360 216" aria-hidden="true">
                <rect className="d-folha d-fundo2" x="40" y="50" width="96" height="124" rx="10" />
                <svg x="48" y="58" width="80" height="64" viewBox="40 380 260 208"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg>
                <rect className="d-linha" x="48" y="132" width="56" height="6" rx="3" />
                <rect className="d-linha" x="48" y="144" width="36" height="6" rx="3" />
                <rect className="d-folha d-fundo2" x="224" y="50" width="96" height="124" rx="10" />
                <svg x="232" y="58" width="80" height="64" viewBox="560 330 260 208"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg>
                <rect className="d-linha" x="232" y="132" width="60" height="6" rx="3" />
                <rect className="d-linha" x="232" y="144" width="40" height="6" rx="3" />
                <g className="d-sombra"><rect className="d-folha" x="114" y="24" width="132" height="172" rx="12" /></g>
                <circle className="d-suave" cx="132" cy="42" r="9" />
                <rect className="d-tinta" x="148" y="39" width="52" height="6" rx="3" />
                <svg x="114" y="58" width="132" height="94" viewBox="470 40 330 235"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg>
                <path className="d-cor" d="M133 176c-7-5-9-8-9-11.5a4.8 4.8 0 0 1 9-2 4.8 4.8 0 0 1 9 2c0 3.5-2 6.5-9 11.5z" />
                <path className="d-contorno" d="M152 162h16v10h-8l-4 4v-4h-4z" />
                <rect className="d-linha" x="124" y="182" width="62" height="6" rx="3" />
                <g className="d-entra" style={{ '--k': 3 } as React.CSSProperties}><g className="d-sombra"><path className="d-cor" d="M216 146h102a10 10 0 0 1 10 10v22a10 10 0 0 1-10 10h-88l-14 10v-10a10 10 0 0 1-10-10v-22a10 10 0 0 1 10-10z" /></g><rect className="d-branca" x="222" y="158" width="84" height="6" rx="3" /><rect className="d-branca" x="222" y="170" width="54" height="6" rx="3" /></g>
              </svg>
              <h3>{t.fichas[14].titulo}</h3>
              <p className="ficha__texto">{t.fichas[14].texto}</p>
              <p className="ficha__ferramenta"><span>{t.ferramenta}</span> {t.fichas[14].nome}</p>
            </li>
          </ul>
        </div>

        <div className="setas" role="group" aria-label={t.setas.rotulo}>
          <button type="button" className="seta seta--volta" data-passar="-1" aria-label={t.setas.anterior}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg></button>
          <button type="button" className="seta seta--avanca" data-passar="1" aria-label={t.setas.proxima}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg></button>
        </div>
      </div>
    </section>
  );
};

export default Resultados;

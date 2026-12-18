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
                <defs><clipPath id="rec-1-1"><rect x="40" y="82" width="88" height="54" rx="7" /></clipPath><clipPath id="rec-1-2"><rect x="136" y="82" width="88" height="54" rx="7" /></clipPath><clipPath id="rec-1-3"><rect x="232" y="82" width="88" height="54" rx="7" /></clipPath><clipPath id="rec-1-4"><rect x="40" y="186" width="88" height="54" rx="7" /></clipPath><clipPath id="rec-1-5"><rect x="136" y="186" width="88" height="54" rx="7" /></clipPath><clipPath id="rec-1-6"><rect x="232" y="186" width="88" height="54" rx="7" /></clipPath></defs>
                <g className="d-sombra"><rect className="d-folha" x="28" y="26" width="304" height="214" rx="12" /></g>
                <circle className="d-apagado" cx="41" cy="39" r="2.5" />
                <circle className="d-apagado" cx="49" cy="39" r="2.5" />
                <circle className="d-apagado" cx="57" cy="39" r="2.5" />
                <rect className="d-risco" x="28" y="52" width="304" height="1" />
                <rect className="d-coluna" x="76" y="32" width="170" height="14" rx="7" />
                <path className="d-ic d-ic--suave" transform="translate(81 34.5) scale(0.56)" d="M4.3 7.4h7.4v5.8H4.3zM5.9 7.4V5.6a2.1 2.1 0 0 1 4.2 0v1.8" />
                <text className="d-t d-t--pp d-t--600 d-t--suave" x="93" y="41.84">{t.desenhos[0]}</text>
                <rect className="d-cor" x="40" y="61" width="36" height="11" rx="5.5" />
                <rect className="d-coluna" x="81" y="61" width="46" height="11" rx="5.5" />
                <rect className="d-coluna" x="132" y="61" width="38" height="11" rx="5.5" />
                <rect className="d-coluna" x="175" y="61" width="42" height="11" rx="5.5" />
                <path className="d-ic d-ic--suave" transform="translate(306 59) scale(0.88)" d="M7 2.6a4.4 4.4 0 1 0 0 8.8a4.4 4.4 0 0 0 0-8.8zM10.3 10.3l3.2 3.2" />
                <g className="d-entra" style={{ '--k': 0 } as React.CSSProperties}><g clipPath="url(#rec-1-1)"><svg x="40" y="82" width="88" height="54" viewBox="470 40 300 184.09"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg></g><text className="d-t d-t--800" x="41" y="150">{t.desenhos[1]}</text><circle className="d-ok" cx="44.5" cy="160.5" r="3" /><text className="d-t d-t--p d-t--600 d-t--ok" x="52" y="163.7">{t.desenhos[2]}</text></g>
                <g className="d-entra" style={{ '--k': 0.8 } as React.CSSProperties}><g clipPath="url(#rec-1-2)"><svg x="136" y="82" width="88" height="54" viewBox="600 120 280 171.82"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg><rect className="d-tom--clara" x="136" y="82" width="88" height="54" /></g><text className="d-t d-t--800" x="137" y="150">{t.desenhos[3]}</text></g>
                <g className="d-entra" style={{ '--k': 1.6 } as React.CSSProperties}><g clipPath="url(#rec-1-3)"><svg x="232" y="82" width="88" height="54" viewBox="640 330 250 153.41"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg><rect className="d-tom--escura" x="232" y="82" width="88" height="54" /></g><text className="d-t d-t--800" x="233" y="150">{t.desenhos[4]}</text><circle className="d-ok" cx="236.5" cy="160.5" r="3" /><text className="d-t d-t--p d-t--600 d-t--ok" x="244" y="163.7">{t.desenhos[2]}</text></g>
                <g className="d-entra" style={{ '--k': 2 } as React.CSSProperties}><g clipPath="url(#rec-1-4)"><svg x="40" y="186" width="88" height="54" viewBox="620 380 270 165.68"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg><rect className="d-tom--verde" x="40" y="186" width="88" height="54" /></g></g>
                <g className="d-entra" style={{ '--k': 2.8 } as React.CSSProperties}><g clipPath="url(#rec-1-5)"><svg x="136" y="186" width="88" height="54" viewBox="380 380 300 184.09"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg></g></g>
                <g className="d-entra" style={{ '--k': 3.6 } as React.CSSProperties}><g clipPath="url(#rec-1-6)"><svg x="232" y="186" width="88" height="54" viewBox="560 20 300 184.09"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg><rect className="d-tom--rosa" x="232" y="186" width="88" height="54" /></g></g>
                <rect className="d-fio d-traca" style={{ '--k': 3 } as React.CSSProperties} pathLength="1" x="131.5" y="77.5" width="97" height="98" rx="10" />
                <g className="d-entra" style={{ '--k': 4 } as React.CSSProperties}><rect className="d-cor" x="137" y="155" width="86" height="15" rx="6" /><text className="d-t d-t--p d-t--claro d-t--meio" x="180" y="165.7">{t.desenhos[5]}</text></g>
                <g className="d-entra" style={{ '--k': 5 } as React.CSSProperties}><path className="d-seta" transform="translate(208 161.75) scale(1.25)" d="M3.2 1.8v11.4l3-2.8 2 4.6 2.3-1-2-4.5 4-.3z" /></g>
                <g className="d-entra" style={{ '--k': 6 } as React.CSSProperties}><g className="d-sombra"><rect className="d-folha" x="253" y="13" width="93" height="24" rx="12" /></g><circle className="d-ok" cx="267.33" cy="25" r="3" /><text className="d-t d-t--meio" x="304.5" y="28.55">{t.desenhos[6]}</text></g>
              </svg>
              <h3>{t.fichas[0].titulo}</h3>
              <p className="ficha__texto">{t.fichas[0].texto}</p>
              <p className="ficha__ferramenta"><span>{t.ferramenta}</span> {t.fichas[0].nome}</p>
            </li>
            <li className="ficha">
              <svg className="desenho" viewBox="0 0 360 216" aria-hidden="true">
                <defs><clipPath id="rec-2-1"><rect x="36" y="46" width="30" height="22" rx="4" /></clipPath><clipPath id="rec-2-2"><rect x="36" y="82" width="30" height="22" rx="4" /></clipPath><clipPath id="rec-2-3"><rect x="36" y="118" width="30" height="22" rx="4" /></clipPath><clipPath id="rec-2-4"><rect x="36" y="154" width="30" height="22" rx="4" /></clipPath><clipPath id="rec-2-5"><path d="M240 120V46a12 12 0 0 1 12-12h74a12 12 0 0 1 12 12V120z" /></clipPath></defs>
                <text className="d-t d-t--pp d-t--suave d-t--caixa" x="24" y="26">{t.desenhos[7]}</text>
                <text className="d-t d-t--pp d-t--suave d-t--caixa" x="240" y="26">{t.desenhos[8]}</text>
                <g className="d-sombra"><rect className="d-folha" x="22" y="34" width="164" height="158" rx="12" /></g>
                <g clipPath="url(#rec-2-1)"><svg x="36" y="46" width="30" height="22" viewBox="470 40 300 220"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg></g>
                <text className="d-t d-t--p" x="74" y="55">{t.desenhos[9]}</text>
                <rect className="d-linha" x="74" y="61" width="26" height="4" rx="2" />
                <rect className="d-ok-suave" x="117" y="49" width="57" height="16" rx="8" />
                <text className="d-t d-t--pp d-t--ok d-t--meio" x="145.5" y="59.84">{t.desenhos[2]}</text>
                <rect className="d-suave" x="28" y="77" width="152" height="32" rx="8" />
                <g clipPath="url(#rec-2-2)"><svg x="36" y="82" width="30" height="22" viewBox="600 120 280 205.33"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg><rect className="d-tom--clara" x="36" y="82" width="30" height="22" /></g>
                <text className="d-t d-t--p" x="74" y="91">{t.desenhos[10]}</text>
                <rect className="d-apagado" x="74" y="97" width="26" height="4" rx="2" />
                <rect className="d-cor" x="117" y="85" width="57" height="16" rx="8" />
                <text className="d-t d-t--pp d-t--claro d-t--meio" x="145.5" y="95.84">{t.desenhos[11]}</text>
                <g clipPath="url(#rec-2-3)"><svg x="36" y="118" width="30" height="22" viewBox="640 330 250 183.33"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg><rect className="d-tom--escura" x="36" y="118" width="30" height="22" /></g>
                <text className="d-t d-t--p" x="74" y="127">{t.desenhos[12]}</text>
                <rect className="d-linha" x="74" y="133" width="26" height="4" rx="2" />
                <rect className="d-ok-suave" x="117" y="121" width="57" height="16" rx="8" />
                <text className="d-t d-t--pp d-t--ok d-t--meio" x="145.5" y="131.84">{t.desenhos[2]}</text>
                <g clipPath="url(#rec-2-4)"><svg x="36" y="154" width="30" height="22" viewBox="620 380 270 198"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg><rect className="d-tom--verde" x="36" y="154" width="30" height="22" /></g>
                <text className="d-t d-t--p" x="74" y="163">{t.desenhos[13]}</text>
                <rect className="d-linha" x="74" y="169" width="26" height="4" rx="2" />
                <rect className="d-coluna" x="126" y="157" width="48" height="16" rx="8" />
                <text className="d-t d-t--pp d-t--suave d-t--meio" x="150" y="167.84">{t.desenhos[14]}</text>
                <path className="d-fio d-traca" style={{ '--k': 1 } as React.CSSProperties} pathLength="1" d="M186 93H240" />
                <g className="d-entra" style={{ '--k': 2 } as React.CSSProperties}><g className="d-sombra"><circle className="d-folha" cx="213" cy="93" r="12" /></g><path className="d-ic d-ic--cor" transform="translate(206 86) scale(0.88)" d="M13 7.2A5.1 5.1 0 0 0 4 5M3 8.8A5.1 5.1 0 0 0 12 11M3.8 2.4V5h2.6M12.2 13.6V11H9.6" /></g>
                <g className="d-entra" style={{ '--k': 3 } as React.CSSProperties}><g className="d-sombra"><rect className="d-folha" x="240" y="34" width="98" height="158" rx="12" /></g><g clipPath="url(#rec-2-5)"><svg x="240" y="34" width="98" height="86" viewBox="560 100 300 263.27"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg><rect className="d-tom--clara" x="240" y="34" width="98" height="86" /></g><text className="d-t d-t--800" x="250" y="138">{t.desenhos[3]}</text><text className="d-t d-t--pp d-t--600 d-t--suave" x="250" y="151">{t.desenhos[10]}</text><rect className="d-cor" x="250" y="160" width="80" height="20" rx="10" /><path className="d-ic d-ic--claro" transform="translate(258.16 164.5) scale(0.69)" d="M3.4 8.5l3 3 6.2-6.8" /><text className="d-t d-t--p d-t--claro d-t--meio" x="297" y="173.2">{t.desenhos[11]}</text></g>
              </svg>
              <h3>{t.fichas[1].titulo}</h3>
              <p className="ficha__texto">{t.fichas[1].texto}</p>
              <p className="ficha__ferramenta"><span>{t.ferramenta}</span> {t.fichas[1].nome}</p>
            </li>
            <li className="ficha">
              <svg className="desenho" viewBox="0 0 360 216" aria-hidden="true">
                <defs><clipPath id="rec-3-1"><path d="M22 126V50a12 12 0 0 1 12-12h92a12 12 0 0 1 12 12V126z" /></clipPath></defs>
                <g className="d-sombra"><rect className="d-folha" x="22" y="38" width="116" height="140" rx="12" /></g>
                <g clipPath="url(#rec-3-1)"><svg x="22" y="38" width="116" height="88" viewBox="440 20 380 288.28"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg></g>
                <text className="d-t d-t--800" x="34" y="145">{t.desenhos[1]}</text>
                <text className="d-t d-t--pp d-t--600 d-t--suave" x="34" y="160">{t.desenhos[15]}</text>
                <path className="d-fio d-traca d-fio--neutro" style={{ '--k': 0 } as React.CSSProperties} pathLength="1" d="M138 108C174 108 166 46 202 46" />
                <g className="d-entra" style={{ '--k': 1 } as React.CSSProperties}><g className="d-sombra"><rect className="d-folha" x="202" y="25" width="136" height="42" rx="10" /></g><circle className="d-coluna" cx="223" cy="46" r="12" /><circle className="d-apagado" cx="223" cy="43.6" r="3.96" /><path className="d-apagado" d="M216.04 54.88a6.96 6 0 0 1 13.92 0z" /><text className="d-t d-t--p d-t--600 d-t--suave" x="243" y="42">{t.desenhos[16]}</text><text className="d-t d-t--g d-t--800" x="243" y="58">{t.desenhos[17]}</text><path className="d-ic d-ic--suave" transform="translate(312 38)" d="M2.6 2.6h5.3l5.6 5.6-5.3 5.3-5.6-5.6zM5.6 5.6h.01" /></g>
                <path className="d-fio d-traca" style={{ '--k': 0.6 } as React.CSSProperties} pathLength="1" d="M138 108C174 108 166 104 202 104" />
                <g className="d-entra" style={{ '--k': 1.8 } as React.CSSProperties}><g className="d-sombra"><rect className="d-cor" x="202" y="83" width="136" height="42" rx="10" /></g><circle className="d-folha" cx="223" cy="104" r="12" /><circle className="d-cor" cx="223" cy="101.6" r="3.96" /><path className="d-cor" d="M216.04 112.88a6.96 6 0 0 1 13.92 0z" /><text className="d-t d-t--p d-t--600 d-t--claro" x="243" y="100">{t.desenhos[18]}</text><text className="d-t d-t--g d-t--800 d-t--claro" x="243" y="116">{t.desenhos[19]}</text><path className="d-ic d-ic--claro" transform="translate(312 96)" d="M2.6 2.6h5.3l5.6 5.6-5.3 5.3-5.6-5.6zM5.6 5.6h.01" /></g>
                <path className="d-fio d-traca d-fio--neutro" style={{ '--k': 1.2 } as React.CSSProperties} pathLength="1" d="M138 108C174 108 166 162 202 162" />
                <g className="d-entra" style={{ '--k': 2.6 } as React.CSSProperties}><g className="d-sombra"><rect className="d-folha" x="202" y="141" width="136" height="42" rx="10" /></g><circle className="d-coluna" cx="223" cy="162" r="12" /><circle className="d-apagado" cx="223" cy="159.6" r="3.96" /><path className="d-apagado" d="M216.04 170.88a6.96 6 0 0 1 13.92 0z" /><text className="d-t d-t--p d-t--600 d-t--suave" x="243" y="158">{t.desenhos[20]}</text><text className="d-t d-t--g d-t--800" x="243" y="174">{t.desenhos[21]}</text><path className="d-ic d-ic--suave" transform="translate(312 154)" d="M2.6 2.6h5.3l5.6 5.6-5.3 5.3-5.6-5.6zM5.6 5.6h.01" /></g>
                <circle className="d-cor" cx="138" cy="108" r="4.5" />
              </svg>
              <h3>{t.fichas[2].titulo}</h3>
              <p className="ficha__texto">{t.fichas[2].texto}</p>
              <p className="ficha__ferramenta"><span>{t.ferramenta}</span> {t.fichas[2].nome}</p>
            </li>

            <li className="ficha">
              <svg className="desenho" viewBox="0 0 360 216" aria-hidden="true">
                <defs><clipPath id="rec-4-1"><path d="M22 108V40a12 12 0 0 1 12-12h100a12 12 0 0 1 12 12V108z" /></clipPath></defs>
                <g className="d-sombra"><rect className="d-folha" x="22" y="28" width="124" height="160" rx="12" /></g>
                <g clipPath="url(#rec-4-1)"><svg x="22" y="28" width="124" height="80" viewBox="380 380 300 193.55"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg></g>
                <rect className="d-cor" x="32" y="38" width="49" height="16" rx="8" />
                <text className="d-t d-t--pp d-t--claro d-t--meio" x="56.5" y="48.84">{t.desenhos[22]}</text>
                <text className="d-t d-t--800" x="34" y="126">{t.desenhos[23]}</text>
                <text className="d-t d-t--pp d-t--600 d-t--suave" x="34" y="139">{t.desenhos[24]}</text>
                <rect className="d-cor" x="34" y="150" width="100" height="24" rx="7" />
                <text className="d-t d-t--p d-t--claro d-t--meio" x="84" y="165.2">{t.desenhos[25]}</text>
                <path className="d-fio d-traca" style={{ '--k': 0 } as React.CSSProperties} pathLength="1" d="M146 102H168" />
                <path className="d-fio d-traca d-fio--fino" style={{ '--k': 1 } as React.CSSProperties} pathLength="1" d="M190 102C214 102 206 42 230 42" />
                <path className="d-fio d-traca d-fio--fino" style={{ '--k': 1.5 } as React.CSSProperties} pathLength="1" d="M190 102C214 102 206 82 230 82" />
                <path className="d-fio d-traca d-fio--fino" style={{ '--k': 2 } as React.CSSProperties} pathLength="1" d="M190 102C214 102 206 122 230 122" />
                <path className="d-fio d-traca d-fio--fino" style={{ '--k': 2.5 } as React.CSSProperties} pathLength="1" d="M190 102C214 102 206 162 230 162" />
                <g className="d-entra" style={{ '--k': 0.6 } as React.CSSProperties}><g className="d-sombra"><circle className="d-cor" cx="179" cy="102" r="12" /></g><path className="d-branca" transform="translate(172.5 95.5) scale(0.81)" d="M9.4 1.6L3.8 9h3.6l-.9 5.4L12.2 7H8.5z" /></g>
                <g className="d-entra" style={{ '--k': 2 } as React.CSSProperties}><g className="d-sombra"><rect className="d-folha" x="230" y="26" width="108" height="32" rx="9" /></g><circle className="d-coluna" cx="248" cy="42" r="10" /><circle className="d-apagado" cx="248" cy="40" r="3.3" /><path className="d-apagado" d="M242.2 49.4a5.8 5 0 0 1 11.6 0z" /><rect className="d-apagado" x="264" y="35" width="44" height="5" rx="2.5" /><rect className="d-linha" x="264" y="45" width="28" height="4" rx="2" /><circle className="d-ok" cx="322" cy="42" r="7" /><path className="d-branco" d="M319.06 42.28l2.24 2.38 3.92-4.62" /></g>
                <g className="d-entra" style={{ '--k': 2.6 } as React.CSSProperties}><g className="d-sombra"><rect className="d-folha" x="230" y="66" width="108" height="32" rx="9" /></g><circle className="d-suave" cx="248" cy="82" r="10" /><circle className="d-cor" cx="248" cy="80" r="3.3" /><path className="d-cor" d="M242.2 89.4a5.8 5 0 0 1 11.6 0z" /><rect className="d-apagado" x="264" y="75" width="36" height="5" rx="2.5" /><rect className="d-linha" x="264" y="85" width="24" height="4" rx="2" /><circle className="d-ok" cx="322" cy="82" r="7" /><path className="d-branco" d="M319.06 82.28l2.24 2.38 3.92-4.62" /></g>
                <g className="d-entra" style={{ '--k': 3.2 } as React.CSSProperties}><g className="d-sombra"><rect className="d-folha" x="230" y="106" width="108" height="32" rx="9" /></g><circle className="d-coluna" cx="248" cy="122" r="10" /><circle className="d-apagado" cx="248" cy="120" r="3.3" /><path className="d-apagado" d="M242.2 129.4a5.8 5 0 0 1 11.6 0z" /><rect className="d-apagado" x="264" y="115" width="48" height="5" rx="2.5" /><rect className="d-linha" x="264" y="125" width="32" height="4" rx="2" /><circle className="d-ok" cx="322" cy="122" r="7" /><path className="d-branco" d="M319.06 122.28l2.24 2.38 3.92-4.62" /></g>
                <g className="d-entra" style={{ '--k': 3.8 } as React.CSSProperties}><g className="d-sombra"><rect className="d-folha" x="230" y="146" width="108" height="32" rx="9" /></g><circle className="d-coluna" cx="248" cy="162" r="10" /><circle className="d-apagado" cx="248" cy="160" r="3.3" /><path className="d-apagado" d="M242.2 169.4a5.8 5 0 0 1 11.6 0z" /><rect className="d-apagado" x="264" y="155" width="32" height="5" rx="2.5" /><rect className="d-linha" x="264" y="165" width="22" height="4" rx="2" /><circle className="d-ok" cx="322" cy="162" r="7" /><path className="d-branco" d="M319.06 162.28l2.24 2.38 3.92-4.62" /></g>
                <g className="d-entra" style={{ '--k': 5 } as React.CSSProperties}><text className="d-t d-t--p d-t--600 d-t--suave d-t--meio" x="284" y="197">{t.desenhos[26]}</text></g>
              </svg>
              <h3>{t.fichas[3].titulo}</h3>
              <p className="ficha__texto">{t.fichas[3].texto}</p>
              <p className="ficha__ferramenta"><span>{t.ferramenta}</span> {t.fichas[3].nome}</p>
            </li>
            <li className="ficha">
              <svg className="desenho" viewBox="0 0 360 216" aria-hidden="true">
                <g className="d-sombra"><rect className="d-folha" x="14" y="20" width="332" height="220" rx="12" /></g>
                <circle className="d-apagado" cx="31" cy="37" r="3" />
                <text className="d-t d-t--pp" x="39" y="39.84">{t.desenhos[27]}</text>
                <rect className="d-coluna" x="22" y="48" width="74" height="200" rx="9" />
                <circle className="d-apagado" cx="111" cy="37" r="3" />
                <text className="d-t d-t--pp" x="119" y="39.84">{t.desenhos[28]}</text>
                <rect className="d-coluna" x="102" y="48" width="74" height="200" rx="9" />
                <circle className="d-cor" cx="191" cy="37" r="3" />
                <text className="d-t d-t--pp d-t--cor" x="199" y="39.84">{t.desenhos[29]}</text>
                <rect className="d-coluna" x="182" y="48" width="74" height="200" rx="9" />
                <circle className="d-ok" cx="271" cy="37" r="3" />
                <text className="d-t d-t--pp" x="279" y="39.84">{t.desenhos[30]}</text>
                <rect className="d-coluna" x="262" y="48" width="74" height="200" rx="9" />
                <g className="d-entra" style={{ '--k': 0 } as React.CSSProperties}><rect className="d-folha d-borda" x="28" y="54" width="62" height="36" rx="7" /><circle className="d-coluna" cx="40" cy="66" r="6.5" /><circle className="d-apagado" cx="40" cy="64.7" r="2.15" /><path className="d-apagado" d="M36.23 70.81a3.77 3.25 0 0 1 7.54 0z" /><rect className="d-apagado" x="51" y="61" width="28" height="4.5" rx="2.25" /><rect className="d-linha" x="51" y="69" width="18" height="4" rx="2" /><rect className="d-linha" x="36" y="81" width="34" height="4" rx="2" /></g>
                <g className="d-entra" style={{ '--k': 0.5 } as React.CSSProperties}><rect className="d-folha d-borda" x="28" y="96" width="62" height="36" rx="7" /><circle className="d-suave" cx="40" cy="108" r="6.5" /><circle className="d-cor" cx="40" cy="106.7" r="2.15" /><path className="d-cor" d="M36.23 112.81a3.77 3.25 0 0 1 7.54 0z" /><rect className="d-apagado" x="51" y="103" width="22" height="4.5" rx="2.25" /><rect className="d-linha" x="51" y="111" width="24" height="4" rx="2" /><rect className="d-linha" x="36" y="123" width="28" height="4" rx="2" /></g>
                <g className="d-entra" style={{ '--k': 1 } as React.CSSProperties}><rect className="d-folha d-borda" x="28" y="138" width="62" height="36" rx="7" /><circle className="d-coluna" cx="40" cy="150" r="6.5" /><circle className="d-apagado" cx="40" cy="148.7" r="2.15" /><path className="d-apagado" d="M36.23 154.81a3.77 3.25 0 0 1 7.54 0z" /><rect className="d-apagado" x="51" y="145" width="30" height="4.5" rx="2.25" /><rect className="d-linha" x="51" y="153" width="14" height="4" rx="2" /><rect className="d-linha" x="36" y="165" width="38" height="4" rx="2" /></g>
                <g className="d-entra" style={{ '--k': 1.5 } as React.CSSProperties}><rect className="d-folha d-borda" x="108" y="54" width="62" height="36" rx="7" /><circle className="d-suave" cx="120" cy="66" r="6.5" /><circle className="d-cor" cx="120" cy="64.7" r="2.15" /><path className="d-cor" d="M116.23 70.81a3.77 3.25 0 0 1 7.54 0z" /><rect className="d-apagado" x="131" y="61" width="24" height="4.5" rx="2.25" /><rect className="d-linha" x="131" y="69" width="20" height="4" rx="2" /><rect className="d-linha" x="116" y="81" width="30" height="4" rx="2" /></g>
                <g className="d-entra" style={{ '--k': 2 } as React.CSSProperties}><rect className="d-folha d-borda" x="108" y="96" width="62" height="36" rx="7" /><circle className="d-coluna" cx="120" cy="108" r="6.5" /><circle className="d-apagado" cx="120" cy="106.7" r="2.15" /><path className="d-apagado" d="M116.23 112.81a3.77 3.25 0 0 1 7.54 0z" /><rect className="d-apagado" x="131" y="103" width="30" height="4.5" rx="2.25" /><rect className="d-linha" x="131" y="111" width="16" height="4" rx="2" /><rect className="d-linha" x="116" y="123" width="34" height="4" rx="2" /></g>
                <rect className="d-vaga" x="108.5" y="138.5" width="61" height="35" rx="7" />
                <g className="d-entra" style={{ '--k': 2.5 } as React.CSSProperties}><rect className="d-folha d-borda" x="188" y="54" width="62" height="36" rx="7" /><circle className="d-coluna" cx="200" cy="66" r="6.5" /><circle className="d-apagado" cx="200" cy="64.7" r="2.15" /><path className="d-apagado" d="M196.23 70.81a3.77 3.25 0 0 1 7.54 0z" /><rect className="d-apagado" x="211" y="61" width="26" height="4.5" rx="2.25" /><rect className="d-linha" x="211" y="69" width="22" height="4" rx="2" /><rect className="d-linha" x="196" y="81" width="26" height="4" rx="2" /></g>
                <g className="d-entra" style={{ '--k': 3 } as React.CSSProperties}><rect className="d-folha d-borda" x="268" y="54" width="62" height="36" rx="7" /><circle className="d-suave" cx="280" cy="66" r="6.5" /><circle className="d-cor" cx="280" cy="64.7" r="2.15" /><path className="d-cor" d="M276.23 70.81a3.77 3.25 0 0 1 7.54 0z" /><rect className="d-apagado" x="291" y="61" width="28" height="4.5" rx="2.25" /><rect className="d-linha" x="291" y="69" width="16" height="4" rx="2" /><rect className="d-linha" x="276" y="81" width="30" height="4" rx="2" /><circle className="d-ok" cx="320" cy="80" r="6.5" /><path className="d-branco" d="M317.27 80.26l2.08 2.21 3.64-4.29" /></g>
                <g className="d-entra" style={{ '--k': 3.4 } as React.CSSProperties}><rect className="d-folha d-borda" x="268" y="96" width="62" height="36" rx="7" /><circle className="d-coluna" cx="280" cy="108" r="6.5" /><circle className="d-apagado" cx="280" cy="106.7" r="2.15" /><path className="d-apagado" d="M276.23 112.81a3.77 3.25 0 0 1 7.54 0z" /><rect className="d-apagado" x="291" y="103" width="22" height="4.5" rx="2.25" /><rect className="d-linha" x="291" y="111" width="20" height="4" rx="2" /><rect className="d-linha" x="276" y="123" width="36" height="4" rx="2" /><circle className="d-ok" cx="320" cy="122" r="6.5" /><path className="d-branco" d="M317.27 122.26l2.08 2.21 3.64-4.29" /></g>
                <path className="d-fio d-traca" style={{ '--k': 3.5 } as React.CSSProperties} pathLength="1" d="M170 156C200 156 204 150 212 136" />
                <g className="d-entra" style={{ '--k': 4.5 } as React.CSSProperties}><g transform="rotate(-5 220 116)"><g className="d-sombra d-sombra--alta"><rect className="d-cor" x="188" y="98" width="64" height="38" rx="7" /></g><circle className="d-folha" cx="200" cy="110" r="6.5" /><circle className="d-cor" cx="200" cy="108.7" r="2.15" /><path className="d-cor" d="M196.23 114.81a3.77 3.25 0 0 1 7.54 0z" /><rect className="d-branca" x="211" y="105" width="30" height="4.5" rx="2.25" /><rect className="d-branca d-vazada" x="211" y="113" width="20" height="4" rx="2" /><rect className="d-branca d-vazada" x="196" y="125" width="36" height="4" rx="2" /></g></g>
                <g className="d-entra" style={{ '--k': 5.2 } as React.CSSProperties}><path className="d-seta" transform="translate(234 125.75) scale(1.25)" d="M3.2 1.8v11.4l3-2.8 2 4.6 2.3-1-2-4.5 4-.3z" /></g>
              </svg>
              <h3>{t.fichas[4].titulo}</h3>
              <p className="ficha__texto">{t.fichas[4].texto}</p>
              <p className="ficha__ferramenta"><span>{t.ferramenta}</span> {t.fichas[4].nome}</p>
            </li>
            <li className="ficha">
              <svg className="desenho" viewBox="0 0 360 216" aria-hidden="true">
                <path className="d-fio d-traca" style={{ '--k': 0 } as React.CSSProperties} pathLength="1" d="M68 54C98 54 92 108 122 108" />
                <path className="d-fio d-traca d-fio--neutro" style={{ '--k': 0.6 } as React.CSSProperties} pathLength="1" d="M68 108C98 108 92 108 122 108" />
                <path className="d-fio d-traca d-fio--neutro" style={{ '--k': 1.2 } as React.CSSProperties} pathLength="1" d="M68 162C98 162 92 108 122 108" />
                <g className="d-entra" style={{ '--k': 0 } as React.CSSProperties}><g className="d-sombra"><circle className="d-folha" cx="46" cy="54" r="21" /></g><path className="d-ic d-ic--cor" transform="translate(36 44) scale(1.25)" d="M2.4 3.2h11.2v7.4H7.6l-3.2 2.6v-2.6h-2z" /></g>
                <g className="d-entra" style={{ '--k': 0.6 } as React.CSSProperties}><g className="d-sombra"><circle className="d-folha" cx="46" cy="108" r="21" /></g><path className="d-ic d-ic--suave" transform="translate(36 98) scale(1.25)" d="M2.4 3.8h11.2v8.4H2.4zM2.6 4.4L8 8.6l5.4-4.2" /></g>
                <g className="d-entra" style={{ '--k': 1.2 } as React.CSSProperties}><g className="d-sombra"><circle className="d-folha" cx="46" cy="162" r="21" /></g><path className="d-ic d-ic--suave" transform="translate(36 152) scale(1.25)" d="M2.6 5h2.3l1.1-1.6h4L11.1 5h2.3v7.6H2.6zM8 6.6a2.3 2.3 0 1 0 0 4.6a2.3 2.3 0 0 0 0-4.6z" /></g>
                <g className="d-sombra"><rect className="d-folha" x="122" y="24" width="216" height="174" rx="12" /></g>
                <rect className="d-risco" x="122" y="52" width="216" height="1" />
                <text className="d-t d-t--m d-t--800" x="136" y="43">{t.desenhos[31]}</text>
                <rect className="d-suave" x="280" y="30" width="46" height="16" rx="8" />
                <text className="d-t d-t--pp d-t--cor d-t--meio" x="303" y="40.84">{t.desenhos[32]}</text>
                <g className="d-entra" style={{ '--k': 1.2 } as React.CSSProperties}><rect className="d-suave" x="128" y="57" width="204" height="40" rx="9" /><circle className="d-cor" cx="149" cy="77" r="12" /><circle className="d-branca" cx="149" cy="74.6" r="3.96" /><path className="d-branca" d="M142.04 85.88a6.96 6 0 0 1 13.92 0z" /><circle className="d-folha" cx="158" cy="86" r="7" /><path className="d-ic d-ic--cor" transform="translate(153.5 81.5) scale(0.56)" d="M2.4 3.2h11.2v7.4H7.6l-3.2 2.6v-2.6h-2z" /><rect className="d-tinta" x="172" y="68" width="62" height="5" rx="2.5" /><rect className="d-apagado" x="172" y="81" width="100" height="4.5" rx="2.25" /><text className="d-t d-t--pp d-t--600 d-t--suave d-t--fim" x="324" y="73">{t.desenhos[33]}</text><circle className="d-cor" cx="320" cy="84" r="3.5" /></g>
                <g className="d-entra" style={{ '--k': 2 } as React.CSSProperties}><circle className="d-coluna" cx="149" cy="121" r="12" /><circle className="d-apagado" cx="149" cy="118.6" r="3.96" /><path className="d-apagado" d="M142.04 129.88a6.96 6 0 0 1 13.92 0z" /><circle className="d-folha" cx="158" cy="130" r="7" /><path className="d-ic d-ic--cor" transform="translate(153.5 125.5) scale(0.56)" d="M2.4 3.8h11.2v8.4H2.4zM2.6 4.4L8 8.6l5.4-4.2" /><rect className="d-apagado" x="172" y="112" width="50" height="5" rx="2.5" /><rect className="d-linha" x="172" y="125" width="84" height="4.5" rx="2.25" /><text className="d-t d-t--pp d-t--600 d-t--suave d-t--fim" x="324" y="117">{t.desenhos[34]}</text></g>
                <g className="d-entra" style={{ '--k': 2.8 } as React.CSSProperties}><circle className="d-coluna" cx="149" cy="165" r="12" /><circle className="d-apagado" cx="149" cy="162.6" r="3.96" /><path className="d-apagado" d="M142.04 173.88a6.96 6 0 0 1 13.92 0z" /><circle className="d-folha" cx="158" cy="174" r="7" /><path className="d-ic d-ic--cor" transform="translate(153.5 169.5) scale(0.56)" d="M2.6 5h2.3l1.1-1.6h4L11.1 5h2.3v7.6H2.6zM8 6.6a2.3 2.3 0 1 0 0 4.6a2.3 2.3 0 0 0 0-4.6z" /><rect className="d-apagado" x="172" y="156" width="56" height="5" rx="2.5" /><rect className="d-linha" x="172" y="169" width="92" height="4.5" rx="2.25" /><text className="d-t d-t--pp d-t--600 d-t--suave d-t--fim" x="324" y="161">{t.desenhos[35]}</text></g>
              </svg>
              <h3>{t.fichas[5].titulo}</h3>
              <p className="ficha__texto">{t.fichas[5].texto}</p>
              <p className="ficha__ferramenta"><span>{t.ferramenta}</span> {t.fichas[5].nome}</p>
            </li>

            <li className="ficha">
              <svg className="desenho" viewBox="0 0 360 216" aria-hidden="true">
                <path className="d-fio d-traca d-fio--neutro" style={{ '--k': 0 } as React.CSSProperties} pathLength="1" d="M100 50C124 50 120 100 144 100" />
                <path className="d-fio d-traca d-fio--neutro" style={{ '--k': 0.5 } as React.CSSProperties} pathLength="1" d="M100 106C124 106 120 100 144 100" />
                <path className="d-fio d-traca" style={{ '--k': 1 } as React.CSSProperties} pathLength="1" d="M100 162C124 162 120 100 144 100" />
                <g className="d-entra" style={{ '--k': 0 } as React.CSSProperties}><g className="d-sombra"><rect className="d-folha" x="20" y="30" width="80" height="40" rx="10" /></g><path className="d-ic d-ic--suave" transform="translate(29 42)" d="M12.6 9.6A5.3 5.3 0 0 1 6.4 3.4a5.3 5.3 0 1 0 6.2 6.2z" /><text className="d-t d-t--pp d-t--suave d-t--caixa" x="52" y="46">{t.desenhos[36]}</text><text className="d-t d-t--m d-t--800" x="52" y="61">{t.desenhos[37]}</text></g>
                <g className="d-entra" style={{ '--k': 0.5 } as React.CSSProperties}><g className="d-sombra"><rect className="d-folha" x="20" y="86" width="80" height="40" rx="10" /></g><path className="d-ic d-ic--suave" transform="translate(29 98)" d="M12.6 9.6A5.3 5.3 0 0 1 6.4 3.4a5.3 5.3 0 1 0 6.2 6.2z" /><text className="d-t d-t--pp d-t--suave d-t--caixa" x="52" y="102">{t.desenhos[38]}</text><text className="d-t d-t--m d-t--800" x="52" y="117">{t.desenhos[39]}</text></g>
                <g className="d-entra" style={{ '--k': 1 } as React.CSSProperties}><g className="d-sombra"><rect className="d-folha" x="20" y="142" width="80" height="40" rx="10" /></g><path className="d-ic d-ic--cor" transform="translate(29 154)" d="M8 5.3a2.7 2.7 0 1 0 0 5.4a2.7 2.7 0 0 0 0-5.4zM8 1.8v1.4M8 12.8v1.4M1.8 8h1.4M12.8 8h1.4M3.6 3.6l1 1M11.4 11.4l1 1M3.6 12.4l1-1M11.4 4.6l1-1" /><text className="d-t d-t--pp d-t--suave d-t--caixa" x="52" y="158">{t.desenhos[40]}</text><text className="d-t d-t--m d-t--800" x="52" y="173">{t.desenhos[41]}</text></g>
                <path className="d-fio d-traca" style={{ '--k': 3 } as React.CSSProperties} pathLength="1" d="M200 100C224 100 216 66 240 66" />
                <g className="d-entra" style={{ '--k': 1.6 } as React.CSSProperties}><circle className="d-suave" cx="172" cy="100" r="36" /><g className="d-sombra d-sombra--alta"><circle className="d-cor" cx="172" cy="100" r="27" /></g><path className="d-branca" transform="translate(158 86) scale(1.75)" d="M8 1.4c.6 3.6 2.4 5.4 6 6c-3.6.6-5.4 2.4-6 6c-.6-3.6-2.4-5.4-6-6c3.6-.6 5.4-2.4 6-6z" /><text className="d-t d-t--p d-t--800 d-t--meio" x="172" y="153">{t.desenhos[42]}</text><rect className="d-ok-suave" x="146.5" y="159" width="51" height="16" rx="8" /><circle className="d-ok" cx="156.71" cy="167" r="3" /><text className="d-t d-t--pp d-t--ok d-t--meio" x="177" y="169.84">{t.desenhos[43]}</text></g>
                <g className="d-entra" style={{ '--k': 3.6 } as React.CSSProperties}><g className="d-sombra"><rect className="d-folha" x="240" y="38" width="100" height="56" rx="10" /></g><circle className="d-suave" cx="257" cy="56" r="9" /><circle className="d-cor" cx="257" cy="54.2" r="2.97" /><path className="d-cor" d="M251.78 62.66a5.22 4.5 0 0 1 10.44 0z" /><rect className="d-apagado" x="272" y="50" width="46" height="5" rx="2.5" /><rect className="d-linha" x="272" y="59" width="30" height="4" rx="2" /><rect className="d-ok-suave" x="249" y="71" width="74" height="16" rx="8" /><path className="d-ic d-ic--ok" transform="translate(255.03 73.5) scale(0.69)" d="M3.4 8.5l3 3 6.2-6.8" /><text className="d-t d-t--pp d-t--ok d-t--meio" x="293" y="81.84">{t.desenhos[44]}</text></g>
                <path className="d-fio d-traca" style={{ '--k': 4.4 } as React.CSSProperties} pathLength="1" d="M290 94V128" />
                <g className="d-entra" style={{ '--k': 5 } as React.CSSProperties}><g className="d-sombra"><rect className="d-folha" x="240" y="128" width="100" height="44" rx="10" /></g><circle className="d-cor" cx="260" cy="150" r="12" /><circle className="d-branca" cx="260" cy="147.6" r="3.96" /><path className="d-branca" d="M253.04 158.88a6.96 6 0 0 1 13.92 0z" /><text className="d-t d-t--p d-t--800" x="279" y="147">{t.desenhos[45]}</text><rect className="d-linha" x="279" y="153" width="40" height="4.5" rx="2.25" /></g>
              </svg>
              <h3>{t.fichas[6].titulo}</h3>
              <p className="ficha__texto">{t.fichas[6].texto}</p>
              <p className="ficha__ferramenta"><span>{t.ferramenta}</span> {t.fichas[6].nome}</p>
            </li>
            <li className="ficha">
              <svg className="desenho" viewBox="0 0 360 216" aria-hidden="true">
                <path className="d-fio d-traca" style={{ '--k': 0.6 } as React.CSSProperties} pathLength="1" d="M180 60V80" />
                <path className="d-fio d-traca" style={{ '--k': 1.6 } as React.CSSProperties} pathLength="1" d="M180 100V114" />
                <path className="d-fio d-traca" style={{ '--k': 2 } as React.CSSProperties} pathLength="1" d="M180 114H78a8 8 0 0 0-8 8V134" />
                <path className="d-fio d-traca" style={{ '--k': 2 } as React.CSSProperties} pathLength="1" d="M180 114V134" />
                <path className="d-fio d-traca" style={{ '--k': 2 } as React.CSSProperties} pathLength="1" d="M180 114H282a8 8 0 0 1 8 8V134" />
                <g className="d-sombra"><rect className="d-folha" x="104" y="20" width="152" height="40" rx="11" /></g>
                <circle className="d-cor" cx="126" cy="40" r="12" />
                <path className="d-branca" transform="translate(119.5 33.5) scale(0.81)" d="M9.4 1.6L3.8 9h3.6l-.9 5.4L12.2 7H8.5z" />
                <text className="d-t d-t--pp d-t--suave d-t--caixa" x="146" y="35">{t.desenhos[46]}</text>
                <text className="d-t d-t--p d-t--800" x="146" y="49">{t.desenhos[47]}</text>
                <g className="d-entra" style={{ '--k': 1 } as React.CSSProperties}><g className="d-sombra"><rect className="d-folha" x="130" y="80" width="100" height="20" rx="10" /></g><path className="d-ic" transform="translate(140.15 84.5) scale(0.69)" d="M8 2.2a5.8 5.8 0 1 0 0 11.6a5.8 5.8 0 0 0 0-11.6zM8 4.9V8l2.2 1.4" /><text className="d-t d-t--p d-t--meio" x="187" y="93.2">{t.desenhos[48]}</text></g>
                <g className="d-entra" style={{ '--k': 2.6 } as React.CSSProperties}><g className="d-sombra"><rect className="d-folha" x="20" y="134" width="100" height="56" rx="11" /></g><circle className="d-suave" cx="40" cy="154" r="11" /><path className="d-ic d-ic--cor" transform="translate(33.5 147.5) scale(0.81)" d="M2.4 3.8h11.2v8.4H2.4zM2.6 4.4L8 8.6l5.4-4.2" /><text className="d-t d-t--p d-t--800" x="57" y="157.2">{t.desenhos[49]}</text><rect className="d-linha" x="31" y="174" width="52" height="4.5" rx="2.25" /><circle className="d-ok" cx="106" cy="176" r="6.5" /><path className="d-branco" d="M103.27 176.26l2.08 2.21 3.64-4.29" /></g>
                <g className="d-entra" style={{ '--k': 3.2 } as React.CSSProperties}><g className="d-sombra"><rect className="d-folha" x="130" y="134" width="100" height="56" rx="11" /></g><circle className="d-suave" cx="150" cy="154" r="11" /><path className="d-ic d-ic--cor" transform="translate(143.5 147.5) scale(0.81)" d="M3 2.8h10v10.4H3zM5.4 8.2l1.9 1.9 3.4-3.9" /><text className="d-t d-t--p d-t--800" x="167" y="157.2">{t.desenhos[50]}</text><rect className="d-linha" x="141" y="174" width="52" height="4.5" rx="2.25" /><circle className="d-ok" cx="216" cy="176" r="6.5" /><path className="d-branco" d="M213.27 176.26l2.08 2.21 3.64-4.29" /></g>
                <g className="d-entra" style={{ '--k': 3.8 } as React.CSSProperties}><g className="d-sombra"><rect className="d-folha" x="240" y="134" width="100" height="56" rx="11" /></g><circle className="d-suave" cx="260" cy="154" r="11" /><path className="d-ic d-ic--cor" transform="translate(253.5 147.5) scale(0.81)" d="M3.8 11.4h8.4c-.9-.9-1.3-1.9-1.3-3.7a2.9 2.9 0 0 0-5.8 0c0 1.8-.4 2.8-1.3 3.7zM6.8 13.3a1.3 1.3 0 0 0 2.4 0" /><text className="d-t d-t--p d-t--800" x="277" y="157.2">{t.desenhos[51]}</text><rect className="d-linha" x="251" y="174" width="52" height="4.5" rx="2.25" /><circle className="d-ok" cx="326" cy="176" r="6.5" /><path className="d-branco" d="M323.27 176.26l2.08 2.21 3.64-4.29" /></g>
              </svg>
              <h3>{t.fichas[7].titulo}</h3>
              <p className="ficha__texto">{t.fichas[7].texto}</p>
              <p className="ficha__ferramenta"><span>{t.ferramenta}</span> {t.fichas[7].nome}</p>
            </li>
            <li className="ficha">
              <svg className="desenho" viewBox="0 0 360 216" aria-hidden="true">
                <g className="d-sombra"><rect className="d-folha" x="22" y="22" width="316" height="178" rx="12" /></g>
                <rect className="d-risco" x="22" y="52" width="316" height="1" />
                <text className="d-t d-t--m d-t--800" x="36" y="42">{t.desenhos[52]}</text>
                <rect className="d-coluna" x="280" y="29" width="46" height="16" rx="8" />
                <text className="d-t d-t--pp d-t--suave d-t--meio" x="303" y="39.84">{t.desenhos[53]}</text>
                <text className="d-t d-t--pp d-t--suave" x="36" y="72">{t.desenhos[54]}</text>
                <rect className="d-risco" x="36" y="100" width="172" height="1" />
                <rect className="d-risco" x="36" y="126" width="172" height="1" />
                <rect className="d-risco" x="36" y="152" width="172" height="1" />
                <rect className="d-linha" x="36" y="178" width="172" height="1" />
                <path className="d-area" d="M42 164L66 150L90 156L114 136L138 142L162 118L182 108L200 90V178H42z" />
                <path className="d-fio d-traca" style={{ '--k': 1 } as React.CSSProperties} pathLength="1" d="M42 164L66 150L90 156L114 136L138 142L162 118L182 108L200 90" />
                <g className="d-entra" style={{ '--k': 2.6 } as React.CSSProperties}><circle className="d-cor" cx="200" cy="90" r="5.5" /><circle className="d-branca" cx="200" cy="90" r="2.2" /><rect className="d-tinta" x="152" y="62" width="56" height="16" rx="8" /><text className="d-t d-t--pp d-t--claro d-t--meio" x="180" y="72.84">{t.desenhos[55]}</text></g>
                <rect className="d-campo" x="220" y="62" width="106" height="54" rx="9" />
                <circle className="d-contorno d-contorno--grosso" cx="246" cy="89" r="14" />
                <path className="d-fio d-fio--grosso d-traca" style={{ '--k': 2 } as React.CSSProperties} pathLength="1" d="M246 75A14 14 0 1 1 233.31 94.92" />
                <text className="d-t d-t--pp" x="270" y="86">{t.desenhos[56]}</text>
                <rect className="d-cor" x="270" y="93" width="34" height="5" rx="2.5" />
                <rect className="d-campo" x="220" y="124" width="106" height="64" rx="9" />
                <text className="d-t d-t--pp d-t--suave" x="230" y="138">{t.desenhos[57]}</text>
                <g className="d-entra" style={{ '--k': 3 } as React.CSSProperties}><circle className="d-cor" cx="234" cy="150" r="4.5" /><circle className="d-branca" cx="234" cy="149.1" r="1.49" /><path className="d-branca" d="M231.39 153.33a2.61 2.25 0 0 1 5.22 0z" /><rect className="d-cor" x="244" y="147" width="62" height="6" rx="3" /></g>
                <g className="d-entra" style={{ '--k': 3.5 } as React.CSSProperties}><circle className="d-coluna" cx="234" cy="164" r="4.5" /><circle className="d-apagado" cx="234" cy="163.1" r="1.49" /><path className="d-apagado" d="M231.39 167.33a2.61 2.25 0 0 1 5.22 0z" /><rect className="d-apagado" x="244" y="161" width="46" height="6" rx="3" /></g>
                <g className="d-entra" style={{ '--k': 4 } as React.CSSProperties}><circle className="d-coluna" cx="234" cy="178" r="4.5" /><circle className="d-apagado" cx="234" cy="177.1" r="1.49" /><path className="d-apagado" d="M231.39 181.33a2.61 2.25 0 0 1 5.22 0z" /><rect className="d-apagado" x="244" y="175" width="32" height="6" rx="3" /></g>
              </svg>
              <h3>{t.fichas[8].titulo}</h3>
              <p className="ficha__texto">{t.fichas[8].texto}</p>
              <p className="ficha__ferramenta"><span>{t.ferramenta}</span> {t.fichas[8].nome}</p>
            </li>

            <li className="ficha">
              <svg className="desenho" viewBox="0 0 360 216" aria-hidden="true">
                <rect className="d-coluna" x="58" y="18" width="244" height="40" rx="10" />
                <rect className="d-folha d-fundo2" x="46" y="26" width="268" height="40" rx="10" />
                <g className="d-sombra"><rect className="d-folha" x="34" y="34" width="292" height="206" rx="12" /></g>
                <circle className="d-suave" cx="62" cy="62" r="16" />
                <circle className="d-cor" cx="62" cy="58.8" r="5.28" />
                <path className="d-cor" d="M52.72 73.84a9.28 8 0 0 1 18.56 0z" />
                <text className="d-t d-t--800" x="86" y="59">{t.desenhos[58]}</text>
                <text className="d-t d-t--pp d-t--600 d-t--suave" x="86" y="72">{t.desenhos[59]}</text>
                <g className="d-entra" style={{ '--k': 1 } as React.CSSProperties}><circle className="d-coluna d-anel" cx="276" cy="62" r="9" /><circle className="d-apagado" cx="276" cy="60.2" r="2.97" /><path className="d-apagado" d="M270.78 68.66a5.22 4.5 0 0 1 10.44 0z" /><circle className="d-suave d-anel" cx="289" cy="62" r="9" /><circle className="d-cor" cx="289" cy="60.2" r="2.97" /><path className="d-cor" d="M283.78 68.66a5.22 4.5 0 0 1 10.44 0z" /><circle className="d-cor d-anel" cx="302" cy="62" r="9" /><circle className="d-branca" cx="302" cy="60.2" r="2.97" /><path className="d-branca" d="M296.78 68.66a5.22 4.5 0 0 1 10.44 0z" /></g>
                <rect className="d-risco" x="34" y="86" width="292" height="1" />
                <text className="d-t d-t--pp d-t--suave d-t--caixa" x="50" y="103">{t.desenhos[60]}</text>
                <g className="d-entra" style={{ '--k': 1.5 } as React.CSSProperties}><rect className="d-suave" x="50" y="110" width="63" height="18" rx="9" /><text className="d-t d-t--p d-t--cor d-t--meio" x="81.5" y="122.2">{t.desenhos[61]}</text></g>
                <g className="d-entra" style={{ '--k': 2 } as React.CSSProperties}><rect className="d-coluna" x="119" y="110" width="59" height="18" rx="9" /><text className="d-t d-t--p d-t--suave d-t--meio" x="148.5" y="122.2">{t.desenhos[62]}</text></g>
                <g className="d-entra" style={{ '--k': 2.5 } as React.CSSProperties}><rect className="d-coluna" x="184" y="110" width="41" height="18" rx="9" /><text className="d-t d-t--p d-t--suave d-t--meio" x="204.5" y="122.2">{t.desenhos[63]}</text></g>
                <text className="d-t d-t--pp d-t--suave d-t--caixa" x="50" y="148">{t.desenhos[64]}</text>
                <path className="d-contorno d-contorno--fino" d="M56 162V206" />
                <g className="d-entra" style={{ '--k': 3 } as React.CSSProperties}><circle className="d-cor d-anel" cx="56" cy="162" r="5" /><text className="d-t d-t--p" x="70" y="165.2">{t.desenhos[65]}</text><rect className="d-linha" x="122" y="159.5" width="96" height="5" rx="2.5" /><rect className="d-coluna" x="282" y="159.5" width="28" height="5" rx="2.5" /></g>
                <g className="d-entra" style={{ '--k': 3.6 } as React.CSSProperties}><circle className="d-apagado d-anel" cx="56" cy="184" r="5" /><text className="d-t d-t--p" x="70" y="187.2">{t.desenhos[27]}</text><rect className="d-linha" x="122" y="181.5" width="70" height="5" rx="2.5" /><rect className="d-coluna" x="282" y="181.5" width="28" height="5" rx="2.5" /></g>
                <g className="d-entra" style={{ '--k': 4.2 } as React.CSSProperties}><circle className="d-apagado d-anel" cx="56" cy="206" r="5" /><text className="d-t d-t--p" x="70" y="209.2">{t.desenhos[66]}</text><rect className="d-linha" x="122" y="203.5" width="84" height="5" rx="2.5" /><rect className="d-coluna" x="282" y="203.5" width="28" height="5" rx="2.5" /></g>
              </svg>
              <h3>{t.fichas[9].titulo}</h3>
              <p className="ficha__texto">{t.fichas[9].texto}</p>
              <p className="ficha__ferramenta"><span>{t.ferramenta}</span> {t.fichas[9].nome}</p>
            </li>
            <li className="ficha">
              <svg className="desenho" viewBox="0 0 360 216" aria-hidden="true">
                <defs><clipPath id="rec-11-1"><path d="M140 96V36a12 12 0 0 1 12-12h78a12 12 0 0 1 12 12V96z" /></clipPath></defs>
                <path className="d-pontos" d="M300 152C300 206 64 206 64 172" />
                <g className="d-sombra"><rect className="d-folha" x="20" y="44" width="92" height="126" rx="12" /></g>
                <path className="d-ic d-ic--cor" transform="translate(31 55) scale(0.81)" d="M2.6 3h10.8L9.2 8v4.6L6.8 11.4V8z" />
                <text className="d-t d-t--p d-t--800" x="49" y="64.69">{t.desenhos[67]}</text>
                <rect className="d-risco" x="20" y="74" width="92" height="1" />
                <circle className="d-coluna" cx="38" cy="94" r="9" />
                <circle className="d-apagado" cx="38" cy="92.2" r="2.97" />
                <path className="d-apagado" d="M32.78 100.66a5.22 4.5 0 0 1 10.44 0z" />
                <rect className="d-apagado" x="53" y="88" width="44" height="4.5" rx="2.25" />
                <rect className="d-linha" x="53" y="96" width="28" height="4" rx="2" />
                <circle className="d-coluna" cx="38" cy="120" r="9" />
                <circle className="d-apagado" cx="38" cy="118.2" r="2.97" />
                <path className="d-apagado" d="M32.78 126.66a5.22 4.5 0 0 1 10.44 0z" />
                <rect className="d-apagado" x="53" y="114" width="36" height="4.5" rx="2.25" />
                <rect className="d-linha" x="53" y="122" width="24" height="4" rx="2" />
                <circle className="d-coluna" cx="38" cy="146" r="9" />
                <circle className="d-apagado" cx="38" cy="144.2" r="2.97" />
                <path className="d-apagado" d="M32.78 152.66a5.22 4.5 0 0 1 10.44 0z" />
                <rect className="d-apagado" x="53" y="140" width="48" height="4.5" rx="2.25" />
                <rect className="d-linha" x="53" y="148" width="20" height="4" rx="2" />
                <path className="d-fio d-traca" style={{ '--k': 0.4 } as React.CSSProperties} pathLength="1" d="M112 106H140" />
                <g className="d-entra" style={{ '--k': 1 } as React.CSSProperties}><g className="d-sombra"><rect className="d-folha" x="140" y="24" width="102" height="160" rx="12" /></g><g clipPath="url(#rec-11-1)"><svg x="140" y="24" width="102" height="72" viewBox="620 380 270 190.59"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg><rect className="d-tom--verde" x="140" y="24" width="102" height="72" /></g><rect className="d-tinta" x="152" y="108" width="60" height="5" rx="2.5" /><rect className="d-linha" x="152" y="120" width="78" height="4.5" rx="2.25" /><rect className="d-linha" x="152" y="129" width="54" height="4.5" rx="2.25" /><rect className="d-cor" x="152" y="146" width="78" height="24" rx="7" /><text className="d-t d-t--pp d-t--claro d-t--meio" x="191" y="160.84">{t.desenhos[68]}</text></g>
                <g className="d-entra" style={{ '--k': 1.6 } as React.CSSProperties}><g className="d-sombra"><circle className="d-cor" cx="242" cy="28" r="12" /></g><path className="d-ic d-ic--claro" transform="translate(235.5 21.5) scale(0.81)" d="M13.8 2.2L2.2 6.9l4.6 2.2zM13.8 2.2L9 13.8 6.8 9.1" /></g>
                <path className="d-fio d-traca" style={{ '--k': 2.4 } as React.CSSProperties} pathLength="1" d="M242 106H270" />
                <g className="d-entra" style={{ '--k': 3 } as React.CSSProperties}><g className="d-sombra"><circle className="d-folha" cx="302" cy="96" r="24" /></g><circle className="d-cor" cx="302" cy="96" r="19" /><circle className="d-branca" cx="302" cy="92.2" r="6.27" /><path className="d-branca" d="M290.98 110.06a11.02 9.5 0 0 1 22.04 0z" /><circle className="d-folha" cx="319" cy="111" r="9.5" /><circle className="d-ok" cx="319" cy="111" r="7.5" /><path className="d-branco" d="M315.85 111.3l2.4 2.55 4.2-4.95" /><rect className="d-ok-suave" x="268.5" y="130" width="67" height="18" rx="9" /><text className="d-t d-t--p d-t--ok d-t--meio" x="302" y="142.2">{t.desenhos[69]}</text></g>
                <g className="d-entra" style={{ '--k': 4 } as React.CSSProperties}><g className="d-sombra"><circle className="d-folha" cx="182" cy="197" r="11" /></g><path className="d-ic d-ic--cor" transform="translate(175.5 190.5) scale(0.81)" d="M12.9 8a4.9 4.9 0 1 1-1.5-3.5M11.6 1.8v2.9H8.7" /></g>
              </svg>
              <h3>{t.fichas[10].titulo}</h3>
              <p className="ficha__texto">{t.fichas[10].texto}</p>
              <p className="ficha__ferramenta"><span>{t.ferramenta}</span> {t.fichas[10].nome}</p>
            </li>
            <li className="ficha">
              <svg className="desenho" viewBox="0 0 360 216" aria-hidden="true">
                <defs><clipPath id="rec-12-1"><rect x="36" y="64" width="140" height="92" rx="8" /></clipPath></defs>
                <g className="d-sombra"><rect className="d-folha" x="24" y="28" width="312" height="212" rx="12" /></g>
                <circle className="d-apagado" cx="37" cy="41" r="2.5" />
                <circle className="d-apagado" cx="45" cy="41" r="2.5" />
                <circle className="d-apagado" cx="53" cy="41" r="2.5" />
                <rect className="d-risco" x="24" y="54" width="312" height="1" />
                <rect className="d-coluna" x="72" y="34" width="150" height="14" rx="7" />
                <path className="d-ic d-ic--suave" transform="translate(77 36.5) scale(0.56)" d="M4.3 7.4h7.4v5.8H4.3zM5.9 7.4V5.6a2.1 2.1 0 0 1 4.2 0v1.8" />
                <text className="d-t d-t--pp d-t--600 d-t--suave" x="89" y="43.84">{t.desenhos[70]}</text>
                <g clipPath="url(#rec-12-1)"><svg x="36" y="64" width="140" height="92" viewBox="480 40 400 262.86"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg></g>
                <rect className="d-tinta" x="36" y="168" width="118" height="6" rx="3" />
                <rect className="d-linha" x="36" y="181" width="86" height="5" rx="2.5" />
                <rect className="d-linha" x="36" y="192" width="104" height="5" rx="2.5" />
                <g className="d-entra" style={{ '--k': 1 } as React.CSSProperties}><rect className="d-campo" x="190" y="64" width="134" height="22" rx="6" /><text className="d-t d-t--p d-t--600 d-t--suave" x="200" y="78.19">{t.desenhos[71]}</text></g>
                <g className="d-entra" style={{ '--k': 1.6 } as React.CSSProperties}><rect className="d-campo" x="190" y="92" width="134" height="22" rx="6" /><text className="d-t d-t--p d-t--600 d-t--suave" x="200" y="106.2">{t.desenhos[72]}</text></g>
                <g className="d-entra" style={{ '--k': 2.2 } as React.CSSProperties}><rect className="d-campo" x="190" y="120" width="134" height="22" rx="6" /><text className="d-t d-t--p d-t--600 d-t--suave" x="200" y="134.2">{t.desenhos[73]}</text><path className="d-ic d-ic--suave" transform="translate(304 125) scale(0.75)" d="M8 2.2a5.8 5.8 0 1 0 0 11.6a5.8 5.8 0 0 0 0-11.6zM2.4 8h11.2M8 2.2c-2.4 2-2.4 9.6 0 11.6c2.4-2 2.4-9.6 0-11.6z" /></g>
                <g className="d-entra" style={{ '--k': 3 } as React.CSSProperties}><rect className="d-cor" x="190" y="150" width="134" height="24" rx="7" /><text className="d-t d-t--p d-t--claro d-t--meio" x="257" y="165.2">{t.desenhos[74]}</text></g>
                <g className="d-entra" style={{ '--k': 4 } as React.CSSProperties}><path className="d-seta" transform="translate(307 164.75) scale(1.25)" d="M3.2 1.8v11.4l3-2.8 2 4.6 2.3-1-2-4.5 4-.3z" /></g>
                <g className="d-entra" style={{ '--k': 5 } as React.CSSProperties}><g className="d-sombra d-sombra--alta"><rect className="d-folha" x="226" y="8" width="122" height="36" rx="10" /></g><circle className="d-cor" cx="244" cy="26" r="10" /><circle className="d-branca" cx="244" cy="24" r="3.3" /><path className="d-branca" d="M238.2 33.4a5.8 5 0 0 1 11.6 0z" /><text className="d-t d-t--p d-t--800" x="260" y="23">{t.desenhos[75]}</text><circle className="d-ok" cx="263" cy="32" r="2.5" /><text className="d-t d-t--pp d-t--600 d-t--ok" x="269" y="35">{t.desenhos[44]}</text></g>
              </svg>
              <h3>{t.fichas[11].titulo}</h3>
              <p className="ficha__texto">{t.fichas[11].texto}</p>
              <p className="ficha__ferramenta"><span>{t.ferramenta}</span> {t.fichas[11].nome}</p>
            </li>

            <li className="ficha">
              <svg className="desenho" viewBox="0 0 360 216" aria-hidden="true">
                <g className="d-sombra"><rect className="d-folha" x="26" y="20" width="124" height="178" rx="12" /></g>
                <text className="d-t d-t--pp d-t--suave d-t--meio d-t--caixa" x="88" y="38">{t.desenhos[76]}</text>
                <path className="d-tinta" d="M78 50h4v4h-4zM90 50h4v4h-4zM94 50h4v4h-4zM78 54h8v4h-8zM82 58h4v4h-4zM86 58h4v4h-4zM78 62h4v4h-4zM90 62h4v4h-4zM94 62h4v4h-4zM94 66h4v4h-4zM86 70h4v4h-4zM90 70h8v4h-8zM82 74h8v4h-8zM94 74h4v4h-4zM90 78h8v4h-8zM46 82h8v4h-8zM58 82h4v4h-4zM78 82h4v4h-4zM90 82h8v4h-8zM102 82h8v4h-8zM114 82h4v4h-4zM118 82h12v4h-12zM50 86h8v4h-8zM66 86h4v4h-4zM70 86h4v4h-4zM78 86h4v4h-4zM90 86h4v4h-4zM94 86h8v4h-8zM110 86h16v4h-16zM126 86h4v4h-4zM54 90h4v4h-4zM58 90h4v4h-4zM70 90h8v4h-8zM78 90h4v4h-4zM82 90h4v4h-4zM94 90h8v4h-8zM102 90h16v4h-16zM122 90h4v4h-4zM46 94h4v4h-4zM54 94h8v4h-8zM62 94h8v4h-8zM70 94h4v4h-4zM74 94h4v4h-4zM78 94h12v4h-12zM90 94h8v4h-8zM110 94h4v4h-4zM114 94h8v4h-8zM126 94h4v4h-4zM46 98h8v4h-8zM70 98h8v4h-8zM78 98h4v4h-4zM82 98h24v4h-24zM114 98h4v4h-4zM126 98h4v4h-4zM82 102h4v4h-4zM90 102h8v4h-8zM110 102h8v4h-8zM86 106h16v4h-16zM102 106h20v4h-20zM78 110h4v4h-4zM86 110h12v4h-12zM98 110h8v4h-8zM106 110h4v4h-4zM110 110h4v4h-4zM118 110h8v4h-8zM78 114h8v4h-8zM102 114h16v4h-16zM122 114h8v4h-8zM90 118h4v4h-4zM94 118h4v4h-4zM106 118h8v4h-8zM114 118h8v4h-8zM126 118h4v4h-4zM82 122h8v4h-8zM106 122h8v4h-8zM114 122h4v4h-4zM118 122h4v4h-4zM122 122h4v4h-4zM86 126h4v4h-4zM90 126h4v4h-4zM98 126h4v4h-4zM102 126h4v4h-4zM110 126h4v4h-4zM122 126h8v4h-8zM82 130h12v4h-12zM94 130h4v4h-4zM98 130h8v4h-8zM114 130h12v4h-12zM126 130h4v4h-4z" />
                <rect className="d-olho" x="48" y="52" width="24" height="24" rx="2.5" />
                <rect className="d-tinta" x="54" y="58" width="12" height="12" rx="1.5" />
                <rect className="d-olho" x="104" y="52" width="24" height="24" rx="2.5" />
                <rect className="d-tinta" x="110" y="58" width="12" height="12" rx="1.5" />
                <rect className="d-olho" x="48" y="108" width="24" height="24" rx="2.5" />
                <rect className="d-tinta" x="54" y="114" width="12" height="12" rx="1.5" />
                <g className="d-entra" style={{ '--k': 1 } as React.CSSProperties}><path className="d-fio" d="M40 60V50a6 6 0 0 1 6-6h10M120 44h10a6 6 0 0 1 6 6v10M136 124v10a6 6 0 0 1-6 6h-10M56 140H46a6 6 0 0 1-6-6v-10" /><rect className="d-leitura" x="40" y="78" width="96" height="22" rx="0" /><rect className="d-cor" x="38" y="99" width="100" height="2.5" rx="1.25" /></g>
                <text className="d-t d-t--pp d-t--600 d-t--suave d-t--meio" x="88" y="164">{t.desenhos[77]}</text>
                <rect className="d-linha" x="63" y="174" width="50" height="4.5" rx="2.25" />
                <path className="d-fio d-traca" style={{ '--k': 2 } as React.CSSProperties} pathLength="1" d="M150 96C184 96 180 68 214 68" />
                <g className="d-entra" style={{ '--k': 3 } as React.CSSProperties}><g className="d-sombra"><rect className="d-folha" x="214" y="40" width="126" height="56" rx="11" /></g><circle className="d-suave" cx="235" cy="68" r="13" /><circle className="d-cor" cx="235" cy="65.4" r="4.29" /><path className="d-cor" d="M227.46 77.62a7.54 6.5 0 0 1 15.08 0z" /><text className="d-t d-t--p d-t--800" x="255" y="65">{t.desenhos[78]}</text><rect className="d-linha" x="255" y="72" width="52" height="4.5" rx="2.25" /><circle className="d-folha" cx="334" cy="44" r="10" /><circle className="d-ok" cx="334" cy="44" r="8" /><path className="d-branco" d="M330.64 44.32l2.56 2.72 4.48-5.28" /></g>
                <path className="d-fio d-traca" style={{ '--k': 4 } as React.CSSProperties} pathLength="1" d="M277 96V124" />
                <g className="d-entra" style={{ '--k': 4.4 } as React.CSSProperties}><g className="d-sombra"><circle className="d-cor" cx="277" cy="110" r="9.5" /></g><path className="d-branca" transform="translate(271.5 104.5) scale(0.69)" d="M9.4 1.6L3.8 9h3.6l-.9 5.4L12.2 7H8.5z" /></g>
                <g className="d-entra" style={{ '--k': 5 } as React.CSSProperties}><g className="d-sombra"><rect className="d-folha" x="214" y="124" width="126" height="56" rx="11" /></g><circle className="d-suave" cx="235" cy="152" r="13" /><path className="d-ic d-ic--cor" transform="translate(227.5 144.5) scale(0.94)" d="M2.4 3.8h11.2v8.4H2.4zM2.6 4.4L8 8.6l5.4-4.2" /><text className="d-t d-t--p d-t--800" x="255" y="149">{t.desenhos[49]}</text><text className="d-t d-t--pp d-t--600 d-t--suave" x="255" y="161">{t.desenhos[79]}</text></g>
              </svg>
              <h3>{t.fichas[12].titulo}</h3>
              <p className="ficha__texto">{t.fichas[12].texto}</p>
              <p className="ficha__ferramenta"><span>{t.ferramenta}</span> {t.fichas[12].nome}</p>
            </li>
            <li className="ficha">
              <svg className="desenho" viewBox="0 0 360 216" aria-hidden="true">
                <g className="d-sombra"><rect className="d-folha" x="22" y="22" width="316" height="182" rx="12" /></g>
                <rect className="d-risco" x="22" y="50" width="316" height="1" />
                <path className="d-ic d-ic--cor" transform="translate(34 28.5) scale(0.94)" d="M2.6 3.8h10.8v9.4H2.6zM2.6 6.8h10.8M5.4 2.4v2.6M10.6 2.4v2.6" />
                <text className="d-t d-t--m d-t--800" x="55" y="41">{t.desenhos[80]}</text>
                <circle className="d-tinta d-anel" cx="288" cy="36" r="8.5" />
                <circle className="d-branca" cx="288" cy="34.3" r="2.81" />
                <path className="d-branca" d="M283.07 42.29a4.93 4.25 0 0 1 9.86 0z" />
                <circle className="d-cor d-anel" cx="301" cy="36" r="8.5" />
                <circle className="d-branca" cx="301" cy="34.3" r="2.81" />
                <path className="d-branca" d="M296.07 42.29a4.93 4.25 0 0 1 9.86 0z" />
                <circle className="d-suave d-anel" cx="314" cy="36" r="8.5" />
                <circle className="d-cor" cx="314" cy="34.3" r="2.81" />
                <path className="d-cor" d="M309.07 42.29a4.93 4.25 0 0 1 9.86 0z" />
                <text className="d-t d-t--p d-t--suave d-t--meio" x="88" y="68.19">{t.desenhos[81]}</text>
                <text className="d-t d-t--p d-t--suave d-t--meio" x="141" y="68.19">{t.desenhos[82]}</text>
                <circle className="d-cor" cx="194" cy="65" r="9" />
                <text className="d-t d-t--p d-t--claro d-t--meio" x="194" y="68.19">{t.desenhos[83]}</text>
                <text className="d-t d-t--p d-t--suave d-t--meio" x="247" y="68.19">{t.desenhos[84]}</text>
                <text className="d-t d-t--p d-t--suave d-t--meio" x="300" y="68.19">{t.desenhos[85]}</text>
                <rect className="d-risco" x="64" y="82" width="262" height="1" />
                <text className="d-t d-t--pp d-t--600 d-t--suave" x="34" y="84.84">{t.desenhos[86]}</text>
                <rect className="d-risco" x="64" y="110" width="262" height="1" />
                <text className="d-t d-t--pp d-t--600 d-t--suave" x="34" y="112.84">{t.desenhos[87]}</text>
                <rect className="d-risco" x="64" y="138" width="262" height="1" />
                <text className="d-t d-t--pp d-t--600 d-t--suave" x="34" y="140.84">{t.desenhos[88]}</text>
                <rect className="d-risco" x="64" y="166" width="262" height="1" />
                <text className="d-t d-t--pp d-t--600 d-t--suave" x="34" y="168.84">{t.desenhos[89]}</text>
                <g className="d-entra" style={{ '--k': 0.5 } as React.CSSProperties}><rect className="d-suave" x="64" y="86" width="48" height="24" rx="6" /><circle className="d-cor" cx="74" cy="96" r="5.5" /><circle className="d-branca" cx="74" cy="94.9" r="1.82" /><path className="d-branca" d="M70.81 100.07a3.19 2.75 0 0 1 6.38 0z" /><rect className="d-cor" x="83" y="93.5" width="20" height="4.5" rx="2.25" /></g>
                <g className="d-entra" style={{ '--k': 0.9 } as React.CSSProperties}><rect className="d-tinta" x="64" y="142" width="48" height="22" rx="6" /><circle className="d-folha" cx="74" cy="152" r="5.5" /><circle className="d-cor" cx="74" cy="150.9" r="1.82" /><path className="d-cor" d="M70.81 156.07a3.19 2.75 0 0 1 6.38 0z" /><rect className="d-branca d-vazada" x="83" y="149.5" width="16" height="4.5" rx="2.25" /></g>
                <g className="d-entra" style={{ '--k': 1.3 } as React.CSSProperties}><rect className="d-cor" x="117" y="100" width="48" height="36" rx="6" /><circle className="d-folha" cx="127" cy="110" r="5.5" /><circle className="d-cor" cx="127" cy="108.9" r="1.82" /><path className="d-cor" d="M123.81 114.07a3.19 2.75 0 0 1 6.38 0z" /><rect className="d-branca" x="136" y="107.5" width="22" height="4.5" rx="2.25" /></g>
                <g className="d-entra" style={{ '--k': 1.7 } as React.CSSProperties}><rect className="d-tinta" x="170" y="86" width="48" height="22" rx="6" /><circle className="d-folha" cx="180" cy="96" r="5.5" /><circle className="d-cor" cx="180" cy="94.9" r="1.82" /><path className="d-cor" d="M176.81 100.07a3.19 2.75 0 0 1 6.38 0z" /><rect className="d-branca d-vazada" x="189" y="93.5" width="18" height="4.5" rx="2.25" /></g>
                <g className="d-entra" style={{ '--k': 2.1 } as React.CSSProperties}><rect className="d-suave" x="170" y="128" width="48" height="34" rx="6" /><circle className="d-cor" cx="180" cy="138" r="5.5" /><circle className="d-branca" cx="180" cy="136.9" r="1.82" /><path className="d-branca" d="M176.81 142.07a3.19 2.75 0 0 1 6.38 0z" /><rect className="d-cor" x="189" y="135.5" width="20" height="4.5" rx="2.25" /></g>
                <g className="d-entra" style={{ '--k': 2.5 } as React.CSSProperties}><rect className="d-cor" x="223" y="114" width="48" height="24" rx="6" /><circle className="d-folha" cx="233" cy="124" r="5.5" /><circle className="d-cor" cx="233" cy="122.9" r="1.82" /><path className="d-cor" d="M229.81 128.07a3.19 2.75 0 0 1 6.38 0z" /><rect className="d-branca" x="242" y="121.5" width="16" height="4.5" rx="2.25" /></g>
                <g className="d-entra" style={{ '--k': 2.9 } as React.CSSProperties}><rect className="d-suave" x="276" y="86" width="48" height="36" rx="6" /><circle className="d-cor" cx="286" cy="96" r="5.5" /><circle className="d-branca" cx="286" cy="94.9" r="1.82" /><path className="d-branca" d="M282.81 100.07a3.19 2.75 0 0 1 6.38 0z" /><rect className="d-cor" x="295" y="93.5" width="22" height="4.5" rx="2.25" /></g>
                <g className="d-entra" style={{ '--k': 3.3 } as React.CSSProperties}><rect className="d-tinta" x="276" y="150" width="48" height="22" rx="6" /><circle className="d-folha" cx="286" cy="160" r="5.5" /><circle className="d-cor" cx="286" cy="158.9" r="1.82" /><path className="d-cor" d="M282.81 164.07a3.19 2.75 0 0 1 6.38 0z" /><rect className="d-branca d-vazada" x="295" y="157.5" width="18" height="4.5" rx="2.25" /></g>
                <g className="d-entra" style={{ '--k': 4.5 } as React.CSSProperties}><g className="d-sombra d-sombra--alta"><rect className="d-folha" x="226" y="170" width="124" height="38" rx="11" /></g><circle className="d-cor" cx="246" cy="189" r="11" /><path className="d-ic d-ic--claro" transform="translate(239.5 182.5) scale(0.81)" d="M3.8 11.4h8.4c-.9-.9-1.3-1.9-1.3-3.7a2.9 2.9 0 0 0-5.8 0c0 1.8-.4 2.8-1.3 3.7zM6.8 13.3a1.3 1.3 0 0 0 2.4 0" /><text className="d-t d-t--p d-t--800" x="264" y="186">{t.desenhos[90]}</text><text className="d-t d-t--pp d-t--600 d-t--suave" x="264" y="198">{t.desenhos[91]}</text></g>
              </svg>
              <h3>{t.fichas[13].titulo}</h3>
              <p className="ficha__texto">{t.fichas[13].texto}</p>
              <p className="ficha__ferramenta"><span>{t.ferramenta}</span> {t.fichas[13].nome}</p>
            </li>
            <li className="ficha">
              <svg className="desenho" viewBox="0 0 360 216" aria-hidden="true">
                <defs><clipPath id="rec-15-1"><rect x="32" y="73" width="28" height="28" rx="6" /></clipPath><clipPath id="rec-15-2"><rect x="32" y="110" width="28" height="28" rx="6" /></clipPath><clipPath id="rec-15-3"><rect x="32" y="147" width="28" height="28" rx="6" /></clipPath><clipPath id="rec-15-4"><rect x="172" y="50" width="124" height="92" rx="0" /></clipPath></defs>
                <g className="d-sombra"><rect className="d-folha" x="20" y="34" width="130" height="152" rx="12" /></g>
                <path className="d-ic d-ic--cor" transform="translate(31 43) scale(0.81)" d="M2.6 3.8h10.8v9.4H2.6zM2.6 6.8h10.8M5.4 2.4v2.6M10.6 2.4v2.6" />
                <text className="d-t d-t--p d-t--800" x="49" y="52.7">{t.desenhos[92]}</text>
                <rect className="d-risco" x="20" y="64" width="130" height="1" />
                <rect className="d-suave" x="26" y="69" width="118" height="36" rx="8" />
                <g clipPath="url(#rec-15-1)"><svg x="32" y="73" width="28" height="28" viewBox="470 40 300 300"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg></g>
                <text className="d-t d-t--pp" x="68" y="85">{t.desenhos[93]}</text>
                <rect className="d-apagado" x="68" y="91" width="48" height="4.5" rx="2.25" />
                <g clipPath="url(#rec-15-2)"><svg x="32" y="110" width="28" height="28" viewBox="640 330 250 250"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg><rect className="d-tom--escura" x="32" y="110" width="28" height="28" /></g>
                <text className="d-t d-t--pp" x="68" y="122">{t.desenhos[94]}</text>
                <rect className="d-linha" x="68" y="128" width="40" height="4.5" rx="2.25" />
                <g clipPath="url(#rec-15-3)"><svg x="32" y="147" width="28" height="28" viewBox="620 380 270 270"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg><rect className="d-tom--verde" x="32" y="147" width="28" height="28" /></g>
                <text className="d-t d-t--pp" x="68" y="159">{t.desenhos[95]}</text>
                <rect className="d-linha" x="68" y="165" width="44" height="4.5" rx="2.25" />
                <path className="d-fio d-traca" style={{ '--k': 0.6 } as React.CSSProperties} pathLength="1" d="M150 87C162 87 160 70 172 70" />
                <g className="d-entra" style={{ '--k': 1 } as React.CSSProperties}><g className="d-sombra"><rect className="d-folha" x="172" y="16" width="124" height="190" rx="12" /></g><circle className="d-cor" cx="188" cy="34" r="9" /><circle className="d-branca" cx="188" cy="32.2" r="2.97" /><path className="d-branca" d="M182.78 40.66a5.22 4.5 0 0 1 10.44 0z" /><rect className="d-apagado" x="203" y="28" width="46" height="5" rx="2.5" /><rect className="d-linha" x="203" y="37" width="30" height="4" rx="2" /><g clipPath="url(#rec-15-4)"><svg x="172" y="50" width="124" height="92" viewBox="450 30 380 281.94"><image href="/homio-stones/pedra-900.webp" width="900" height="675" /></svg></g><path className="d-cor" transform="translate(181 149)" d="M8 13.2C4.5 10.7 2.9 8.9 2.9 6.7a2.7 2.7 0 0 1 5.1-1.3a2.7 2.7 0 0 1 5.1 1.3c0 2.2-1.6 4-5.1 6.5z" /><text className="d-t d-t--p" x="200" y="160.2">{t.desenhos[96]}</text><path className="d-ic" transform="translate(226 149)" d="M2.6 3.4h10.8v7H8.2l-2.9 2.4v-2.4H2.6z" /><text className="d-t d-t--p" x="245" y="160.2">{t.desenhos[97]}</text><rect className="d-linha" x="182" y="174" width="96" height="4.5" rx="2.25" /><rect className="d-linha" x="182" y="184" width="62" height="4.5" rx="2.25" /></g>
                <g className="d-entra" style={{ '--k': 3 } as React.CSSProperties}><g className="d-sombra d-sombra--alta"><path className="d-cor" d="M238 110h100a10 10 0 0 1 10 10v10a10 10 0 0 1-10 10h-86l-12 9v-9h-2a10 10 0 0 1-10-10v-10a10 10 0 0 1 10-10z" /></g><path className="d-branca" transform="translate(236 119.5) scale(0.69)" d="M8 1.4c.6 3.6 2.4 5.4 6 6c-3.6.6-5.4 2.4-6 6c-.6-3.6-2.4-5.4-6-6c3.6-.6 5.4-2.4 6-6z" /><text className="d-t d-t--pp d-t--claro" x="251" y="127.84">{t.desenhos[98]}</text></g>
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

// Do index.html para os componentes React do site da Homio. Usado pelo gerar.cjs.
//
// A conversão é direta: o componente monta o mesmo HTML daqui, elemento por
// elemento. Mudam só o jeito de escrever (className, style em objeto), os textos
// (que vão para o i18n, ver textos.cjs), o endereço da foto de pedra e o botão
// final, que no site é um <Link> para a agenda dele.

const parse5 = require('parse5');

const FOTO_DAQUI = 'assets/pedra/pedra-900.webp';
const FOTO_LA = '/homio-stones/pedra-900.webp';
const AGENDA_DAQUI = 'https://www.homio.com.br/agendar-demo';
const AGENDA_LA = '/agendar-demo';

// Os números dos blocos são só desenho: iguais nos dois idiomas
const LITERAIS = new Set(['01', '02', '03', '04']);
// Onde uma quebra de linha do HTML vale um espaço entre palavras
const CORRIDOS = new Set(['p', 'h1', 'h2', 'h3', 'h4', 'dt', 'dd', 'summary']);
// Como cada atributo se escreve no React. Atributo de SVG com hífen só passa se estiver aqui
const ATRIBUTOS = { class: 'className', tabindex: 'tabIndex', 'clip-path': 'clipPath' };
const BRANCO = /[ \t\r\n]/;

const ehTexto = (no) => no.nodeName === '#text';
const ehComentario = (no) => no.nodeName === '#comment';
const atributo = (no, nome) => (no.attrs || []).find((a) => a.name === nome)?.value;
const classes = (no) => (atributo(no, 'class') || '').split(/\s+/);

function procurar(no, teste) {
  for (const filho of no.childNodes || []) {
    if (filho.attrs && teste(filho)) return filho;
    const achado = procurar(filho, teste);
    if (achado) return achado;
  }
  return null;
}

/** Abre o index.html e devolve uma função que acha um elemento por "#id" ou ".classe". */
function abrir(html) {
  const documento = parse5.parse(html, { sourceCodeLocationInfo: true });
  return (seletor) => {
    const nome = seletor.slice(1);
    const no = procurar(documento, (n) => (seletor[0] === '#' ? atributo(n, 'id') === nome : classes(n).includes(nome)));
    if (!no) throw new Error(`Não achei ${seletor} no index.html.`);
    return no;
  };
}

/** 'fichas.0.titulo' → t.fichas[0].titulo */
const acesso = (chave) => 't' + chave.split('.').map((p) => (/^\d+$/.test(p) ? `[${p}]` : `.${p}`)).join('');

function converter(no, { nome, textos }) {
  const chaveDe = new Map(textos.map(([chave, pt]) => [pt, chave]));
  const usadas = new Set();
  const usa = { t: false, link: false, css: false };
  const problemas = [];

  function traduzir(texto, linha) {
    const chave = chaveDe.get(texto);
    if (!chave) {
      problemas.push(`${nome}, linha ${linha} do index.html: "${texto}" não está em textos.cjs`);
      return '{/* FALTA O TEXTO */}';
    }
    usadas.add(chave);
    usa.t = true;
    return `{${acesso(chave)}}`;
  }

  function estilo(valor) {
    usa.css = true;
    const pares = valor.split(';').map((p) => p.trim()).filter(Boolean).map((p) => {
      const [, prop, v] = p.match(/^(--[\w-]+)\s*:\s*(.+)$/) || [];
      if (!prop) throw new Error(`${nome}: style="${valor}" tem mais do que variáveis; pôr no CSS.`);
      return `'${prop}': ${/^-?[\d.]+$/.test(v) ? Number(v) : `'${v}'`}`;
    });
    return `style={{ ${pares.join(', ')} } as React.CSSProperties}`;
  }

  function atributos(el) {
    const linha = el.sourceCodeLocation.startLine;
    return el.attrs.map(({ name, value }) => {
      if (name === 'style') return estilo(value);
      if (name === 'open') return 'open';
      if (name === 'tabindex') return `tabIndex={${value}}`;
      if (name === 'aria-label') return `aria-label=${traduzir(value, linha)}`;
      if (name === 'href') {
        if (value === AGENDA_DAQUI) return `to={comIdioma('${AGENDA_LA}')}`;
        if (value === FOTO_DAQUI) return `href="${FOTO_LA}"`;
        if (value.startsWith('https://wa.me/')) return `href=${traduzir(value, linha)}`;
        if (!value.startsWith('#')) throw new Error(`${nome}: link para ${value}: dizer em html.cjs o que ele vira no site.`);
      }
      // O React escreve stroke-width como strokeWidth, e o TypeScript não acusa a troca
      if (name.includes('-') && !/^(aria|data)-/.test(name) && !ATRIBUTOS[name]) throw new Error(`${nome}: atributo ${name}: dizer em html.cjs como ele se escreve no React.`);
      if (/[{}"]/.test(value)) throw new Error(`${nome}: atributo ${name} com aspas ou chaves.`);
      return `${ATRIBUTOS[name] || name}="${value}"`;
    }).map((a) => ` ${a}`).join('');
  }

  // Os pedaços de um texto, na ordem: ' ' (espaço), '\n' (quebra), '\n\n' (linha
  // em branco) e o miolo
  function pedacos(no) {
    const v = no.value;
    let a = 0;
    let b = v.length;
    while (a < b && BRANCO.test(v[a])) a++;
    while (b > a && BRANCO.test(v[b - 1])) b--;
    const vao = (s) => {
      const quebras = s.split('\n').length - 1;
      return quebras > 1 ? ['\n\n'] : quebras ? ['\n'] : s ? [' '] : [];
    };
    if (a === b) return vao(v);
    const miolo = v.slice(a, b).replace(/[ \t\r\n]+/g, ' ');
    const literal = LITERAIS.has(miolo) || !/[\p{L}\p{N}\p{Sc}]/u.test(miolo);
    const linha = no.sourceCodeLocation.startLine;
    return [...vao(v.slice(0, a)), literal ? miolo : traduzir(miolo, linha), ...vao(v.slice(b))];
  }

  // Devolve o elemento em linhas de TSX
  function escrever(el, recuo) {
    const etiqueta = atributo(el, 'href') === AGENDA_DAQUI ? 'Link' : el.tagName;
    if (etiqueta === 'Link') usa.link = true;
    const abre = `<${etiqueta}${atributos(el)}`;
    const filhos = el.childNodes;
    if (!filhos.length) return [`${recuo}${abre} />`];

    const lugar = el.sourceCodeLocation;
    const desenho = classes(el).includes('desenho');
    const emLinhas = desenho || lugar.startTag.startLine !== lugar.endTag.startLine;
    const dentro = recuo + '  ';
    const linhas = [];
    let atual = '';
    // No começo da linha, o JSX joga fora um espaço solto: ele vai como {' '}
    const virar = () => { if (atual.trim()) linhas.push(dentro + atual.replace(/^ /, "{' '}")); atual = ''; };

    for (const filho of filhos) {
      if (ehComentario(filho)) {
        const texto = filho.data.trim();
        if (!texto.includes('\n') && texto.length < 110) { virar(); linhas.push(`${dentro}{/* ${texto} */}`); }
      } else if (ehTexto(filho)) {
        for (const p of pedacos(filho)) {
          if (p[0] === '\n') {
            if (atual && CORRIDOS.has(el.tagName)) atual += "{' '}";
            virar();
            if (p === '\n\n' && linhas.length && linhas[linhas.length - 1]) linhas.push('');
          } else atual += p;
        }
      } else {
        const partes = escrever(filho, dentro);
        if (partes.length === 1) {
          atual += partes[0].trim();
        } else {
          virar();
          linhas.push(...partes);
        }
        if (desenho) virar();
      }
    }
    if (!emLinhas) {
      if (linhas.length) throw new Error(`${nome}, linha ${lugar.startLine} do index.html: comentário no meio de uma linha só.`);
      return [`${recuo}${abre}>${atual}</${etiqueta}>`];
    }
    virar();
    while (linhas[linhas.length - 1] === '') linhas.pop();
    // O espaço depois do último pedaço não separa nada
    const fim = linhas.length - 1;
    linhas[fim] = linhas[fim].replace(/\{' '\}$/, '');
    return [`${recuo}${abre}>`, ...linhas, `${recuo}</${etiqueta}>`];
  }

  const corpo = escrever(no, '    ').join('\n');
  for (const [chave, pt] of textos) {
    if (!usadas.has(chave)) problemas.push(`${nome}: "${pt}" (${chave}) está em textos.cjs e não está mais no index.html`);
  }
  return { corpo, usa, problemas };
}

module.exports = { abrir, converter, FOTO_DAQUI, FOTO_LA };

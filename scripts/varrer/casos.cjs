// Homio Stones — os casos da varredura (casos.ps1), em Node
//
// Para computador sem o PowerShell 7. Usa o mesmo casos.js desta pasta e os
// mesmos passos do casos.ps1, na mesma ordem: mudou um caso lá, mude aqui também.
// São situações de uso: quem navega pelo teclado, deita o celular, imprime, sai e
// volta pelo navegador. Cada medida diz "DEFEITO", "ok" ou "nota" (só um número).
//
// Precisa do Chrome instalado e de `npm install` dentro de scripts/sonda/
// (puppeteer-core). Uso, de qualquer pasta:
//   node scripts/varrer/casos.cjs                        todos os casos
//   node scripts/varrer/casos.cjs --lista                só mostra quais são
//   node scripts/varrer/casos.cjs menu-teclado,imprimir  só estes
//   node scripts/varrer/casos.cjs --site https://homiostones.vercel.app/
//                                                        no endereço publicado
//
// O relatório sai no terminal e em .tmp/varrer/casos.txt; o PDF da impressão, as
// fotos das folhas dele e as fotos sem JavaScript, em .tmp/varrer/. Sai com
// código 1 se houver defeito.

const fs = require('fs');
const http = require('http');
const path = require('path');
const { pathToFileURL } = require('url');
const puppeteer = require(require.resolve('puppeteer-core', { paths: [path.join(__dirname, '..', 'sonda')] }));

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const RAIZ = path.resolve(__dirname, '..', '..');
const SAIDA = path.join(RAIZ, '.tmp', 'varrer');
const PORTA = 5597;
const ROTEIRO = fs.readFileSync(path.join(__dirname, 'casos.js'), 'utf8');
const args = process.argv.slice(2);
const site = args.includes('--site') ? args.splice(args.indexOf('--site'), 2)[1] : '';
const PAGINA = site || `http://localhost:${PORTA}/index.html`;
fs.mkdirSync(SAIDA, { recursive: true });

const dormir = (ms) => new Promise((ok) => setTimeout(ok, ms));
// O endereço da página com mais um pedaço, depois de "?" ou de "&"
const com = (resto) => PAGINA + (PAGINA.includes('?') ? '&' : '?') + resto;

const TIPOS = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
const servidor = http.createServer((req, res) => {
  const arquivo = path.resolve(RAIZ, '.' + decodeURIComponent(req.url.split('?')[0]).replace(/\/$/, '/index.html'));
  if (!arquivo.startsWith(RAIZ + path.sep) || !fs.existsSync(arquivo) || fs.statSync(arquivo).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': TIPOS[path.extname(arquivo).toLowerCase()] || 'application/octet-stream' });
  fs.createReadStream(arquivo).pipe(res);
});

/* ── O navegador ── */
let browser = null;
let page = null;
let cdp = null;

async function ligar(extras = []) {
  browser = await puppeteer.launch({ executablePath: CHROME, headless: true, protocolTimeout: 60000, args: ['--window-size=1440,900', '--no-first-run', ...extras] });
  page = await browser.newPage();
  cdp = await page.createCDPSession();
  await page.evaluateOnNewDocument(ROTEIRO);
}
async function desligar() {
  if (browser) await browser.close().catch(() => {});
  browser = null;
}

const js = (conta) => page.evaluate(conta);
async function esperar(condicao, prazo = 15000) {
  const t0 = Date.now();
  while (Date.now() - t0 < prazo) {
    if (await page.evaluate(`!!(${condicao})`).catch(() => false)) return true;
    await dormir(150);
  }
  return false;
}
const midia = (tipo = '', preferencias = {}) => cdp.send('Emulation.setEmulatedMedia', { media: tipo, features: Object.entries(preferencias).map(([name, value]) => ({ name, value })) });
const tamanho = (largura, altura, celular) => page.setViewport({ width: largura, height: altura, isMobile: celular, hasTouch: celular });
const abrir = (endereco) => page.goto(endereco, { waitUntil: 'load' });
const foto = (nome) => page.screenshot({ path: path.join(SAIDA, nome) });
async function tecla(nome) {
  await page.keyboard.press(nome);
  await dormir(80);
}

// Página nova, num tamanho, sem nada do caso anterior
async function novo(largura, altura, celular) {
  await page.setJavaScriptEnabled(true);
  await page.emulateCPUThrottling(null);
  await midia();
  await tamanho(largura, altura, celular);
  await abrir(PAGINA);
}

/* ── O relatório ── */
const resultados = [];
let atual = '';
// r: { defeito, detalhe } e, se for só uma medida sem certo ou errado, nota: true
function resultado(onde, r) {
  const tipo = r.nota ? 'nota' : r.defeito ? 'defeito' : 'ok';
  const marca = { defeito: 'DEFEITO', ok: 'ok     ', nota: 'nota   ' }[tipo];
  resultados.push({ tipo, linha: `${marca}  ${atual} (${onde}): ${r.detalhe}` });
  console.log(`${marca}  ${atual.padEnd(18)} ${onde.padEnd(22)} ${r.detalhe}`);
}

/* ── O papel ── */
// O PDF como o navegador imprime por padrão: papel A4, sem os fundos
async function imprimir(nome) {
  const { data } = await cdp.send('Page.printToPDF', { printBackground: false, paperWidth: 8.27, paperHeight: 11.69 });
  const arquivo = path.join(SAIDA, nome);
  fs.writeFileSync(arquivo, Buffer.from(data, 'base64'));
  return arquivo;
}

// Fotografa cada folha de um PDF com o leitor do próprio Chrome e mede a tinta do
// miolo dela (a fração de pontos que não são brancos; na primeira folha, só abaixo
// do logo, que sai sempre). O texto pode estar dentro do PDF e não ser desenhado:
// só a foto mostra o papel (14/12/2026: a primeira folha saiu em branco).
async function folhasDoPdf(arquivo, prefixo) {
  const folhas = (fs.readFileSync(arquivo, 'latin1').match(/\/Type\s*\/Page(?![s\w])/g) || []).length;
  const emBranco = [];
  const semFoto = [];
  const mesa = await browser.newPage();
  for (let n = 1; n <= folhas; n++) {
    let m = null;
    for (const espera of [2500, 5000]) {
      const leitor = await browser.newPage();
      await leitor.setViewport({ width: 900, height: 1273 });
      await leitor.goto(`${pathToFileURL(arquivo).href}#page=${n}&toolbar=0&navpanes=0&view=FitH`, { waitUntil: 'load' }).catch(() => {});
      await dormir(espera);
      const dados = await leitor.screenshot({ encoding: 'base64' });
      await leitor.close();
      fs.writeFileSync(path.join(SAIDA, `${prefixo}-p${n}.png`), Buffer.from(dados, 'base64'));
      m = await mesa.evaluate(async (d64, folha) => {
        const img = new Image();
        img.src = 'data:image/png;base64,' + d64;
        await img.decode();
        const tela = document.createElement('canvas');
        tela.width = img.width; tela.height = img.height;
        const lapis = tela.getContext('2d');
        lapis.drawImage(img, 0, 0);
        const d = lapis.getImageData(0, 0, tela.width, tela.height).data;
        const branco = (x, y) => { const i = (y * tela.width + x) * 4; return d[i] > 235 && d[i + 1] > 235 && d[i + 2] > 235; };
        const x0 = Math.round(tela.width * 0.08), x1 = Math.round(tela.width * 0.92);
        const y0 = Math.round(tela.height * (folha === 1 ? 0.11 : 0.04)), y1 = Math.round(tela.height * 0.93);
        let tinta = 0, total = 0;
        for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { total++; if (!branco(x, y)) tinta++; }
        // Folha desenhada: a beirada da foto é o fundo escuro do leitor e, logo ao lado, vem a margem branca do papel
        const meio = Math.round(tela.height / 2);
        return { tinta: tinta / total, papel: !branco(2, meio) && branco(30, meio) };
      }, dados, n);
      if (m.papel) break;
    }
    if (!m.papel) semFoto.push(n);
    else if (m.tinta < 0.001) emBranco.push(n);
  }
  await mesa.close();
  return { folhas, emBranco, semFoto };
}

/* ── Os casos ── */
const casos = {
  'menu-teclado': ['Menu do cabeçalho pelo teclado: abrir com Enter, seguir com Tab, fechar com Esc', async () => {
    await novo(900, 800, false);
    if (!await js('__casos.focarMenu()')) { resultado('claro, 900 px', { defeito: true, detalhe: 'o botão do menu não recebeu o foco' }); return; }
    await tecla('Enter'); await dormir(800);
    await tecla('Tab'); await dormir(200);
    resultado('claro, 900 px', await js('__casos.menuTeclado()'));
    // Dando voltas com o Tab: o foco não pode parar na página, que está atrás do painel
    for (let n = 0; n < 16; n++) await tecla('Tab');
    await dormir(300);
    resultado('claro, 900 px, voltas', await js('__casos.menuDepoisDosTabs(16)'));
    await tecla('Escape'); await dormir(600);
    resultado('claro, 900 px, Esc', await js('__casos.menuDepoisDoEsc()'));
  }],

  'menu-deitado': ['Menu com o celular deitado: todos os itens ao alcance?', async () => {
    for (const [l, a] of [[844, 390], [667, 375], [568, 320]]) {
      await novo(l, a, true);
      resultado(`claro, ${l} × ${a}`, await js('__casos.menuDeitado()'));
    }
  }],

  'indice-apertado': ['Índice da página de 961 a 1200 px: o nome e as abas cabem numa linha?', async () => {
    for (const l of [961, 1000, 1100, 1200]) {
      await novo(l, 900, false);
      resultado(`claro, ${l} px`, await js('__casos.indiceApertado()'));
    }
  }],

  'duvida-teclado': ['Dúvidas pelo teclado: Tab chega, Enter abre, Espaço fecha', async () => {
    await novo(1440, 900, false);
    if (!await js('__casos.focarDuvida(0)')) { resultado('claro, 1440 px', { defeito: true, detalhe: 'a primeira pergunta não recebeu o foco' }); return; }
    await tecla('Tab'); await dormir(200);
    const chegou = await js('__casos.duvida(1)');
    await tecla('Enter'); await dormir(1000);
    const abriu = await js('__casos.duvida(1)');
    await tecla('Space'); await dormir(1000);
    const fechou = await js('__casos.duvida(1)');
    await tecla('Tab'); await dormir(200);
    const seguinte = await js('__casos.duvida(2)');
    const falhas = [];
    if (!chegou.focoNela) falhas.push(`o Tab foi para ${chegou.foco}, e não para a segunda pergunta`);
    if (!chegou.marca) falhas.push('a pergunta recebe o foco sem marca visível');
    if (!abriu.aberta || abriu.resposta < 40) falhas.push('Enter não abriu a resposta');
    if (!abriu.focoNela) falhas.push('o foco saiu da pergunta ao abrir');
    if (fechou.aberta) falhas.push('Espaço não fechou a resposta');
    if (fechou.abertas !== 1) falhas.push(`ficaram ${fechou.abertas} dúvidas abertas (o certo é só a primeira)`);
    if (!seguinte.focoNela) falhas.push(`o Tab seguinte foi para ${seguinte.foco}, e não para a terceira pergunta`);
    resultado('claro, 1440 px', { defeito: falhas.length, detalhe: falhas.length ? 'FALHAS: ' + falhas.join('; ')
      : `o Tab chegou à segunda pergunta, com a marca de foco à vista; Enter abriu ${abriu.resposta} px de resposta e o foco ficou nela; Espaço fechou; o Tab seguinte foi para a terceira` });
  }],

  'case-celular': ['Números do case no celular: contam só quando aparecem?', async () => {
    await novo(390, 844, true);
    resultado('claro, 390 px', await js('__casos.caseNoCelular()'));
  }],

  'botao-com-mouse': ['Botão roxo com o mouse em cima: o texto continua legível?', async () => {
    const botao = "'.hero__acoes .btn--primary'";
    await novo(1440, 900, false);
    await js('__casos.pronto()');
    await dormir(1600);
    const antes = await js(`__casos.contrasteDe(${botao})`);
    const m = await js(`__casos.meio(${botao})`);
    await page.mouse.move(m.x, m.y); await dormir(700);
    const c = await js(`__casos.contrasteDe(${botao})`);
    await page.mouse.move(5, 500);
    resultado('claro, 1440 px', { defeito: c.taxa < c.minimo,
      detalhe: `${c.nome}: parado, contraste ${antes.taxa.toFixed(2)}; com o mouse em cima, texto ${c.texto} sobre ${c.fundo}: ${c.taxa.toFixed(2)} (mínimo ${c.minimo}, letra de ${c.tamanho} px)` });
  }],

  'alto-contraste': ['Alto contraste do Windows (cores forçadas): algo some?', async () => {
    await novo(390, 844, true);
    await midia('', { 'forced-colors': 'active' });
    await page.reload({ waitUntil: 'load' });
    resultado('claro, 390 px', await js('__casos.altoContraste()'));
    await foto('alto-contraste-390.png');
    await midia();
  }],

  letra: ['Letra da página (Montserrat): carrega nos pesos que a página usa?', async () => {
    await cdp.send('Network.clearBrowserCache');
    await novo(1440, 900, false);
    resultado('claro, 1440 px', await js('__casos.letra()'));
  }],

  imprimir: ['Imprimir ou salvar em PDF, no meio da leitura', async () => {
    await novo(1440, 900, false);
    await js('__casos.irPara(1500)');
    // Os números do case contam do zero por 1,8 s quando aparecem: esta medida
    // espera a contagem acabar (a de quem imprime no meio dela vem depois)
    await dormir(2600);
    await midia('print');
    await dormir(400);
    const r = await js('__casos.impressao()');
    const arquivo = await imprimir('impressao-claro.pdf');
    await midia();
    const f = await folhasDoPdf(arquivo, 'impressao-claro');
    let papel = `${f.folhas} folhas, todas com tinta`;
    if (f.emBranco.length) papel = `FOLHA EM BRANCO: a ${f.emBranco.join(', a ')} de ${f.folhas} (na primeira, sobra só o logo)`;
    if (f.semFoto.length) papel += `; o leitor não desenhou a folha ${f.semFoto.join(', ')}`;
    resultado('claro, 1440 px', { defeito: r.defeito || f.emBranco.length || !f.folhas,
      detalhe: `${r.detalhe}; papel: ${papel} (PDF e fotos em .tmp/varrer/impressao-claro*)` });

    // Quem manda imprimir bem na hora em que os números do case estão contando
    await novo(1440, 900, false);
    await js('__casos.pronto()');
    await js('__casos.irAosNumeros()');
    if (await esperar('document.querySelector(\'[data-contar] [aria-hidden="true"]\')')) {
      await midia('print');
      await dormir(150);
      const n = await js('__casos.numerosNoPapel()');
      await imprimir('impressao-contando.pdf');
      resultado('claro, contando', n);
      await midia();
    } else {
      resultado('claro, contando', { defeito: true, detalhe: 'a contagem dos números não começou a tempo de medir' });
    }
  }],

  voltar: ['Sair pelo botão final e voltar pelo navegador: a leitura continua no lugar?', async () => {
    // Duas situações: o navegador devolve a página guardada como estava, ou abre de
    // novo. A segunda medida roda num Chrome com a guarda de páginas desligada,
    // que é o que acontece quando o navegador decide não guardar.
    for (const semGuardar of [false, true]) {
      if (semGuardar) { await desligar(); await ligar(['--disable-features=BackForwardCache']); }
      await novo(1440, 900, false);
      const y = await js("__casos.irPara('fim')");
      await js('__casos.sair()');
      await abrir(com('outra=1'));
      await dormir(800);
      await js('setTimeout(() => history.back(), 0)');
      if (!await esperar('window.__casos && __casos.chegada() && !location.search.includes("outra")')) throw new Error('a página não voltou');
      await dormir(2500);
      const e = await page.evaluate(() => ({
        y: Math.round(scrollY),
        chegada: window.__casos.chegada(),
        tipo: (performance.getEntriesByType('navigation')[0] || {}).type,
        escondidos: [...document.querySelectorAll('[data-revelar]')].filter((el) => { const r = el.getBoundingClientRect(); return r.top < innerHeight * 0.8 && r.bottom > innerHeight * 0.2 && parseFloat(getComputedStyle(el).opacity) < 0.99; }).length,
      }));
      const falhas = [];
      if (Math.abs(e.y - y) > 5) falhas.push('perdeu o lugar');
      if (e.escondidos) falhas.push(`${e.escondidos} blocos da tela ainda invisíveis`);
      if (semGuardar && e.chegada === 'guardada') falhas.push('a medida não conseguiu impedir a guarda');
      const como = e.chegada === 'guardada' ? 'devolvida pelo navegador como estava' : `aberta de novo (chegada "${e.tipo}")`;
      resultado(`claro, 1440 px, ${semGuardar ? 'página aberta de novo' : 'como o navegador quiser'}`, { defeito: falhas.length,
        detalhe: `leitura no fim da página (${y} px); depois de ir para outra página e voltar pelo navegador, a página foi ${como} e ficou em ${e.y} px${falhas.length ? ': ' + falhas.join('; ') : ''}` });
    }
    // Recarregar continua começando do topo
    await page.reload({ waitUntil: 'load' });
    await dormir(2500);
    const topo = await js('Math.round(scrollY)');
    resultado('claro, 1440 px, recarregar', { defeito: topo > 5, detalhe: `recarregar no fim da leitura abriu a página em ${topo} px (o certo é o topo)` });
    // Os casos seguintes voltam ao Chrome de sempre
    await desligar();
    await ligar();
  }],

  'ancora-quebrada': ['Endereço com # malformado ou que não existe (ex.: link colado pela metade)', async () => {
    for (const ancora of ['#%', '#nao-existe']) {
      await novo(1440, 900, false);
      await abrir(com(`a=${ancora.length}${ancora}`));
      const erros = await js('__casos.pronto().then(() => __casos.erros())');
      await dormir(1500);
      const e = await js('({ classes: document.documentElement.className, y: Math.round(scrollY) })');
      resultado(`claro, 1440 px, ${ancora}`, { defeito: erros.length || e.y > 5 || !/\bpronto\b/.test(e.classes),
        detalhe: `aberta com ${ancora} no fim do endereço: ${erros.length ? `erro de JavaScript (${erros[0]})` : 'nenhum erro'}; a página abriu (classes "${e.classes}") e ficou em ${e.y} px` });
    }
  }],

  'sem-js': ['Sem JavaScript (ou com script bloqueado): dá para ler e navegar?', async () => {
    await midia();
    for (const [l, a, celular] of [[390, 844, true], [900, 800, false], [1440, 900, false]]) {
      await tamanho(l, a, celular);
      await page.setJavaScriptEnabled(false);
      await abrir(com(`semjs=${l}`));
      await dormir(3000);
      const e = await page.evaluate(() => {
        const q = (s) => [...document.querySelectorAll(s)];
        const aVista = (el) => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
        const largura = document.documentElement.clientWidth;
        return {
          classes: document.documentElement.className,
          escondidos: q('[data-revelar]').filter((el) => parseFloat(getComputedStyle(el).opacity) < 0.99).length,
          apagados: q('.hero .tarja, .hero .titulo__linha, .hero__sub, .hero__acoes, .hero__prova, .hero__foto, .chapa > i, .bundle__etiqueta')
            .filter((el) => el.getClientRects().length > 0 && parseFloat(getComputedStyle(el).opacity) < 0.5).length,
          numeros: q('[data-contar]').map((el) => el.textContent.trim()).join(', '),
          abertas: q('.pergunta[open]').length,
          abas: q('.nav a').filter((x) => aVista(x) && x.getBoundingClientRect().right <= largura + 1 && x.getBoundingClientRect().left >= -1).length,
          totalDeAbas: q('.nav a').length,
          botaoMenu: aVista(document.querySelector('.cabecalho__abrir')),
          cabecalho: getComputedStyle(document.querySelector('.cabecalho')).position + ', ' + document.querySelector('.cabecalho').offsetHeight + ' px',
          paraOLado: document.documentElement.scrollWidth - largura,
        };
      });
      await foto(`sem-js-${l}.png`);
      // A dúvida é um <details> do navegador: abre com um clique de verdade, sem script.
      // Sem JavaScript a página rola macio (scroll-behavior: smooth): o salto é pedido
      // "instant" e o lugar do clique só é lido com a página já parada
      await js("document.querySelectorAll('.pergunta summary')[2].scrollIntoView({ block: 'center', behavior: 'instant' })");
      await dormir(400);
      const m = await js("(() => { const c = document.querySelectorAll('.pergunta summary')[2].getBoundingClientRect(); return { x: Math.round(c.left + 40), y: Math.round(c.top + c.height / 2) }; })()");
      await page.mouse.click(m.x, m.y); await dormir(500);
      const abriu = await js("document.querySelectorAll('.pergunta')[2].open");
      const partes = [];
      if (e.escondidos) partes.push(`${e.escondidos} blocos invisíveis`);
      if (e.apagados) partes.push(`${e.apagados} partes do topo apagadas`);
      if (e.numeros !== '4.500, 97%, 98%, 3.700, 63') partes.push(`números do case fora do valor final (${e.numeros})`);
      if (e.abertas !== 1) partes.push(`${e.abertas} dúvidas abertas ao chegar (o certo é uma)`);
      if (!abriu) partes.push('a dúvida não abre com o clique');
      if (e.paraOLado > 1) partes.push(`rola ${e.paraOLado} px para o lado`);
      if (e.abas < e.totalDeAbas) partes.push(`só ${e.abas} de ${e.totalDeAbas} abas à vista`);
      if (e.botaoMenu) partes.push('o botão do menu aparece mas não abre nada');
      resultado(`claro, ${l} px`, { defeito: partes.length,
        detalhe: `classes "${e.classes}"; ${partes.length ? partes.join('; ') : `tudo à vista, com os números do case no valor final; as ${e.totalDeAbas} abas do índice à vista, sem botão de menu que não faria nada; a dúvida abre com o clique`}; cabeçalho ${e.cabecalho} (foto em .tmp/varrer/sem-js-${l}.png)` });
    }
    await page.setJavaScriptEnabled(true);
  }],

  peso: ['Peso da página pela rede (nota)', async () => {
    await cdp.send('Network.clearBrowserCache');
    await novo(1440, 900, false);
    resultado('claro, 1440 px', { nota: true, detalhe: (await js('__casos.peso()')).detalhe });
  }],

  rolagem: ['Custo da rolagem num celular simples (processador 4× mais lento)', async () => {
    await novo(390, 844, true);
    await js('__casos.pronto()');
    await page.emulateCPUThrottling(4);
    await dormir(1500);
    // Parada no topo, por 3 s; depois, rolando a página inteira em 6 s
    const p0 = await page.metrics(); await dormir(3000); const p1 = await page.metrics();
    const f = await js('__casos.rolarMedindo(6000)');
    const p2 = await page.metrics();
    await page.emulateCPUThrottling(null);
    const parada = (p1.TaskDuration - p0.TaskDuration) / 3 * 100;
    const tempo = Math.max(0.001, p2.Timestamp - p1.Timestamp);
    const parte = (campo) => (p2[campo] - p1[campo]) / tempo * 100;
    resultado('claro, 390 px', { defeito: f.longos > f.quadros * 0.1,
      detalhe: `parada, a página ocupa ${parada.toFixed(0)}% do processador; rolando a página inteira em 6 s, ${parte('TaskDuration').toFixed(0)}% (script ${parte('ScriptDuration').toFixed(0)}%, layout e estilo ${(parte('LayoutDuration') + parte('RecalcStyleDuration')).toFixed(0)}%); ${f.quadros} quadros, em média ${f.media.toFixed(0)} ms cada, 95% até ${f.p95.toFixed(0)} ms, o pior ${f.pior.toFixed(0)} ms, ${f.longos} acima de 50 ms` });
  }],
};

if (args.includes('--lista')) {
  for (const [chave, [oQue]] of Object.entries(casos)) console.log(`${chave.padEnd(18)} ${oQue}`);
  process.exit(0);
}
const pedidos = args[0] ? args[0].split(/[,\s]+/).filter(Boolean) : Object.keys(casos);
const desconhecidos = pedidos.filter((p) => !casos[p]);
if (desconhecidos.length) { console.error(`Caso desconhecido: ${desconhecidos.join(', ')}. Veja a lista com --lista.`); process.exit(1); }

(async () => {
  if (!site) await new Promise((ok, falha) => servidor.once('error', falha).listen(PORTA, ok));
  let versao = '';
  try {
    await ligar();
    versao = await browser.version();
    for (const chave of pedidos) {
      atual = chave;
      try { await casos[chave][1](); } catch (e) {
        resultado('não rodou', { defeito: true, detalhe: 'o caso parou no meio: ' + e.message.split('\n')[0] });
        // Página travada (ou Chrome caído) não serve para o caso seguinte: abre outro
        await desligar();
        await ligar();
      }
    }
  } finally {
    await desligar();
    servidor.close();
  }
  const defeitos = resultados.filter((r) => r.tipo === 'defeito').length;
  fs.writeFileSync(path.join(SAIDA, 'casos.txt'), [`Casos da varredura da Homio Stones em ${PAGINA}, ${new Date().toLocaleString('pt-BR')}, ${versao}`, '', ...resultados.map((r) => r.linha)].join('\n'));
  console.log(`\n${defeitos} defeito(s) em ${resultados.length} medidas de ${pedidos.length} caso(s). Relatório em ${SAIDA}`);
  process.exitCode = defeitos ? 1 : 0;
})().catch((e) => { console.error(e); process.exit(1); });

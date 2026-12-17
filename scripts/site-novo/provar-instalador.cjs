// Prova o instalador do pacote numa cópia descartável do site: a trava que protege o
// que foi editado lá, o --por-cima e a atualização. O site e o pacote de verdade não
// são tocados.
//
//   node scripts/site-novo/provar-instalador.cjs "../sitenovo-oficial"
//
// O site tem de já ter a landing. A cópia fica em .tmp/prova-instalador e é apagada
// no fim. Sai com código 1 se algo falhar.

const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

if (!process.argv[2]) { console.error('Diga a pasta do site:\n  node scripts/site-novo/provar-instalador.cjs "../sitenovo-oficial"'); process.exit(1); }
const SITE = path.resolve(process.argv[2]);
const RAIZ = path.join(__dirname, '..', '..');
const DESTINO = path.join(RAIZ, '.tmp', 'prova-instalador');
const PACOTE = path.join(DESTINO, 'pacote');
const COPIA = path.join(DESTINO, 'site');
const ALVO = 'components/homio-stones/Duvidas.tsx';

// Do site, só o que o instalador lê
fs.rmSync(DESTINO, { recursive: true, force: true });
fs.cpSync(path.join(RAIZ, 'site-novo'), PACOTE, { recursive: true });
for (const nome of ['package.json', 'App.tsx', 'scripts/rotas.js', 'i18n', 'components', 'pages', 'public/homio-stones']) {
  fs.cpSync(path.join(SITE, nome), path.join(COPIA, nome), { recursive: true });
}

const semCR = (texto) => texto.replace(/\r\n/g, '\n');
const ler = (nome) => fs.readFileSync(path.join(COPIA, nome), 'utf8');
const gravar = (nome, texto) => fs.writeFileSync(path.join(COPIA, nome), texto);
const doPacote = path.join(PACOTE, 'arquivos', ALVO);
const acrescentarNoPacote = (linha) => fs.writeFileSync(doPacote, fs.readFileSync(doPacote, 'utf8') + linha + '\n');
const retrato = (pasta) => fs.readdirSync(pasta, { recursive: true, withFileTypes: true }).filter((d) => d.isFile())
  .map((d) => path.join(d.parentPath, d.name)).sort().map((f) => `${f}:${fs.statSync(f).size}:${fs.statSync(f).mtimeMs}`).join('\n');

function rodar(...a) {
  const r = spawnSync(process.execPath, [path.join(PACOTE, 'instalar.cjs'), COPIA, ...a], { encoding: 'utf8' });
  return { codigo: r.status, texto: (r.stdout + r.stderr).trim() };
}
function conferir(titulo, ok, r) {
  console.log(`${ok ? 'ok    ' : 'FALHOU'}  ${titulo}`);
  if (!ok) { console.log(r.texto); process.exitCode = 1; }
}

// Uma edição de mentira
const original = ler(ALVO);
const editado = original.replace('export', '// edição do usuário\nexport');
gravar(ALVO, editado);
const antes = retrato(COPIA);
let r = rodar();
conferir('para quando o arquivo foi editado no site, e diz qual', r.codigo === 1 && r.texto.includes(ALVO) && r.texto.includes('--por-cima'), r);
conferir('a edição continua lá, e nada mais mudou', retrato(COPIA) === antes, r);
r = rodar('--conferir');
conferir('--conferir também avisa', r.codigo === 1 && r.texto.includes(ALVO), r);

// O git do Windows troca o fim das linhas: isso não é edição
gravar(ALVO, semCR(original).replace(/\n/g, '\r\n'));
r = rodar('--conferir');
conferir('só o fim de linha trocado não conta como edição', r.codigo === 0, r);

gravar(ALVO, editado);
r = rodar('--por-cima');
conferir('--por-cima grava', r.codigo === 0 && semCR(ler(ALVO)) === semCR(fs.readFileSync(doPacote, 'utf8')), r);
r = rodar();
conferir('de novo, não há o que atualizar', r.codigo === 0 && /0 novos, 0 atualizados/.test(r.texto), r);

// Um pacote mais novo por cima do que ele mesmo instalou
acrescentarNoPacote('// versão nova');
r = rodar();
conferir('versão nova por cima de uma instalada por ele: atualiza', r.codigo === 0 && /0 novos, 1 atualizados/.test(r.texto), r);

// Sem o registro não dá para saber
acrescentarNoPacote('// outra versão');
fs.rmSync(path.join(PACOTE, 'instalados.json'));
r = rodar();
conferir('sem o instalados.json, na dúvida, para', r.codigo === 1 && r.texto.includes(ALVO), r);

fs.rmSync(DESTINO, { recursive: true, force: true });

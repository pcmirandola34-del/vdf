# Homio Stones: como trabalhar neste repositório

Antes de mexer, leia o [ENTREGA.md](ENTREGA.md) (mapa, regras, como testar e
armadilhas) e o [TAREFAS.md](TAREFAS.md) (o que falta). As decisões com
contexto estão em `decisoes/`.

- **Ferramentas em pasta.** Script de apoio (teste, foto, contagem, conversão)
  fica em `scripts/`, com um comentário no topo dizendo como usar. Se a
  ferramenta tem mais de um arquivo, ganha pasta própria, como
  `scripts/fotos/`. O que ela gera vai para `.tmp/`, que fica fora do git.
  Nada de deixar ferramenta só na pasta temporária da sessão: os testes de
  08/12 se perderam assim.
- **Resumo do dia** vai para `resumos/`, com o nome
  `Homio Stones — resumo do dia DD MM AAAA`: o `.md` é a fonte e o `.pdf` sai
  dele com `pwsh scripts/resumo/resumo-pdf.ps1 "resumos/<nome>.md"`. O roteiro
  é o do resumo de 09/12.
- **Documentos em dia.** Mudou algo que o ENTREGA.md ou o TAREFAS.md descrevem:
  atualize junto. Decisão nova com contexto ganha um arquivo em `decisoes/`.
- **Português** em textos, comentários e documentos, e na conversa com o
  usuário, inclusive nas mensagens curtas entre um passo e outro. Na página,
  texto curto e sem travessão ([decisoes/texto-curto.md](decisoes/texto-curto.md)).
- **Interface sem estragar a estrutura.** Em toda tarefa, cuidar de como a
  página fica e se mexe, sem quebrar o que existe: mesmo HTML, âncoras e pontos
  de quebra, um tema só (o claro), cores por variável, discreto antes de chamativo
  ([decisoes/moldura-beneficios.md](decisoes/moldura-beneficios.md)).
- **Conferir antes de entregar.** As ferramentas rodam em Node, com o Chrome:
  - mudou a página: `node scripts/conferir/conferir.cjs`, e depois
    `node scripts/site-novo/gerar.cjs`, que refaz o pacote do site da Homio;
  - mexeu no layout: `node scripts/varrer/varrer.cjs` (transbordo, contraste,
    toque e foco em nove larguras) e `node scripts/sonda/sonda3.cjs larguras`
    (83 larguras: acha o que cai entre uma e outra);
  - mexeu em teclado, menu ou impressão: `node scripts/varrer/casos.cjs`;
  - mexeu em estilo ou movimento: `node scripts/navegadores/navegadores.cjs`
    (Firefox e o motor do Safari);
  - desenho de uma ficha de Resultados: mudar em `scripts/desenhos/fichas.cjs` e
    rodar `node scripts/desenhos/desenhos.cjs`, que grava no `index.html` (o SVG
    de lá não se edita à mão).

  As de `conferir/` e `varrer/` têm uma gêmea em `.ps1`, para computador com
  PowerShell 7: mudou um teste numa, mude na outra. Rodada longa vai em segundo
  plano pelo Bash, porque a janela de PowerShell do Claude corta no meio.

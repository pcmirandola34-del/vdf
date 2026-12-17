# Moldura dos Benefícios e interface sem estragar a estrutura (10/12/2026)

**Superada em parte em 14/12/2026** pela [landing nova](landing-homio-stones.md).
**A regra geral, logo abaixo, continua valendo**, com um ajuste: desde 15/12 a
página tem um tema só, o claro. A seção Benefícios e a moldura dela saíram; o
resto do texto é registro.

**Pedido do usuário em 10/12/2026, por volta das 18h**, com dois desenhos
feitos em cima de fotos da página: um contorno em volta dos seis benefícios
e, no segundo, um benefício aberto, grande, dentro do mesmo contorno.

---

## A regra geral

Em toda tarefa, cuidar da interface (como fica e como se mexe) **sem estragar
a estrutura do site**. Nas palavras do usuário: "salva isso como uma regra,
para você sempre prestar atenção na interface sem estragar a estrutura do
site".

Na prática:

- A novidade entra por cima do que existe: mesmo HTML, mesmas âncoras, mesmos
  pontos de quebra, cores por variável nos dois temas.
- Sem JavaScript, a página continua inteira e legível.
- Discreto antes de chamativo ("não precisa ser muito chamativo").
- Antes de entregar: a conferência (`scripts/conferir/`), a varredura
  (`scripts/varrer/`) e as fotos antes e depois.

## A moldura

- Os seis benefícios ficam dentro de uma moldura (`.quadro`): um véu claro e
  um contorno fino. Ao aparecer, o contorno se desenha em volta, saindo roxo
  e se acalmando no cinza da borda.
- Cada item ganhou um "+" discreto no canto, porque em tela de toque não
  existe o cartão do hover para avisar que ele abre.
- Clicar num item abre ele **dentro da moldura, que não muda de tamanho**: a
  página não pula e a leitura fica no lugar. Fecha no botão ou com Esc, e o
  foco do teclado volta para o item.
- **Sem os detalhes, por enquanto.** O usuário pediu só a aba, "pra gente ver
  como é que vai ficar". O painel mostra o ícone, o título e a linha que já
  existem. Os detalhes entram depois ([TAREFAS.md](../TAREFAS.md), 1.6).

## O movimento (em teste)

O usuário liberou um teste de movimento com os ícones: "se ficar bom, pode
colocar, se não ficar a gente vai tirar".

- O quadradinho roxo do item voa até o alto do painel e cresce, puxado por
  uma mola com pouco atrito: passa um tantinho do ponto e se acomoda.
- O ícone se desenha de novo dentro dele, e o título e a linha sobem.
- Ao fundo, o mesmo desenho do ícone se traça devagar, grande e bem claro.
- Ao fechar, o ícone voa de volta para o item.

Para tirar o teste e deixar só a troca simples, cada parte sai sozinha:

- **O voo do ícone:** no `interface/beneficios.js`, trocar `mola.ir(0)` por
  `mola.saltar(0)` e `mola.ir(1)` por `mola.saltar(1)`. O ícone passa a
  aparecer direto no lugar.
- **O desenho ao fundo:** no `css/style.css`, pôr `display: none` na
  `.quadro__marca`.
- **O ícone se desenhando e o texto subindo:** no `css/style.css`, apagar as
  linhas do bloco "Abrindo" que começam com `.quadro.aberto`.

## Ainda aberto

No celular a moldura fica alta, com os seis itens empilhados, e o painel
aberto mostra o conteúdo no alto e um vazio embaixo. Some quando os detalhes
existirem; se incomodar antes, a saída é a moldura encolher ao abrir.

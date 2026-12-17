# O cabeçalho embaça e some, sem linha (09/12/2026)

**Ajustada em 16/12/2026.** A barra de que este texto fala não existe mais: o
cabeçalho da página é o do site da Homio (aqui, uma réplica), e o nosso menu virou
um índice, logo abaixo dele ([a landing dentro do site da Homio](site-da-homio.md)).
**A regra continua valendo** para barra de ponta a ponta que a gente venha a fazer:
nada de linha no pé. O índice é outra coisa, uma pílula solta com contorno próprio.
Do que foi feito aqui, ficou o anel de leitura no botão de voltar ao topo.

**Decidido em 09/12/2026**, corrigindo o que foi feito em 08/12. O pedido
original tinha sido entendido errado: não é vidro fosco, é o aspecto de
embaçado sem delimitar uma linha.

---

## A regra

Ao descer, o que passa por baixo da barra fica embaçado, e o embaçado vai
sumindo para baixo até desaparecer. Nada marca onde a barra termina: sem borda,
sem sombra, sem grão e sem barra fina no pé.

## Como é feito

No bloco do cabeçalho em `css/style.css`:

- Duas camadas de desfoque, nos pseudo-elementos do `.header`:
  - `::before` embaça forte (16 px, saturação 160%) e tinge com um véu da cor
    do fundo (`--veu`, em `tema/tema.css`), para as abas seguirem legíveis.
    Apaga numa máscara em degradê a partir da metade da barra.
  - `::after` embaça de leve (6 px) e desce 40 px além da barra (`--embacado`),
    também apagando em degradê.
- As duas acendem por opacidade com a classe `rolou`, sem trocar o filtro de
  uma vez.
- O menu do celular usa o mesmo embaçado, mais denso (`--menu-fundo`), e também
  some em degradê embaixo. Com o menu aberto, a barra vira o topo do painel.
- Quanto da página já foi lido passou para um anel no botão de voltar ao topo.

## O que não fazer

Voltar com borda, sombra, grão ou barra de leitura no pé do cabeçalho: cada
uma dessas coisas desenha a linha que a regra proíbe.

## Histórico

Em 08/12, às 17h49, o cabeçalho tinha virado vidro fosco: fundo translúcido,
desfoque de 22 px, borda fina, reflexo no alto, grão de 7% a 9% e uma barra de
leitura no pé.

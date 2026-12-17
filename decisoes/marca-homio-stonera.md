# Marca conjunta Homio e Stonera (11/12/2026)

**Substituída em 14/12/2026** pela [landing nova](landing-homio-stones.md). A
marca da página é só a da Homio: a letra é a Montserrat, e saíram o selo das duas
marcas, o "STONES" dourado, a Playfair Display e o cartão marinho do case. A
Stonera é citada só na linha de prova do topo ([TAREFAS.md](../TAREFAS.md), 2.1).
O que está abaixo é registro; a página de que fala está no branch local
`site-antes-da-limpa`.

**Decidido em 11/12/2026**, a pedido do usuário: "um ajuste muito forte na
página, a gente precisa que o site apresente uma landing page baseada na Homio
e na Stonera, faça o branding parecer o mais conectado possível". Ele liberou
mudança grande e pediu foco só na marca. O estado de antes ficou no commit
`50de532`, marcado com o branch `site-antigo`.

---

## De onde vieram as marcas

- **Homio.** A identidade visual nova, em `assets/Homio - Nova Id Visual`
  (fora do git): roxo 1 a 4 (`#361577`, `#5417b2`, `#7639b4`, `#a551fb`),
  azul 1 a 3 (`#103d8c`, `#1456c9`, `#0187fe`), grafite e off. O símbolo
  principal é o roxo 4 com a gota em azul 2. Do site (`../sitenovo`): a
  Montserrat, o roxo da imagem de compartilhamento e o papel de parede com a
  curva roxa.
- **Stonera.** O site <https://www.stonerastones.com/>, lido em 11/12/2026:
  variáveis do CSS (`--royal: #112250`, `--sapphire: #3c5070`,
  `--quicksand: #e0c58f`, `--gold-deep: #a8813c`, `--swan: #f5f0e9`), a
  Playfair Display nos títulos, o nome em caixa alta bem espaçada, palavras de
  destaque em itálico e o selo dourado (hexágono com um "M" dentro). É uma
  empresa de Orlando, EUA, que leva pedra natural do Brasil direto da pedreira
  às marmorarias americanas, sem intermediário. O site é em inglês.

## A regra

Cada marca tem o seu território, e as duas se encontram nos pontos de ligação.

| Onde | De quem | Como |
|---|---|---|
| Logo do cabeçalho | as duas | o símbolo da Homio (colorido no claro, branco no escuro), "Homio" na Montserrat e "STONES" no jeito do nome da Stonera: Playfair, caixa alta espaçada, dourado |
| Selo do topo | as duas | "Homio × STONERA", cada uma com o seu símbolo, chegando de lados opostos e se encontrando no × (roxo ao dourado) |
| Título principal | as duas | a letra dos títulos da Stonera (Playfair Display), com o "à frente" em itálico, como a Stonera destaca, e nas duas cores do símbolo da Homio |
| Curva atrás do título | Homio | a curva do papel de parede da Homio: fio com brilho e véu roxo do lado de fora |
| Desafio, Solução, Benefícios | Homio | o roxo e o azul do símbolo: traço dos rótulos, linha do trilho, ícones dos Benefícios; partículas tingidas de roxo |
| Case | Stonera | cartão marinho com reflexo safira, nos dois temas: selo e nome dela, números na Playfair em dourado, depoimento em itálico e veios dourados de pedra que se traçam ao aparecer |
| Chamada final | Homio | cartão roxo nos dois temas, botão branco, e o selo das duas marcas de novo no pé, fechando a página |
| Ícone da aba | Homio | o símbolo colorido na aba clara e o branco na escura |

Textos novos, dentro da [regra de texto curto](texto-curto.md):

- "Da pedreira ao cliente, sem intermediário." (linha de apoio do case)
- "Pedra natural do Brasil" (no cartão do case)

As duas traduzem frases da própria Stonera: "Direct from quarry to you",
"No middlemen" e "sourced in Brazil".

## Por quê

- **A Playfair no lugar da Young Serif.** A Young Serif foi aprovada no teste
  de 08/12 só como letra de título, sem ligação com nenhuma das marcas. A
  Playfair é a letra dos títulos da Stonera: usada no título, no nome e nos
  números, é o que mais faz a página parecer da Stonera também. A Young Serif
  continua em `assets/fontes/`, porque o PDF do resumo do dia usa.
- **Territórios, e não uma mistura em tudo.** Misturar dourado e roxo em cada
  elemento apagaria as duas marcas. Separando, cada uma fica reconhecível, e o
  selo, o logo e o título mostram que elas andam juntas.
- **O case nos dois temas com o mesmo cartão.** A Stonera é escura (marinho e
  dourado) e a página clara por padrão: um cartão marinho no meio da página
  clara marca bem a entrada no território dela.
- **A imagem da Stonera é a dela.** O selo veio do site dela
  (`mark-gold.png`), reduzido para 83 × 96 px com
  `scripts/marca/reduzir-imagem.cjs`, sem redesenhar. As fotos de chapas do
  site dela não entraram: têm marca d'água de terceiros.

## O que ficou de fora

- O "Stones" em dourado e o cartão do case usam a marca da Stonera. Isso
  depende da mesma autorização que já trava o nome dela na página
  ([TAREFAS.md](../TAREFAS.md), 2.1).
- O time ainda não viu. Se não aprovar, o caminho de volta é o branch
  `site-antigo`, ou só a variável `--fonte-titulo` no `css/style.css` para a
  letra.

## Ganhos de carona

O ajuste fechou quatro tarefas da varredura: o ícone da aba que sumia na aba
clara (0.9), o contraste do botão roxo com o mouse, que foi de 4,04:1 para
6,97:1 com o roxo 3 da identidade (0.14), as barras do case no alto contraste
(0.22) e o símbolo do logo em tamanho de uso, com as duas versões do mesmo
corte (3.3).

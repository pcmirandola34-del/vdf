# Movimento: muito, sempre suave, com mola no que imita objeto (08 e 09/12/2026)

**Ajustada em 14, 15 e 16/12/2026** pela [landing nova](landing-homio-stones.md) e
pela [página leve](pagina-leve.md). A regra vale inteira, menos o que fala de
troca de tema e de partículas, que saíram. Animação sem fim só mexe em
`transform` e `opacity`, e para quando sai da tela.

**Decidido em 08/12/2026**, a partir de dois vídeos gravados no OBS, e
**ampliado em 09/12/2026** no projeto de arte. O vídeo do segundo pedido está
em `referencias/videos/`.

---

## A regra

- Muita animação, sempre suave. Nada troca de uma vez: cor, tema, layout e
  posição sempre passam de um estado para o outro.
- Curvas e tempos do site da Homio: `cubic-bezier(.16, 1, .3, 1)`, entradas de
  0,9 s subindo 32 px.
- O que imita um objeto se mexe com mola (`interface/fisica.js`), não com curva
  de tempo fixo. Se o alvo muda no meio, o movimento segue de onde está, com o
  impulso que tinha.
- Recarregar volta ao topo. O fundo de partículas nunca é sorteado de novo.
- Redimensionar não dá tranco: o trecho lido fica no lugar e os blocos deslizam.
- "Reduzir movimento" do sistema é respeitado: tudo aparece parado e visível.

## As molas de hoje

| Onde | O que a mola move |
|---|---|
| Pilha de chapas do topo (`interface/bundle.js`) | inclina a pilha atrás do mouse |
| Dúvidas (`interface/duvidas.js`) | abre e fecha a resposta; outro clique no meio do caminho inverte sem salto |
| Carrossel de Resultados (`interface/vitrine.js`) | as setas do teclado passam uma ficha |

## As molas da página antiga

As peças e o trilho saíram em 14/12; os números ficam como referência.

| Onde | Rigidez | Atrito | Como fica |
|---|---|---|---|
| Peças do Desafio (`interface/pecas.js`) | 110 | 11 | passam 14% do ponto e balançam, como peça pousando na mesa |
| Linha do trilho (`interface/cena.js`) | 120 | 22 | desce macia e para onde a leitura está, sem passar do ponto |

Todas as molas andam num laço só, medido por tempo (igual em telas de 60 e
144 Hz), que para quando todas chegam.

## A linha do trilho (10/12/2026)

Em 09/12 uma bolinha (a "pedra") descia o trilho da Solução, esticava na
rolagem rápida e abria uma onda no último passo. Em 10/12 o usuário pediu para
tirar a bola e deixar só a linha roxa descendo, com uma animação pequena. Ficou
assim:

- A linha cresce com a leitura, puxada pela mola com atrito crítico: não passa
  do ponto nem balança.
- A ponta some em degradê, com um brilho roxo em volta que acompanha a forma.
- De tempos em tempos uma gota de luz escorre pela parte cheia e some na ponta,
  o mesmo gesto do convite para rolar do hero.
- Cada passo acende quando a linha chega nele.

## Por quê

Nos dois vídeos o pedido foi o mesmo: "movimentação muito bruta". O primeiro
mostrou recarregar sem voltar ao topo e o fundo trocando de repente; o
segundo, trancos ao redimensionar a janela. Em 09/12, ao cortar o texto, o
usuário pediu que a arte e a física da animação não ficassem para trás.

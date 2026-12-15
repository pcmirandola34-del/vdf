# Landing do Homio Stones: a limpa (14/12/2026)

**Decidido em 14/12/2026, à tarde**, a pedido do usuário: "vc vai ter que fazer
uma limpa no site pq a gente seguiu uma linha de raciocínio errada do que é a
Homio Stones". Ele mandou um rascunho à mão com a ordem das seções, o briefing
de personas da Homio e apontou o ramo `landing-homio-stones` do site da Homio
como base de letra, desenho e dados. O estado de antes ficou no commit
`9cb1769`, marcado com o branch `site-antes-da-limpa`.

---

## O que estava errado

A página vendia a Homio Stones como uma ferramenta de atendimento para
marmorarias, com a marca dividida com a Stonera. Não é isso.

**O Homio Stones é o produto que lê o estoque do ERP do cliente e monta um
catálogo online**, com a foto real de cada bundle, preço por cliente, reserva
e oferta em português e inglês. É para quem vende pedra natural em volume:
exportadoras e distribuidoras de mármore, granito e quartzito. A Stonera é um
cliente, e aparece só no case.

Quem chega à página vem de uma chamada dentro do site da Homio ("Vende mármore
e granito? Seu estoque vira catálogo online sozinho."). A página continua o
que essa chamada prometeu.

## A estrutura, na ordem do rascunho

| Seção | Âncora | O que tem |
|---|---|---|
| Topo | `#topo` | Título e um subtítulo de uma frase só. Dois botões e a linha "para quem é" |
| Resultados | `#resultados` | Quatro cartões, cada um com o número que sustenta a frase |
| Case Stonera | `#case-stonera` | Os números do catálogo dela, com o maior em destaque, e um desenho da tela do catálogo |
| Principais dúvidas | `#duvidas` | Oito perguntas de primeira impressão, que abrem e fecham |
| Agende | `#agendar` | Cartão no modelo do fim da home da Homio, com o botão para a agenda oficial |

**Atualização de 15/12/2026:** o usuário pediu para testar outro texto no topo
("para ver se vai ficar bom"): o título "Esteja à frente das próximas decisões de
compra dos seus clientes." e o subtítulo "Conecte informações sobre seus
compradores, histórico de negociações e processos comerciais para fortalecer
sua posição como fornecedor e expandir sua atuação no mercado com mais controle
e previsibilidade." É o que está na página. Ele não diz mais o que é o
produto; o texto de 14/12, abaixo, continua no commit `3e92cf9`.

O subtítulo do topo de 14/12 era uma frase só, com as três partes que o usuário
pediu, nesta ordem:

> O Homio Stones é o catálogo online do seu estoque: você deixa de perder
> venda por planilha desatualizada e resposta atrasada, porque a gente lê o
> seu ERP de hora em hora e mostra a cada comprador a foto real do bundle, o
> preço dele e o botão de reservar.

1. **Do que se trata:** "o catálogo online do seu estoque".
2. **Como resolve o problema do cliente:** "você deixa de perder venda por
   planilha desatualizada e resposta atrasada".
3. **Como a gente faz:** "a gente lê o seu ERP de hora em hora e mostra a cada
   comprador a foto real do bundle, o preço dele e o botão de reservar".

As dúvidas não são as óbvias ("o que é?", "como funciona?"): são as que
aparecem em quem bate o olho na página querendo contratar. Preciso trocar o
ERP? E o site que eu já tenho? Quem cuida das fotos? O concorrente vê o meu
preço? O catálogo tira o vendedor da venda? E se o ERP mandar estoque errado?
É só para exportadora? Quanto custa e em quanto tempo fica pronto?

## De onde vieram os textos e os dados

- **O produto.** O texto da página do produto no site da Homio, ramo
  `landing-homio-stones` (`i18n/stones.ts`, lido em 14/12/2026): o título do
  topo, o que o produto faz, os sistemas com que conversa (Mobgran, Protheus e
  Stone Profits), as respostas das dúvidas e o texto do cartão de agendar.
  Nada foi inventado: cada promessa da página está escrita lá.
- **Para quem é.** O briefing de personas da Homio, de 14/12/2026. É documento
  interno e fica fora do repositório, que é público. Dele veio a regra de
  vender o resultado, e não o programa, e de falar sem jargão.
- **O case.** Os três números são os que a própria Stonera publica no site
  dela (<https://www.stonerastones.com>, lido em 14/12/2026): 4.368 chapas em
  estoque, 617 bundles no catálogo e 108 pedras diferentes. A página diz a
  data e dá o link. Os nomes e códigos do desenho da tela (Perla Bianco,
  bundles 51385-028, 51157-014, 51157-001 e 51032-029) também são do catálogo
  público.
- **A agenda.** O botão final leva para <https://www.homio.com.br/agendar-demo>,
  a agenda oficial. A página não tem formulário e não guarda dado de ninguém.

## O desenho

Segue o da página do produto no site da Homio.

- **Letra.** Só a Montserrat. A Playfair Display, que era da Stonera, saiu.
- **Cenas escuras nos dois temas.** O topo, a faixa do case e o cartão de
  agendar são escuros também no tema claro, como no site da Homio. No HTML
  levam `class="cena-escura"`, que dá a eles as cores do tema escuro
  (`tema/tema.css`). As seções entre eles (resultados e dúvidas) seguem o tema.
- **Cabeçalho.** Fica por cima do topo escuro, com letra clara. Ao descer, o
  `interface/cena.js` troca a classe conforme o que está atrás dele: escuro
  sobre uma cena escura, do tema sobre uma seção clara. A troca de cor é
  suave. Continua valendo a [regra do embaçado](cabecalho-embacado.md).
- **Topo.** A foto de pedra do site da Homio (`assets/pedra/`), escurecida por
  véus da cor da cena. Ao lado, no computador, um bundle de sete chapas em 3D,
  feito só com CSS: as chapas levam a mesma foto na face e nas bordas, assentam
  uma a uma, a de cima se levanta de tempos em tempos e o mouse inclina a
  pilha, com mola (`interface/bundle.js`).
- **Case.** Um desenho da tela do catálogo da Stonera, nas cores do site dela
  (creme, marinho e dourado). É desenho, não foto: as fotos do catálogo dela
  não entraram.

## O que saiu

- As seções Desafio, Solução e Benefícios, com as peças, o trilho e a moldura
  (`interface/pecas.js` e `interface/beneficios.js` foram apagados).
- O selo "Homio × Stonera", o "STONES" dourado do logo e a chamada roxa.
- Os números inventados do case (87%, +32% e 15 min). No lugar entraram os
  números públicos do catálogo.

Tudo isso continua no branch `site-antes-da-limpa` e no histórico do git.

## O que muda nas outras decisões

| Decisão | Como fica |
|---|---|
| [Página única e tema](pagina-e-tema.md) | Vale. Mudaram as âncoras, e a página ganhou uma linha de rodapé com o caminho de volta para a Homio |
| [Texto curto](texto-curto.md) | Vale para títulos e linhas de apoio. O subtítulo do topo e as respostas das dúvidas são frases inteiras, por pedido |
| [Marca Homio e Stonera](marca-homio-stonera.md) | Substituída. A marca da página é a da Homio; a Stonera aparece só no case |
| [Moldura dos Benefícios](moldura-beneficios.md) | A moldura saiu. A regra de cuidar da interface sem estragar a estrutura continua; esta limpa mudou a estrutura porque o pedido foi esse |
| [Movimento](movimento.md) | Vale. As peças e o trilho saíram; a mola agora move a pilha de chapas |
| [Cabeçalho embaçado](cabecalho-embacado.md) | Vale, com a troca de cor sobre as cenas escuras |

## Ainda aberto

Estão no [TAREFAS.md](../TAREFAS.md), fases 1 e 2. Os que travam a publicação:

- **A Stonera.** A página afirma que o catálogo dela roda no Homio Stones e
  usa o nome, o selo, o link e os números públicos dela. O texto do site da
  Homio, de propósito, não cita o cliente pelo nome: "citar nome exige
  autorização de quem é dono do dado". Falta a autorização.
- **Resultado de venda.** Os números do case medem o tamanho do catálogo, não
  o que a Stonera vendeu a mais. Quando houver resultado de venda aprovado,
  ele entra no lugar ou junto.
- **Stone Profits.** O briefing pede para confirmar como citar o sistema.

## Como voltar

`git switch site-antes-da-limpa` mostra a página de antes (commit `9cb1769`).
A de antes do ajuste de marca de 11/12 continua em `site-antigo` (`50de532`).

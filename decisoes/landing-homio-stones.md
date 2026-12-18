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
cliente, citada só na linha de prova do topo.

Quem chega à página vem de uma chamada dentro do site da Homio ("Vende mármore
e granito? Seu estoque vira catálogo online sozinho."). A página continua o
que essa chamada prometeu.

## A estrutura, na ordem do rascunho

| Seção | Âncora | O que tem |
|---|---|---|
| Topo | `#topo` | Título e um subtítulo de uma frase só. Dois botões e a linha "para quem é" |
| Plataforma | `#plataforma` | (15/12) O roteiro da subpágina: abertura, o fio "Prospecção → Pós-venda", quatro frentes com desenho e o fecho em pílulas |
| Resultados | `#resultados` | (15/12) "O que sua empresa pode alcançar com a Homio Stones": quinze ferramentas num carrossel que passa de lado sozinho, em laço. Substituiu os quatro cartões com número. (18/12) Cada desenho virou uma tela do produto em miniatura |
| Case | `#case` | Saiu em 17/12. A ideia do catálogo único ficou, comprimida, na primeira frente da Plataforma |
| Principais dúvidas | `#duvidas` | (15/12) Sete perguntas com o texto mandado pelo usuário, que abrem e fecham. (16/12) O cabeçalho é só o texto "Principais Dúvidas", sem rótulo e sem desenho |
| Agende | `#agendar` | (16/12) Cartão no modelo do fim da home da Homio: a frase da folha, o botão para a agenda oficial e o link de dúvida para o WhatsApp. Sem o nome da seção. (18/12) Tudo no meio, o botão de agendar sozinho e em destaque, e a dúvida discreta, no canto de baixo, à direita |

**Atualização de 17/12/2026:** a ordem mudou. O case saiu, o Catálogo virou a frente 01, e
entre a Plataforma e os Resultados entraram os Diferenciais, o problema e a solução e o
fecho, que ganhou seção própria: [a página sem o case](pagina-sem-case.md).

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
- **O case de 14/12 (trocado em 15/12, ver abaixo).** Os três números eram os que a própria Stonera publica no site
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
- **Atualizado em 15/12.** Saíram o botão de tema e o tema escuro, a foto de
  mármore do fundo do topo, as partículas e a luz que seguia o mouse (pedidos de
  14/12). A página tem um tema só, o claro, também com o navegador no escuro. As
  cenas escuras abaixo continuam: o usuário esclareceu que só o modo escuro
  devia sair.
- **Cenas escuras.** O topo, a faixa dos Diferenciais (até 17/12, a do case) e o cartão de
  agendar são escuros também no tema claro, como no site da Homio. No HTML
  levam `class="cena-escura"`, que dá a eles as cores escuras
  (`tema/tema.css`). As seções entre eles (Plataforma, Resultados e Dúvidas) são
  claras.
- **Cabeçalho.** Em cima fica o menu do site da Homio, e desde 17/12 é o único:
  a landing não tem menu nem índice próprio ([a landing dentro do site da Homio](site-da-homio.md)).
- **Topo.** Fundo escuro com um brilho roxo (a foto de pedra do fundo saiu em
  15/12). Ao lado, no computador, um bundle de sete chapas em 3D, feito só com CSS:
  as chapas levam a foto de pedra do site da Homio (`assets/pedra/`) na face e nas
  bordas, assentam uma a uma, a de cima se levanta de tempos em tempos e o mouse
  inclina a pilha, com mola (`interface/bundle.js`).
- **Case (saiu em 17/12).** Desde 15/12, desenhos neutros,
  três atos"). Antes era a tela do catálogo da Stonera, nas cores do site dela.

## A Plataforma (15/12/2026)

**Pedido do usuário:** implementar o texto "Primeira seção da subpágina" de um
jeito fácil de ler, sem fadiga, "conectando o roteiro" com quebras de seção e
imagens, e sugerir estratégias para o melhor visual. O texto são seis
parágrafos, cada um com uma ideia: (1) centralizar a gestão comercial, da
prospecção ao pós-venda; (2) o histórico de cada cliente automatiza propostas,
reposição, reativação e novos materiais; (3) agentes de IA em vários fusos;
(4) indicadores e processos replicáveis; (5) catálogo digital ligado ao
estoque, com reserva de produto novo; (6) o que a empresa ganha.

**Estratégias aplicadas:**

1. **Um parágrafo, um bloco.** Cada ideia ganhou número (01 a 04), rótulo,
   título que diz tudo sem ler o resto e uma frase de abertura. O primeiro
   parágrafo é a abertura da seção; o sexto é o fecho.
2. **Lista no lugar do "e... e... e...".** Os verbos em série viraram itens
   com visto, e os indicadores viraram pílulas. O que se lê em diagonal é
   o que importa.
3. **Uma expressão em negrito por bloco**, só a que carrega o sentido.
4. **Desenho ao lado de cada frase**, alternando de lado: histórico em linha do
   tempo com aviso de reposição; três fusos horários e o caminho da demanda até a
   equipe; barras que crescem com uma linha por cima; catálogo com as pedras e o
   botão que vira "Reservado". Feitos em HTML e CSS, sem dado real.
5. **Um fio liga um número ao seguinte** e o olho desce sem se perder. Em
   tela estreita, o fio fica à esquerda.
6. **Medida de leitura curta** (até uns 55 caracteres por linha), letra de 16 a
   18 px e entrelinha de 1,65.
7. **Ritmo.** O fio "Prospecção → Pós-venda" abre a seção; o fecho em pílulas a
   termina, em vez de mais um parágrafo.
8. **Entrada em sequência e sem excesso:** cada bloco aparece ao chegar na tela,
   e "reduzir movimento" mostra tudo parado.

**Mudanças no texto:** foram os títulos, os rótulos e o encurtamento dos verbos
em itens. A frase da reserva do parágrafo 5 estava truncada ("À medida que, ao
chegar um novo produto chega o seu cliente já possa reservá-lo") e foi escrita
como "À medida que um novo produto chega, o seu cliente já pode reservá-lo,
nos preços e padrões que você definir". Falta o usuário aprovar (TAREFAS 1.12).

**Sugestões que não foram feitas** (dependem de material):

- Prints reais do painel e do CRM no lugar dos desenhos (TAREFAS 1.13).
- Um vídeo ou GIF curto, de uns 10 s, de cada frente.
- Uma foto da equipe ou do pátio, para dar rosto à seção.
- Um depoimento de cliente no meio, entre a frente 02 e a 03.
- Detalhes que abrem (como as dúvidas) para quem quer mais, sem esconder o
  essencial.

## Os Resultados em carrossel (15/12/2026)

**Pedido do usuário:** trazer a segunda seção do roteiro da Juliane (que é a seção Resultados, não
uma nova: o usuário corrigiu), quinze
cartões (ganho, explicação e ferramenta), "não um embaixo do outro, e sim uma
interação de um do lado do outro". Sem copiar as imagens, que estavam "com um
visual de site de escola": o público tem de 40 anos para cima.

**O que foi feito, e por quê:**

1. **Fileira que passa de lado, três fichas por vez** (uma no celular, com a
   seguinte aparecendo na borda). Empilhadas, seriam cinco fileiras no
   computador e quinze cartões seguidos no celular.
2. **Passa sozinha, como um carrossel, em laço e devagar.** A primeira versão só
   passava quando a pessoa pedia (setas, cinco grupos e a contagem "4 a 6 de
   15"); o usuário mandou tirar essa barra e deixar animado. A velocidade é de
   uma ficha a cada 11 s: no computador, uma ficha leva uns 30 s para atravessar
   a tela. O mouse em cima parava tudo, e o usuário mandou tirar (16/12): o
   carrossel segue andando; só para enquanto o dedo ou o mouse o seguram ou
   arrastam, e depois de arrastar ou de um toque espera 1 s antes de voltar a
   andar. O foco do teclado também para, mas só o de quem usa o teclado:
   apertar com o mouse dá foco à fileira (ela aceita foco) e isso não a para,
   senão ela ficaria parada depois de soltar.
3. **Não é uma rolagem, é uma transformação**, para andar sem tremer em
   velocidade baixa. Desde 16/12 não há cópias: a ficha que some no degradê da
   esquerda volta pela direita ([página leve](pagina-leve.md)). Com "reduzir movimento" ou sem JavaScript, fica parada e rola de lado.
4. **Sem ícone infantil.** Título de 21 a 25 px e corpo de 17 px; o cinza é de
   pedra, com um roxo só. Até 18/12/2026 a ficha também não tinha caixa: só o
   desenho tinha fundo e o texto ficava solto na página. **Desde então**, a pedido,
   cada ficha é um cartão branco com uma linha em volta, e o desenho fica dentro
   dele ([por quê](desenhos-das-fichas.md)).
5. **Um desenho por ferramenta, que explica sem ler:** a mesma chapa com três
   preços, a proposta andando no pipeline, o QR que vira contato. Usam a foto de
   pedra da página e não trazem dado real. **Desde 18/12/2026**, a pedido, cada
   desenho é uma tela do produto em miniatura, com rótulos de exemplo
   ([por quê](desenhos-das-fichas.md)).
6. **Parte clara da página, sem cena escura**, como a Plataforma.

Os textos são os do roteiro. O rótulo em cima do título é "Resultados".

**Desde 17/12/2026**, também a pedido, o carrossel volta a parar com o mouse em cima e
ganhou duas setas ([como](pagina-sem-case.md)).

## O case em três atos (15/12/2026; saiu em 17/12/2026)

O case saiu da página ([por quê](pagina-sem-case.md)). Fica aqui o contexto: o desenho
dele é o dos Diferenciais de hoje.

**Pedido do usuário:** trocar o case pelo texto que ele mandou pronto (Desafio,
Solução implementada e Resultados), "visualmente melhor" e com bastante design
de experiência.

**O que foi feito, e por quê:**

1. **Sem o nome do cliente.** O texto diz "uma distribuidora de pedras naturais"
   e traz números de dentro da operação. O case anterior, que tinha nome,
   selo, link e a tela de um catálogo, saiu inteiro, e a âncora virou `#case`.
2. **Tudo à vista, nada escondido em aba.** O público tem de 40 anos para cima: a
   história se lê rolando, na ordem problema, solução e resultado.
3. **A primeira frase de cada ato é grande;** o resto é apoio, em 17 px.
4. **Um desenho por ideia:** a pergunta do cliente e a chapa vendida que segue
   na lista; os dois depósitos que entram num catálogo só; o pedido aprovado ou
   recusado; a faixa de preço do cliente; a oferta com link em dois idiomas. Não
   trazem dado real, e as pedras são a foto da página em quatro tons.
5. **Números em blocos, sem linhas entre eles**, a pedido do usuário. O maior leva a
   cor da marca. As barras do 97% e do 98% têm a medida do número.

### A solução em organograma (17/12/2026)

**Pedido do usuário:** "mudar o setor para um organograma como nos depositos". Os
quatro recursos eram cartões soltos embaixo do desenho dos depósitos.

1. **Um desenho só.** Do "Catálogo único" saem os mesmos fios pontilhados até
   Vitrine, Reserva, Preço e Ofertas. O nome de cada um ganhou a caixa dos
   depósitos: a mesma forma diz que é tudo parte do mesmo caminho.
2. **O texto não mudou**, nem os quatro desenhos.
3. **Cada tela tem o seu arranjo.** No computador, os quatro lado a lado, e o bloco
   inteiro cabe na tela. De 641 a 1200 px, dois a dois, com o tronco no meio. No
   celular, em pé, com o tronco à esquerda: lê-se de cima para baixo, sem rolar
   para o lado.
4. **O movimento conta a história.** Os fios se desenham depois que as caixas
   chegam, do depósito para o cliente. Com o mouse em cima de um recurso, acende o
   caminho até ele.
5. **No papel e para quem lê com leitor de tela** ficam só os textos: os fios são
   enfeite.

## O cartão de agendar (16/12/2026)

**Pedido do usuário:** trocar textos do cartão pelos da folha que ele mandou
(uma frase, o botão e o link de dúvida para o WhatsApp), sem o nome da seção,
com cuidado de experiência e sem cara de site de escola.

**O que foi feito, e por quê:**

1. **A frase é uma só, em dois tamanhos.** O convite ("Conheça o potencial da
   Homio Stones para sua operação comercial") é grande; o como ("em uma
   demonstração personalizada com um de nossos especialistas.") vem menor.
   Nenhuma palavra mudou.
2. **Os botões vêm logo depois da frase**, como na folha, e os três passos
   desceram para o pé. No celular, o botão ficava fora da tela para quem chegava
   por "Agendar demonstração".
3. **Um botão cheio e um só de contorno.** Agendar é o principal; a dúvida é o
   segundo caminho. O ícone do WhatsApp é de uma cor só, branco: diz para onde
   leva sem pôr verde na página.
4. **A nota dos 45 minutos fica junto do botão de agendar.** Embaixo do
   WhatsApp, parecia que a dúvida levava 45 minutos.
5. **O link de dúvida abre em outra aba**, com a mensagem pronta: quem tem dúvida
   ainda está lendo a página.

**Desde 18/12/2026**, a pedido, tudo fica no meio, a nota dos 45 minutos saiu, o
botão de agendar ficou sozinho e maior, e a dúvida virou um link discreto no canto de
baixo, à direita do cartão ([como](desenhos-das-fichas.md)). Os itens 3 e 4 acima
contam como era até então.

Em aberto: o número do WhatsApp (TAREFAS 1.16) e se os três passos, que não estão na
folha, continuam (1.17).

## O cabeçalho das dúvidas (16/12/2026)

**Pedido do usuário:** trocar o rótulo e o título por um texto seco, "Principais
Dúvidas", em negrito, na tipografia da Homio, "com cara de design abstrato e
minimalista, porém bem elaborado".

**Onde achei a letra:** o site da Homio carrega só a Montserrat (400 a 900) e os
títulos de seção dele são extrabold. O PDF da identidade visual só trata do
logo e não nomeia outra letra. A página já usa a Montserrat; o título vai no
peso 800.

**O que foi feito, e por quê:**

1. **Só o texto.** Sem rótulo e sem subtítulo: o rótulo repetia o título.
2. **Letra pesada, apertada e grande.** Montserrat 800, espaço entre letras de
   -0,035 em, de 40 a 80 px no computador e de 36 a 56 px até 860 px (era de 32
   a 60; o usuário pediu para aumentar quando o desenho saiu). Em tela estreita
   quebra em duas linhas ("Principais" e "Dúvidas"), balanceadas.
3. **O desenho saiu.** A primeira versão tinha um ponto de interrogação
   desmontado (gancho, haste e ponto) com ondas saindo do ponto, ao lado do
   título. O usuário achou "ridículo" e mandou tirar (16/12): o HTML, o CSS e as
   animações dele foram apagados. O título fica sozinho, sem enfeite.

**Modelo 1 (16/12/2026, teste pedido pelo usuário):** as perguntas vão para o
meio da página e ficam mais largas, "para cobrir as margens", e o texto vai só
em cima delas. De 861 px para cima, o título fica em cima, e as perguntas
ocupam a largura do container, do logo ao botão do cabeçalho. As respostas
continuam com até 64 caracteres por linha: a pergunta é larga, o texto de
leitura não. Até 860 px os dois modelos são iguais. É ligado pela classe
`duvidas--centro` no `index.html`; sem ela, volta ao modelo de duas colunas
(título preso à esquerda, perguntas à direita), que continua no CSS para
comparar. Quando um modelo for escolhido, apagar o outro.

Em aberto: se o modelo 1 fica (TAREFAS 1.18).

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
| [Página única e tema](pagina-e-tema.md) | Vale a página única. O seletor e o tema escuro saíram em 15/12: um tema só, o claro. Mudaram as âncoras, e a página ganhou uma linha de rodapé com o caminho de volta para a Homio |
| [Texto curto](texto-curto.md) | Vale para títulos e linhas de apoio. O subtítulo do topo, os roteiros e as respostas das dúvidas são frases inteiras, por pedido |
| [Marca Homio e Stonera](marca-homio-stonera.md) | Substituída. A marca da página é a da Homio; a Stonera é citada só na linha de prova do topo |
| [Moldura dos Benefícios](moldura-beneficios.md) | A moldura saiu. A regra de cuidar da interface sem estragar a estrutura continua; esta limpa mudou a estrutura porque o pedido foi esse |
| [Movimento](movimento.md) | Vale. As peças e o trilho saíram; a mola agora move a pilha de chapas, as dúvidas e as setas do carrossel |
| [Cabeçalho embaçado](cabecalho-embacado.md) | Desde 16/12 o cabeçalho é o do site da Homio, e desde 17/12 é o único menu. A regra fica para barra de ponta a ponta |

## Ainda aberto

Estão no [TAREFAS.md](../TAREFAS.md), fases 1 e 2. Os que travam a publicação:

- **A Stonera.** O case saiu, mas a linha de prova do topo
  ainda cita a Stonera e o tamanho do catálogo dela. O texto do site da
  Homio, de propósito, não cita o cliente pelo nome: "citar nome exige
  autorização de quem é dono do dado". Falta a autorização.
- **Resultado de venda.** A página não mostra mais nenhum resultado de cliente.
  Quando houver um aprovado, decidir onde ele entra.
- **Stone Profits.** Resolvido: a página não cita esse sistema (conferido em 17/12).
  Os que ela cita são o RedSIS e o Mobgran, na primeira dúvida, no texto que o
  usuário mandou.

## Como voltar

`git switch site-antes-da-limpa` mostra a página de antes (commit `9cb1769`).
A de antes do ajuste de marca de 11/12 continua em `site-antigo` (`50de532`).

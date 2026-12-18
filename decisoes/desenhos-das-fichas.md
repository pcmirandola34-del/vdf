# Os desenhos e a borda das fichas, e o cartão de agendar no meio (18/12/2026)

**Pedido do usuário**, com duas fotos da página: no cartão de agendar, "centralizar
título e sub, tirar 45..., centralizar botões e destaque no agendamento, talvez deixar
o WhatsApp mais de lado"; e "produzir uma arte visual UX e profissional pra cada
cubinho de resultados". **Mais tarde, no mesmo dia:** "joga o link de _blank do
whatsapp pro canto inferior direito e aumenta mais o botao de agendamento". **Depois
do envio:** "deixar claro que são cards com linhas estilosas em volta" e "coloca uma
borda em volta de cada card pra sinalizar que são cards". Os desenhos ficam.

## O cartão de agendar

1. **Tudo no meio:** o título, o subtítulo e o botão de agendar. A luz do fundo do
   cartão foi para o meio junto.
2. **A linha "45 minutos por Google Meet, sem compromisso e sem cartão." saiu.** Os
   três passos do pé continuam, à espera de decisão (TAREFAS 1.17).
3. **O destaque do agendamento:** o botão está sozinho no meio e é o maior da página.
   Em tela grande tem 440 por 89 px, com letra de 22 px (até 17/12, 60 px de altura e
   letra de 16 px; na primeira versão de 18/12, 343 por 71 px). Encolhe com a janela,
   sem degrau, e no celular ocupa a largura toda (73 px de altura numa tela de
   390 px). Tem uma luz roxa atrás, do tamanho dele, que respira devagar. Quando o
   cartão aparece, um reflexo atravessa o botão uma vez, e para.
4. **O WhatsApp no canto de baixo, à direita do cartão.** Era um botão de contorno do
   mesmo tamanho do de agendar; virou um link discreto (o ícone, o texto e um fio
   embaixo). Na primeira versão do dia ficou ao lado do botão, porque "mais de lado"
   foi lido como "menos chamativo, ao lado"; o usuário esclareceu em seguida, e o link
   foi para o canto: a 30 px da borda da direita e a 26 px da de baixo (no celular, na
   beira do conteúdo, a 22 px). Para o dedo, continua com 44 px ou mais de altura.
5. **No HTML, o link mudou de lugar:** saiu de `.agende__acao`, que ficou só com o
   botão, e foi para depois dos três passos, dentro de `.agende__duvida`. A ordem de
   leitura e do Tab é a que se vê: frase, botão, passos, dúvida.
6. **A dúvida aparece junto com o cartão**, sem entrada própria. Com `data-revelar`,
   ela só entrava depois de passar dos 6% de baixo da janela: com o cartão inteiro à
   vista (janela de 1920 por 900 px), o canto ficava vazio até a pessoa rolar.
7. **O cartão corta o que sobra com `overflow: clip`**, como o topo e a faixa dos
   Diferenciais. Com `hidden`, ele rolava por dentro quando o navegador levava um
   trecho dele para o meio da tela (a busca na página faz isso), porque o brilho do
   fundo é maior que o cartão: o conteúdo subia 266 px. Achado ao medir o link no canto.
8. **O botão de voltar ao topo não fica em cima da dúvida.** Os dois moram do lado
   direito: ele, preso no canto de baixo da janela; ela, no canto de baixo do cartão.
   Com a página no fim, ele fica 113 px ou mais abaixo dela, de 280 a 2400 px de
   largura, porque o rodapé vem depois do cartão (no site da Homio o rodapé é maior, e
   a folga também). Em janela de até uns 1300 px de largura, ela passa por baixo dele por
   um instante, enquanto a página rola, como qualquer texto dessa beira.

## Os desenhos das quinze fichas

**O que havia:** desenhos só de formas, sem letra, feitos para "explicar sem ler"
(15/12). Na foto do usuário, o da ficha "Mais segurança nas negociações" parecia um
rascunho: barras cinza e uma chapa.

**O que foi feito, e por quê:**

1. **Cada desenho é uma tela do produto em miniatura**, na linguagem dos desenhos da
   Plataforma: folhas brancas com sombra, a foto de pedra da página, um roxo só, e
   verde só para o que está feito ou disponível. O fundo ganhou uma malha de pontos e
   uma luz no canto.
2. **Com rótulos de verdade**, que é o que faz parecer produto e não rascunho: nome de
   pedra, código do bloco, preço, hora. As barras cinza ficaram só onde o texto não
   importa.
3. **Uma ideia por desenho, a do texto da ficha** (tabela abaixo).
4. **Os rótulos são exemplos, escritos por nós:** nomes de pedra conhecidos (Taj
   Mahal, Calacatta, Nero Marquina, Patagônia), códigos (B-4812), preços (US$ 86, 94 e
   102), horas e contagens (128 curtidas, "+ 120 clientes"). Não são dado de cliente
   nem promessa de resultado. Falta o usuário aprovar (TAREFAS 1.14).
5. **Quem desenha é uma ferramenta, `scripts/desenhos/`.** Cada cena é escrita em
   `fichas.cjs` com peças prontas (`pecas.cjs`: folha, foto, etiqueta, botão, ícone,
   pessoa), e o `desenhos.cjs` grava o resultado no `index.html`. Três motivos: a
   largura de cada etiqueta sai da medida da letra, pelo idioma mais comprido, e assim
   o desenho é igual em português e inglês e nada vaza; o recorte da foto é conferido
   (ela só é nítida da metade para a direita); e os quinze saem com o mesmo traço.
6. **Os rótulos vão para o site da Homio nos dois idiomas:** o gerador do pacote lê a
   lista de `fichas.cjs`.
7. **O movimento é o de antes:** quando a ficha aparece, as peças sobem e os fios se
   traçam, uma vez. Nada fica animando sem parar ([página leve](pagina-leve.md)).
8. **Continuam sendo enfeite.** Quem usa leitor de tela ouve o título, o texto e o
   nome da ferramenta; no papel, os desenhos não saem.

| # | Ferramenta | O desenho |
|---|---|---|
| 1 | Catálogo digital inteligente | A página do catálogo no navegador: pedras com foto e nome, uma escolhida, o botão "Reservar" e o aviso "Online 24 h" |
| 2 | Catálogo integrado ao estoque | A lista do estoque (disponível, reservado, vendido) ligada ao cartão do catálogo: o que muda numa aparece no outro |
| 3 | Tabelas de preços personalizadas | A mesma pedra com três preços: distribuidor, marmoraria e construtora |
| 4 | Ofertas automatizadas | A oferta de um material saindo para a lista de clientes, cada um com o visto de enviado |
| 5 | Pipeline comercial | O quadro de etapas (cotação, negociação, proposta, fechado) com um cartão sendo levado de uma para outra |
| 6 | Atendimento multicanal | Três canais chegando numa caixa só de conversas |
| 7 | Agentes de inteligência artificial | Três fusos (Brasil, EUA, China), o agente ativo, o contato qualificado e o vendedor que recebe |
| 8 | Automações comerciais | Um gatilho ("Proposta enviada"), a espera de dois dias e três ações: follow-up, tarefa e aviso |
| 9 | Relatórios e indicadores | Um painel: a linha de negociações, a conversão e as barras por vendedor |
| 10 | CRM e gestão de clientes | A ficha de um cliente, com preferências e histórico, à vista da equipe |
| 11 | Campanhas comerciais automatizadas | A lista de inativos, a campanha com o material e o comprador reativado, em ciclo |
| 12 | Landing pages e formulários inteligentes | Uma página com formulário e o aviso de contato novo, já qualificado |
| 13 | QR Codes e links inteligentes | O código da feira lido pela câmera, o contato salvo e o follow-up enviado na hora |
| 14 | Calendários inteligentes | A agenda da semana com as reuniões de cada vendedor e o lembrete |
| 15 | Gestão de mídias sociais | As publicações planejadas, uma publicação com curtidas e comentários e a resposta automática |

## A borda das fichas

**O que havia:** a ficha não tinha caixa. Só o desenho tinha fundo, e o título, o texto
e o pé ficavam soltos na página (decisão de 15/12). Não dava para ver onde uma ficha
acabava e a outra começava.

**O que foi feito, e por quê:**

1. **Cada ficha é um cartão:** fundo branco e uma linha de 1 px em volta, cinza, com o
   roxo do símbolo acendendo no canto de cima, à esquerda, e o azul no de baixo, à
   direita. São as cores e os cantos da luz do fundo da página; a linha é discreta, mas
   não some no cinza-claro do fundo. As três cores são variáveis novas do tema
   (`--ficha-linha`, `--ficha-linha-roxa` e `--ficha-linha-azul`).
2. **O desenho fica dentro do cartão**, a 13 a 15 px da linha, e o texto alinha com ele.
   A curva do cartão é a do desenho mais essa folga: as duas andam juntas.
3. **Com o mouse em cima, a linha inteira fica roxa, devagar.** O cartão não sobe, como
   sobem outros cartões da página, porque quem move a ficha é o carrossel.
4. **O pé ("Ferramenta") fica no fundo do cartão.** As fichas dividem as mesmas linhas
   de altura, para os títulos ficarem alinhados. Quando um nome de ferramenta ocupa duas
   linhas (em 1440 px, só "Landing pages e formulários inteligentes"), as outras catorze
   ficavam com 48 px vazios embaixo do pé. Agora a folga de baixo é a mesma em todas (19
   a 21 px); o fio de cima do pé desce junto.
5. **O que o cartão tira de largura do texto:** de 1280 a 1920 px e em 860 px, títulos
   e textos continuam com o mesmo máximo de linhas de antes (duas e três). Em 768 px,
   dois textos passaram a quatro linhas; no celular (390 e 520 px), dois títulos
   passaram a três; em 320 px, alguns textos a cinco. A ficha ficou uns 42 px mais alta.
6. **As setas continuam no meio do desenho**: a conta da altura delas leva em conta a
   linha e a folga.
7. **No papel, a ficha continua sem caixa**, como antes: as quinze ferramentas saem em
   grade, só o texto.
8. **A varredura acusou o pé com contraste 3,7, e era engano dela.** O branco da ficha
   é uma camada de fundo por cima do degradê da linha; a varredura tratava as duas
   camadas como alternativas e media o texto contra o roxo. Ela passou a empilhar as
   camadas, e `scripts/sonda/prova-do-fundo.cjs` prova que ela continua pegando o
   defeito de verdade. A linha não mudou por causa disso.

## Para mexer

- **Mudar um desenho:** editar `scripts/desenhos/fichas.cjs`, rodar
  `node scripts/desenhos/desenhos.cjs` e depois `node scripts/site-novo/gerar.cjs`. O
  SVG das fichas no `index.html` não se edita à mão: `desenhos.cjs --conferir` acusa.
- **Ver de perto:** `node scripts/desenhos/desenhos.cjs --tira 1-3 3` (três desenhos
  ampliados) ou `--galeria` (as quinze fichas). Com `--ingles` no fim, os rótulos
  saem em inglês. As fotos saem em `.tmp/desenhos/`.
- **Medir o cartão de agendar:**
  `node scripts/sonda/medir.cjs 1440,768,390c claro scripts/sonda/agendar-conta.js 1500`.
- **Medir as fichas** (a linha, as folgas, as linhas de cada título e texto, as setas):
  `node scripts/sonda/medir.cjs 1920,1440,1024,390c claro scripts/sonda/fichas-conta.js 1500`.
  Para ver a linha roxa do mouse:
  `node scripts/sonda/recorte.cjs ".vitrine" pairar 1440 claro 2 4500 0 1500 --pairar=".ficha:nth-child(2)"`.
- **Voltar ao que era:** ramo local `antes-do-agende-e-das-artes` (commit `ab58fb4`),
  de antes do dia; ramo local `antes-da-duvida-no-canto` (commit `ba4817a`), com os
  desenhos novos e a dúvida ainda ao lado do botão; ramo local
  `antes-da-borda-nas-fichas` (commit `35b7640`), com tudo do dia menos a borda.

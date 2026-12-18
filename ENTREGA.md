# Homio Stones, estado da entrega

Guia para continuar o projeto: o que existe, as regras, o que mudou por último,
como testar e as armadilhas. O que falta está no [TAREFAS.md](TAREFAS.md).

Última atualização: 18/12/2026, no computador `opera`.

## Para retomar

1. Leia o `CLAUDE.md`, este arquivo e o `TAREFAS.md` (começa em "Por onde continuar").
2. Abra o `index.html` pelo Live Server e role a página inteira.
3. O contexto da landing está em [decisoes/landing-homio-stones.md](decisoes/landing-homio-stones.md), o da ordem das seções em [decisoes/pagina-sem-case.md](decisoes/pagina-sem-case.md) e o dos desenhos e da borda das fichas e do cartão de agendar em [decisoes/desenhos-das-fichas.md](decisoes/desenhos-das-fichas.md). O plano de redesenho dos textos e tópicos (proposta de 16/12, ainda sem aplicar) está em [decisoes/plano-redesign-topicos.md](decisoes/plano-redesign-topicos.md).
4. Voltar para a página de antes: `git switch site-antes-da-limpa` (branch local, commit `9cb1769`).

---

## 1. O que é e como rodar

Landing page do **Homio Stones**, o produto que lê o estoque do ERP do cliente
e monta um catálogo online, com foto real de cada bundle, preço por cliente,
reserva e oferta em português e inglês. É para exportadoras e distribuidoras de
mármore, granito e quartzito. Quem chega vem de uma chamada dentro do site da
Homio. A página não tem case desde 17/12; a Stonera é citada só na linha de prova
do topo (TAREFAS 2.1).

| | |
|---|---|
| Página | `index.html`, uma só: topo (`#topo`), `#plataforma`, `#diferenciais`, `#depoimento`, `#estrutura`, `#resultados`, `#duvidas` e `#agendar` |
| Código | HTML, CSS e JavaScript puros, sem biblioteca e sem build |
| Fonte | Montserrat, do Google Fonts |
| Abrir | Live Server do VS Code ou o `index.html` direto do disco |
| Repositório | github.com/pcmirandola34-del/vdf (público) |
| Vercel | <https://homiostones.vercel.app/>. Cada envio à `main` publica, fora da busca ([decisão](decisoes/vercel.md)) |
| Base de desenho e textos | ramo `landing-homio-stones` do site da Homio (`i18n/stones.ts`) |

---

## 2. Mapa de arquivos

| Arquivo | O que faz |
|---|---|
| `index.html` | seções, textos e a ordem dos scripts |
| `css/style.css` | layout e componentes. Quebras em 960, 860, 640, 520 e 380 px. No fim: reduzir movimento, alto contraste e impressão |
| `tema/tema.css` | as cores da página, que tem um tema só (o claro); `.cena-escura` recebe as cores escuras |
| `interface/nucleo.js` | base comum |
| `interface/fisica.js` | molas |
| `interface/rolagem.js` | rolagem suave até a seção |
| `interface/chegada.js` | só desta página, sempre o último do sistema: recarregar volta ao topo, voltar pelo navegador retoma a leitura, e a entrada do topo |
| `interface/cena.js` | o que segue a rolagem: o botão de voltar ao topo, com o anel de leitura, o brilho do fundo e a pilha de chapas |
| `interface/bundle.js` | o mouse inclina a pilha de chapas do topo |
| `interface/adaptacao.js` | janela mudando de tamanho sem tranco |
| `interface/revelar.js` | entradas e números que contam |
| `interface/vitrine.js` | o carrossel de ferramentas da seção Resultados: anda sozinho em ciclo, sem cópias das fichas; para com o mouse em cima, com o foco ou quando o seguram; as duas setas passam uma ficha por vez; arrasta com mouse e dedo e monta os desenhos |
| `interface/descanso.js` | pausa as animações sem fim que estão fora da tela |
| `interface/duvidas.js` | as dúvidas abrem e fecham com mola; sem ele, o navegador abre e fecha sozinho |
| `interface/interface.css` | estilos das entradas e do movimento |
| `cabecalho-homio/` | réplica do menu do site da Homio, o único da página. Serve para ver como ela fica lá e não vai no pacote |
| `site-novo/` | o pacote da landing para o site da Homio: `LEIA-ME.md`, `instalar.cjs` e `arquivos/`, que é gerada: não editar à mão |
| `scripts/site-novo/` | o gerador do pacote (`gerar.cjs`), os textos em inglês (`textos.cjs`) e a prova no navegador (`provar.cjs`) |
| `scripts/desenhos/` | os desenhos das quinze fichas de Resultados: as cenas (`fichas.cjs`), as peças (`pecas.cjs`), as medidas da letra (`medidas.json`) e o `desenhos.cjs`, que grava no `index.html` e fotografa |
| `assets/pedra/` | a foto de pedra das chapas e dos desenhos, em 900 px (`scripts/marca/reduzir-foto.cjs`) |
| `assets/marca/` | o logo da Homio, os ícones da aba e do celular e a imagem que aparece ao compartilhar o link (`scripts/marca/previa-do-link.cjs`) |
| `vercel.json`, `.vercelignore` | fora da busca, com três cabeçalhos de segurança; só a página sobe |

Ordem dos scripts, todos no fim da página: `nucleo`, `fisica`, `rolagem`,
`cena`, `bundle`, `adaptacao`, `vitrine`, `descanso`, `duvidas`, `revelar` e
`chegada`; depois, o `cabecalho-homio/cabecalho.js`.

Atributos no HTML: `data-revelar` (aparece ao entrar), `data-adaptar` (desliza
quando o layout muda) e `data-contar` (conta do zero, número no formato brasileiro).

---

## 3. Regras do projeto

| Regra | Por quê |
|---|---|
| Uma página só, seções em âncoras; rodapé só com o caminho de volta à Homio | É uma extensão do site da Homio |
| A ordem das seções é a de 17/12: topo, Plataforma (com o Catálogo em primeiro), Diferenciais, o problema e a solução, "Com essa estrutura", Resultados, Dúvidas e Agendar. Não há case ([decisão](decisoes/pagina-sem-case.md)) | Pedido do usuário |
| Texto longo vira blocos: um parágrafo, uma ideia, com número, título, frase de abertura, lista curta e um desenho ao lado; o último parágrafo vira o fecho em pílulas ([decisão](decisoes/landing-homio-stones.md)) | Pedido do usuário em 15/12: texto confortável de ler, sem fadiga |
| Lista longa passa de lado, e não empilhada: poucas fichas por vez, letra grande, andando sozinha devagar. Para com o mouse em cima, e duas setas passam uma ficha por vez ([decisão](decisoes/pagina-sem-case.md)) | Pedidos do usuário em 15 e 17/12. O público é de 40 anos para cima |
| Ideia que entra ou muda de lugar vem comprimida: uma frase e um desenho pequeno, do tamanho dos vizinhos ([decisão](decisoes/pagina-sem-case.md)) | Correção do usuário em 17/12: "não era pra literalmente colar tudo" |
| A tipografia é a da Homio: Montserrat; título em 800 com -0,03 em; parágrafo em 500 com 1,6; rótulo em caixa alta; destaque em negrito roxo ([medidas](decisoes/pagina-sem-case.md)) | Pedido do usuário em 17/12 |
| A fala do Eduardo sai palavra por palavra | É depoimento. A conferência acusa qualquer mudança |
| O topo desde 15/12 leva o texto de teste pedido pelo usuário ("Esteja à frente das próximas decisões de compra dos seus clientes."); o de 14/12, que dizia numa frase o que é, como resolve e como a gente faz, está no commit `3e92cf9` | Teste pedido em 15/12 ("para ver se vai ficar bom"); falta aprovar (TAREFAS 1.1) |
| Títulos curtos, sem travessão | [decisão](decisoes/texto-curto.md) |
| Nada inventado: cada promessa e número tem fonte | Textos do site da Homio e os que o usuário manda prontos |
| A página tem um tema só, o claro, também para quem usa o navegador no escuro: sem botão de tema. Topo, Diferenciais e cartão de agendar são escuros, como no site da Homio | Desenho do site da Homio; pedido do usuário em 14/12, esclarecido em 15/12 |
| Toda cor nova ganha variável em `tema/tema.css` | Um lugar só para mudar a cor da página |
| Os desenhos das fichas de Resultados são escritos em `scripts/desenhos/fichas.cjs` e gravados no `index.html` pelo `desenhos.cjs`: o SVG de lá não se edita à mão. Os rótulos são exemplos (nome de pedra, código, preço, hora), nos dois idiomas ([decisão](decisoes/desenhos-das-fichas.md)) | Pedido do usuário em 18/12: arte profissional em cada ficha. A ferramenta mede as letras e confere os recortes da foto |
| Um menu só, o do site da Homio. A landing não tem menu nem índice próprio | Pedido do usuário em 17/12 ([decisão](decisoes/site-da-homio.md)) |
| Muito movimento, sempre suave; "reduzir movimento" respeitado | [decisão](decisoes/movimento.md) |
| Sem JavaScript e no papel a página se lê inteira | Acessibilidade e impressão |
| Dado interno (briefing, contatos) não entra na página nem no repositório | O repositório é público |
| Ferramentas em `scripts/`, o que geram em `.tmp/` | Para não se perderem |
| Conversa, comentários e documentos em português | Pedido do usuário |
| Antes de entregar: `conferir.cjs` e, conforme o que mudou, `varrer.cjs`, `casos.cjs` e `navegadores.cjs` (seção 5) | Rodam em Node. As de `conferir/` e `varrer/` têm uma gêmea em `.ps1`: mudou um teste numa, mude na outra |
| Mudou a página: rodar `node scripts/site-novo/gerar.cjs` | O pacote do site da Homio sai desta página ([decisão](decisoes/site-da-homio.md)) |

---

## 4. O que mudou por último

**18/12/2026, à tarde, depois do envio, no computador `opera`: uma borda em volta de
cada ficha de Resultados.** Pedido do usuário: "coloca uma borda em volta de cada card
pra sinalizar que são cards"; os desenhos ficam. O porquê está em
[decisoes/desenhos-das-fichas.md](decisoes/desenhos-das-fichas.md).

- **Cada ficha virou um cartão:** fundo branco e uma linha de 1 px em volta, cinza, com o
  roxo do símbolo acendendo no canto de cima e o azul no de baixo (variáveis novas no
  `tema/tema.css`); com o mouse em cima, a linha inteira fica roxa. O desenho fica
  dentro, a 13 a 15 px da linha, com a mesma curva. No papel, a ficha segue sem caixa.
- **O pé ("Ferramenta") fica no fundo do cartão:** quando um nome ocupava duas linhas,
  as outras fichas ficavam com 48 px vazios embaixo. Agora são 19 a 21 px em todas.
- **A varredura empilha as camadas do fundo.** Ela acusou o pé com contraste 3,7, como
  se o texto estivesse sobre o roxo da linha; era engano dela (o texto está sobre o
  branco). `scripts/sonda/prova-do-fundo.cjs` prova o conserto.
- **Ferramentas:** `scripts/sonda/fichas-conta.js` mede as fichas (com `medir.cjs`), e o
  `recorte.cjs` ganhou `--pairar`, para fotografar com o mouse em cima.

Conferido: a conferência inteira (27 de 27); a varredura em nove larguras, sem achado,
depois do conserto; 83 larguras sem transbordo nem texto cortado; 23 medidas de uso sem
defeito, com o papel igual (11 folhas); o carrossel em dez situações (uma medida de
teclado em 768 px saiu fora uma vez e passou ao repetir); 60 quadros por segundo em
todas as seções; Firefox e motor do Safari; a prova do fundo, 4 de 4; e as fichas em
onze larguras, de 320 a 1920 px (de 1280 px para cima, títulos e textos com as mesmas
linhas de antes; no celular, dois títulos passaram a três linhas).

Para voltar ao que era: ramo local `antes-da-borda-nas-fichas` (commit `35b7640`).

**18/12/2026, no computador `opera`: o cartão de agendar no meio, com o botão maior e a
dúvida no canto, e um desenho novo em cada ficha de Resultados.** Pedidos do usuário; o
porquê de cada escolha está em
[decisoes/desenhos-das-fichas.md](decisoes/desenhos-das-fichas.md).

- **Cartão de agendar:** título e frase no meio; a linha dos 45 minutos saiu; o botão
  "Agende sua demonstração" ficou sozinho, no meio, e é o maior da página (440 por
  89 px em tela grande, com letra de 22 px; eram 60 px de altura e letra de 16 px);
  "Gostaria de tirar uma dúvida" virou um link discreto no canto de baixo, à direita do
  cartão, depois dos três passos, e segue abrindo o WhatsApp em outra aba.
- **Os quinze desenhos das fichas** viraram telas do produto em miniatura, com rótulos
  de exemplo em português e inglês. São escritos em `scripts/desenhos/fichas.cjs` e
  gravados no `index.html` pelo `desenhos.cjs`; as cores são variáveis novas do
  `tema/tema.css`.
- **Dois defeitos escondidos, achados ao medir:** o cartão rolava por dentro quando o
  navegador levava um trecho dele para o meio da tela (o conteúdo subia 266 px), e
  agora corta com `overflow: clip`; e o teste "cortado" da varredura tomava o brilho do
  botão roxo por texto cortado, e agora confere se o que está escrito sai mesmo da
  caixa (`scripts/sonda/prova-do-cortado.cjs` prova o teste).
- **Pacote do site:** os rótulos dos desenhos vão nos dois idiomas (99 pares) e o
  gerador passou a levar o atributo `clip-path`; a `provar.cjs` procura o WhatsApp no
  lugar novo.

Conferido, com a página final: a conferência inteira (27 de 27), e a mesma no Firefox e
no motor do Safari (62 de 62); contraste, toque e foco em nove larguras, sem achado; 83
larguras sem transbordo nem texto cortado; 23 medidas de uso sem defeito, com o papel
(11 folhas); o carrossel em dez situações (178 itens); 60 quadros por segundo em todas
as seções; o cartão em dezessete larguras, de 280 a 2400 px (título, frase e botão no
meio; a dúvida a 30 px da direita e a 26 px de baixo do cartão, 22 px no celular; no
fim da página, o botão de voltar ao topo fica 113 px ou mais abaixo dela); e os quinze
desenhos em inglês, de perto. Não conferido: Opera, celular de verdade e as gêmeas em
`.ps1`.

Enviado no mesmo dia, a pedido do usuário: ao vdf, que publica na Vercel, e ao ramo
`pagina-homio-stones` do site da Homio. Na Vercel, os 24 arquivos que sobem saíram
iguais aos do commit, byte a byte, e a página abriu sem erro em 1440 e 390 px
(`scripts/sonda/no-ar.cjs`, ferramenta nova: era uma conta avulsa em 17/12). No site, a
montagem (48 páginas), os testes e a acessibilidade passaram, e o contraste não acusou
nenhum par de cores vindo da landing. A prova no navegador passou inteira (138 de 138)
numa cópia do site em que a landing montada saiu igual à do ramo, byte a byte: a página
ficou igual a esta, elemento por elemento (1.465), de 320 a 1440 px, e o inglês não tem
texto cortado.

Para voltar ao que era: ramo local `antes-do-agende-e-das-artes` (commit `ab58fb4`), de
antes do dia; ramo local `antes-da-duvida-no-canto` (commit `ba4817a`), com a dúvida
ainda ao lado do botão.

**17/12/2026, à tarde, no computador `opera`: o case sai; entram os Diferenciais, o
problema e a solução e as setas do carrossel.** Pedidos do usuário; o porquê de cada
escolha está em [decisoes/pagina-sem-case.md](decisoes/pagina-sem-case.md).

- **O case saiu inteiro.** A ideia do catálogo único ficou, comprimida, na frente 01 da
  Plataforma, como algo que a Homio faz para toda empresa.
- **Diferenciais Homio:** faixa escura com o texto do roteiro e o desenho que era do case.
- **"Nós ouvimos o mercado e trouxemos a solução":** a fala do Eduardo, palavra por
  palavra, e uma resposta para cada dor que ele cita.
- **"Com essa estrutura, sua empresa:"** virou seção própria, depois do depoimento.
- **O carrossel** ganhou duas setas, perto dos cantos da janela, e voltou a parar com o
  mouse em cima.
- **A tipografia do site da Homio** em tudo: o parágrafo passou de 400 para 500.

Conferido: a conferência inteira (27 de 27), e a mesma no Firefox e no motor do Safari
(62 de 62); o carrossel em quatro larguras, no dedo e no papel; 23 medidas de uso sem
defeito; 83 larguras sem transbordo nem texto cortado; contraste, toque e foco em nove
larguras (três delas de novo depois dos últimos ajustes); 60 quadros por segundo em
todas as seções. No papel, três acertos: um cartão com metade em branco, um vazio no
lugar do desenho e a fala que ia sozinha para outra folha. Não conferido: Opera, celular
de verdade e as gêmeas em `.ps1`.

Publicado no mesmo dia, com o ok do usuário: no vdf (e na Vercel, onde os arquivos
saíram iguais aos daqui) e no ramo `pagina-homio-stones` do site da Homio. Lá, a montagem
(48 páginas), os testes e a acessibilidade passaram, e a página ficou igual a esta,
elemento por elemento, de 320 a 1440 px. A `provar.cjs` deixou de comparar a letra das
setas, que não têm texto, e a pose de animação em pausa fora da tela.

Para voltar ao que era: ramo local `antes-de-tirar-o-case` (commit `8ca8bcd`).

**17/12/2026, no começo da tarde, no computador `opera`: a lista de pendências e a saída
do índice.** Commits `78f7843` a `8ca8bcd`.

- O índice da página saiu: fica só o menu da Homio (pedido do usuário).
- O título do topo não dá mais o salto de 60 para 46 px logo depois de 960 px de largura.
- No papel sai o número final, mesmo no meio da contagem.
- Prévia do link, ícone do celular e cabeçalhos de segurança.
- Dois consertos: os recortes de pedra do catálogo no Safari e o pé do "ç" no cartão de
  agendar.
- O instalador do pacote para quando um arquivo da landing foi editado no site.
- `casos.cjs` e `navegadores.cjs`, em Node.
- O organograma do case, feito no mesmo dia, durou até o case sair.

**17/12/2026, no computador `opera`: a landing roda dentro do site da Homio, num ramo do repositório do site.** Pedido do usuário: um ramo dele no repositório do site, com a nossa página rodando lá dentro ([decisão](decisoes/site-da-homio.md)). O ramo é o `pagina-homio-stones`, saído da `main` do site de 17/12, com um commit só: 26 arquivos, em `/stones` e `/en/stones`, com o menu e o rodapé de verdade. O ramo está no GitHub e, neste computador, em `Nova pasta\sitenovo-oficial`. À tarde a landing voltou a ser mudada aqui e a ir para lá pelo instalador, que para se um arquivo dela tiver sido editado no ramo. A `main` do site não foi tocada e nenhum pull request foi aberto (TAREFAS 1.5).

Conferido: as verificações da casa (tipos, testes, montagem com 48 páginas, acessibilidade e contraste); a prova no navegador inteira, 134 de 134; o site montado do zero, a partir do commit, numa pasta limpa; e o modo `npm run dev`, nos dois idiomas, em 1440 e 390 px, sem aviso no console. As páginas que já existiam no site saíram iguais às de antes. Não testado: Opera, Safari e celular de verdade. No gerador, só os comentários mudaram: os arquivos que vão para o site não citam mais folhas de estilo que lá não existem.

**17/12/2026, no computador `opera`: a conferência passa inteira, 23 de 23.** Os três itens que estavam vermelhos eram do teste, não da página, e o teste foi acertado ao que a página faz hoje: o primeiro trecho do título pode quebrar em duas linhas (texto de 15/12); as dúvidas no modelo 1 são uma coluna só, e o teste contava as partes de `minmax(...)` como colunas; o índice é medido depois dos 260 ms de saída. A página não mudou. A correção está em `scripts/conferir/roteiro.js`, `conferir.cjs` e `conferir.ps1` (este só com a sintaxe conferida, porque o PowerShell 7 não roda aqui).

**17/12/2026, no computador `opera`: a seta do botão de agendar saiu.** Pedido do usuário: tirar a seta do botão "Agende sua demonstração" (`index.html`, cartão de agendar). Saíram também as duas regras que só valiam para ela: o movimento no mouse em cima e a ocultação em telas de até 380 px. A seta para baixo do botão "Ver resultados" e a de voltar ao topo ficaram. O pacote do site da Homio foi gerado de novo (só o `Agendar.tsx` e o `estilo.css` mudaram). Na página, nenhum erro no console em 1440 e 390 px; a cópia de teste do site da Homio montou as 48 páginas com o pacote novo.

**16/12/2026, das 15h48 às 17h30, no computador `opera`: a landing pronta para o
site da Homio.** Pedido do usuário, junto com três ajustes
([decisão](decisoes/site-da-homio.md)). (1) O título do topo voltou a ter uma cor
só: a segunda linha estava em cinza. (2) As pílulas do fecho da Plataforma
respondem ao mouse: sobem 3 px e o visto se desenha. (3) O botão final não segue
mais o mouse; `interface/toque.js` foi apagado. (4) A página ganhou em cima uma
réplica do menu da Homio, só como prévia, e o nosso menu virou um **índice**: uma
barra menor, abaixo do topo, que some no cartão de agendar (fecha a 1.4). (5) A
pasta `site-novo/` tem a landing em React, em português e inglês, com um
instalador que a põe em `/stones` e `/en/stones`. O pacote é gerado desta página:
mudou aqui, rode `node scripts/site-novo/gerar.cjs`.

Testado numa cópia do site da Homio, no Chrome: 48 páginas montadas, sem violação
de acessibilidade, e a landing igual à nossa em 1440, 1024, 768, 390 e 320 px
(1.024 elementos, mesmo texto, lugar e medida). Nada foi enviado ao repositório do
site. Não testado: Opera, Safari e celular de verdade. O estado de antes está no
branch local `antes-do-cabecalho-homio`.

**16/12/2026, no computador `opera`: a página mais leve e o marcador de FPS.** O
usuário viu que o carrossel era feito de clones e pesava, e pediu para procurar
defeitos parecidos sem mexer na arte
([decisão](decisoes/pagina-leve.md)). O carrossel ficou com quinze fichas, sem
cópias: a que some no degradê da esquerda volta pela direita. Na velocidade de
cruzeiro quem o leva é a placa de vídeo. As animações sem fim param fora da tela;
os pontos verdes, as chapas do topo e o brilho do fundo deixaram de obrigar a
página a se refazer a cada quadro. De 1.606 para 1.071 elementos; em Resultados,
Case, Dúvidas e Agendar, com a página parada, ela era refeita uns 60 vezes por
segundo e agora nenhuma. A arte foi comparada pixel a pixel (`comparar-arte.cjs`).
**Ctrl+A** mostra e esconde um marcador de FPS, na pasta `temporario/`, que tem de
sair depois (TAREFAS 0.51). O estado de antes está no branch local
`antes-do-carrossel-leve`.

**16/12/2026, no computador `opera`: o carrossel não para mais com o mouse em
cima.** Pedido do usuário: tirar a parada do mouse em cima e deixar só o mover ao
pressionar. As fichas seguem andando com o mouse em cima; só param enquanto
alguém as segura (botão do mouse ou dedo apertado), enquanto se arrasta, ou com o
foco do teclado. Depois de arrastar ou de um toque, esperam 1 s e voltam a
andar (eram 2,5 s; o usuário pediu 1 s no mesmo dia). Ficaram o arrastar, a roda para o lado e as setas do teclado (com o foco).
Armadilha que isso mostrou: apertar com o mouse também dá foco à fileira (ela tem
`tabindex="0"`), e o foco parava o carrossel; sem o mouse em cima para disfarçar,
ela ficava parada depois de soltar. Agora só conta o foco de quem usa o teclado
(`:focus-visible`, e as setas); apertar com o mouse ou o dedo tira esse foco.
Mudou o `interface/vitrine.js`; a `vitrine.cjs` e o `roteiro.js` passaram a conferir
que o mouse em cima não para. Sem o mouse em cima para parar, o botão de pausa à
vista (TAREFAS 1.14) pesa mais.

**16/12/2026, no computador `opera`: as dúvidas no modelo 1.** Teste pedido
pelo usuário: de 861 px para cima, o título vai para cima das perguntas e elas
ocupam a largura toda, de margem a margem (a do container: de onde começa o logo
até onde termina o botão do cabeçalho), no meio da página. O título já não fica
preso ao lado. Até 860 px nada mudou. É ligado pela classe `duvidas--centro` no
`index.html`: sem ela, volta ao modelo de duas colunas, que continua no CSS para
comparar. Testado no Chrome: 83 larguras sem transbordo, dúvidas abrindo e
fechando sem salto, papel, alto contraste, sem JavaScript, "reduzir movimento",
teclado e mouse. Não testado: Opera, Safari e celular de verdade.

**16/12/2026, no computador `opera`: o cabeçalho das dúvidas.** O rótulo
"Principais dúvidas" e o título "O que se pergunta antes de agendar" saíram. No
lugar entrou só o texto "Principais Dúvidas", em negrito, na letra da Homio
(Montserrat 800, com o espaço entre letras fechado, como os títulos do site da
Homio), de 40 a 80 px (de 36 a 56 px até 860 px). Houve um desenho de ponto de
interrogação com ondas ao lado do título; o usuário achou ruim ("ridículo") e
mandou tirar, e ele saiu do HTML e do CSS junto com as animações dele.

**16/12/2026, no computador `opera`: o cartão de agendar com o texto da folha.**
Entraram a frase "Conheça o potencial da Homio Stones para sua operação
comercial em uma demonstração personalizada com um de nossos especialistas.", o
botão "Agende sua demonstração" e o link "Gostaria de tirar uma dúvida", para o
WhatsApp. O nome da seção não aparece, por pedido. A ordem é a da folha: frase e
botões primeiro, os três passos no pé. No celular, quem toca em "Agendar
demonstração" agora chega com os dois botões à vista (antes o botão ficava fora
da tela: a 973 px, numa janela de 842). **Falta o número do WhatsApp** (TAREFAS
1.16). Testado no Chrome: 83 larguras sem transbordo, cor do cabeçalho, papel,
alto contraste, sem JavaScript, "reduzir movimento", mouse e teclado. Não
testado: Opera, Safari, celular de verdade e as ferramentas de PowerShell 7.

**15/12/2026, às 18h30, no computador `opera`: o modo escuro sai.** Pedidos de
14/12, à noite (0.41 a 0.46). (1) Saíram o botão de tema e o tema escuro: a
página tem um tema só, o claro, também com o navegador no escuro. **O topo, o
case e o cartão de agendar continuam escuros**: a primeira versão do dia tirou
também esses blocos e o usuário mandou voltar ("apenas excluir a opção de modo
escuro"). (2) Saíram a foto de mármore do fundo do topo, as partículas e a luz
que seguia o mouse; ficaram o fundo escuro com brilho roxo, as chapas em 3D e o
botão ímã. (3) As dúvidas abrem e fecham com mola, e um clique no meio do
caminho inverte o movimento sem salto (`interface/duvidas.js`). (4) Fechou a
**0.36**: com a página rolada, a primeira folha impressa sai inteira. A 0.47
era do case antigo. Apagados `tema/tema.js` e `interface/particulas.js`, que
estão no commit `df15a0b`. Testado no Chrome: 83 larguras sem transbordo, cor
do cabeçalho em cada trecho, carrossel, dúvidas, teclado, mouse e papel. Não
testado: Opera, Safari, celular de verdade e as ferramentas de PowerShell 7
(TAREFAS 0.49).

**15/12/2026, no computador `opera`: case novo e sete dúvidas.** Os dois
textos vieram prontos do usuário. (1) O **case** (`#case`; antes era
`#case-stonera`) virou três atos: Desafio, com o desenho de dois depósitos que
não se falam; Solução implementada, com o caminho "depósitos, catálogo único,
site" e quatro recursos (Vitrine, Reserva, Preço, Ofertas), cada um com um
desenho que se monta; e Resultados, com cinco números em blocos (4.500, 97%,
98%, 3.700 e 63), sem linhas entre eles. **O texto não diz o nome do cliente, e a
página também não:** o case anterior, que tinha nome, selo, link e a tela de um
catálogo, saiu inteiro. A aba do menu agora é "Case". É nosso só o título, "Dois depósitos,
um catálogo só". (2) As **dúvidas** são sete, com a letra das respostas em
17 px (era 15). Nenhum JavaScript novo. O HTML antigo está no commit `692b0bb`.
Testado no Chrome: 83 larguras sem transbordo, dois temas, contraste, teclado,
papel, alto contraste, sem JavaScript e "reduzir movimento". Falta aprovar
(TAREFAS 1.1 e 1.15).

**15/12/2026, no computador `opera`: os Resultados viram o carrossel.** A
segunda seção do roteiro da Juliane, "O que sua empresa pode alcançar com a
Homio Stones", **é a seção Resultados** (`#resultados`, com a aba de sempre): o
usuário corrigiu, e a primeira versão tinha posto uma seção nova, com um rótulo
"Ferramentas", ao lado da antiga. Saíram os quatro cartões com número ("O que
muda na sua venda": 1 h, 24 h, 2 idiomas e 0), que estão no commit `692b0bb`, e
o CSS deles. Entrou no lugar o carrossel de quinze ferramentas,
que passa de lado sozinho, em laço, três por vez no computador e
uma no celular, numa velocidade de uma ficha a cada 11 s (para dar tempo de
ler; está no topo do `interface/vitrine.js`). Não tem setas, grupos nem
contagem: o usuário pediu para tirar. Para com o foco ou enquanto se segura (o mouse
em cima parou de parar em 16/12), e se arrasta com o mouse ou o dedo. Os textos são os do roteiro; o rótulo em cima
do título é "Resultados", o mesmo da aba. Cada ficha tem um
desenho próprio em SVG, sem dado real, que se monta quando aparece. Novos: `interface/vitrine.js`, as cores `--desenho-*` no
`tema/tema.css` e as sondas `vitrine.cjs` e `fluidez.cjs`. A primeira versão
(fileira que só passava quando se pedia, com setas e cinco grupos) está só na
conversa; não chegou a ser commitada. Falta aprovar
(TAREFAS 1.14).

Só a conferência do carrossel (`scripts/conferir/roteiro.js`, item
"Resultados") foi reescrita e testada na página; `conferir.ps1`, `casos.js` e
`varrer-firefox.ps1` foram ajustados sem poder rodar aqui (PowerShell 7).

**15/12/2026, no computador `opera`: topo novo e a seção Plataforma.** A
pedido do usuário. (1) O topo ganhou o texto de teste "Esteja à frente das
próximas decisões de compra dos seus clientes." (commit `692b0bb`). (2) Entrou
a seção **Plataforma** (`#plataforma`, com aba no menu), o roteiro da
subpágina: seis parágrafos que viraram uma abertura, o fio "Prospecção →
Pós-venda", quatro frentes alternando texto e desenho (histórico do cliente,
agentes de IA, gestão, catálogo ligado ao estoque) e um fecho em pílulas. Só
HTML e CSS: nenhum JavaScript novo, nenhuma cor nova no `tema/tema.css`. Os
desenhos são enfeite (`aria-hidden`), sem dado real. Na frente 04 a frase
original, que estava truncada ("À medida que, ao chegar um novo produto chega o
seu cliente já possa reservá-lo"), foi escrita como "À medida que um novo
produto chega, o seu cliente já pode reservá-lo". Falta aprovar (TAREFAS 1.12).

**14/12/2026, à noite, no computador `paulo`: as conferências refeitas.** A
página não mudou. Fecharam a 0.34 e a 0.27, que esperavam o PowerShell 7:

- `conferir.ps1` e `roteiro.js` refeitos para a landing: 39 itens (eram 32, da
  página antiga). Passaram os 39, nos dois temas.
- `casos.ps1` e `casos.js`: 15 situações de uso. Saíram as da página antiga
  (painel deitado, fonte do título, moldura parada, Esc longe); entraram a
  barra de 961 a 1200 px, as dúvidas pelo teclado e a letra. O `imprimir`
  fotografa cada folha do PDF com o leitor do próprio Chrome e mede a tinta
  dela. De 32 medidas, 28 certas, uma nota e três defeitos, todos achados
  novos da impressão (0.36 e 0.37).
- `varredura.js` (Chrome e Firefox): lê fundo em degradê, texto em degradê, o
  que passa atrás da barra presa e o véu dela. Na medida de base eram 16
  achados, 13 deles alarme falso no cabeçalho; ficaram 12, iguais nos dois
  navegadores: 6 da 0.38 e 6 da 0.39.

Achados registrados sem corrigir, a pedido do usuário: 0.36 a 0.39 (TAREFAS).
O mais sério é o 0.36: impressa com a página rolada, a primeira folha sai em
branco. As sondas da tarde só imprimiram do alto da página.

**14/12/2026, à tarde e à noite, no computador `opera`: a limpa.** A página foi
refeita a pedido do usuário, porque a anterior vendia a Homio Stones como
ferramenta de atendimento para marmorarias. Saíram as seções Desafio, Solução e
Benefícios (`interface/pecas.js` e `beneficios.js` apagados), a Playfair
Display, o selo "Homio × Stonera" e os números inventados. Entraram o topo com
foto de pedra e pilha de chapas em 3D, quatro resultados (hoje trocados pelo carrossel), o case com os números
públicos do catálogo da Stonera, oito dúvidas e o cartão de agendar. No caminho
foram acertados: cabeçalho sobre o cartão de agendar, alto contraste (antiga
0.29), impressão (antiga 0.33, inclusive os números em degradê que sumiam no
papel sem fundos) e o selo estreito, que saiu junto com a marca conjunta.

Conferido pelas sondas: 83 larguras de 1920 a 280 px sem transbordo nem texto
cortado; contagem, entrada, voltar pelo navegador e custo de rolagem; situações
de uso (teclado, sem JavaScript, reduzir movimento, alto contraste, impressão,
âncoras, cabeçalho). **Não conferido:** Opera, Safari, celular de verdade,
impressora e os scripts de PowerShell 7.

**14/12/2026, de manhã, no computador `paulo`.** Correção dos defeitos da
varredura de 11/12, a pedido do usuário: todos os livres e ao alcance deste
computador, sem corrigir o que aparecesse no caminho (isso virou tarefa).
Fecharam doze. A estrutura ficou igual: mesmo HTML (só um comentário mudou),
âncoras e pontos de quebra.

| Tarefa | O que era | Como ficou |
|---|---|---|
| 0.8 | No Firefox, os anéis do case e o anel de leitura ficavam sempre cheios | As três contas de `stroke-dashoffset` terminam em `* 1px` (`css/style.css`). Era também o "87% completando toda a volta", anotado pelo usuário em 12/12 |
| 0.10 | Menu compacto pelo teclado: o Tab saía do menu e ele ficava aberto | Aberto pelo teclado, o foco vai à primeira aba; quando o foco sai do cabeçalho, o menu fecha (`interface/navegacao.js`) |
| 0.11 | Celular deitado e baixo: o fim do menu ficava fora da tela | O menu tem altura máxima e rola por dentro (`css/style.css`) |
| 0.12 | No celular, os três números do case contavam juntos, antes de aparecerem | Cada número conta quando o bloco dele aparece (`interface/revelar.js`) |
| 0.13 | Abaixo de 320 px úteis, a página rolava para o lado e o texto do botão final saía do botão | A barra aperta aos poucos abaixo de 320 px e cabe até 256 px; o botão final ganhou folga e, se preciso, quebra em duas linhas (em 280 px quebra). O selo das marcas ainda não cabe ali (0.28) |
| 0.15 | Dois cliques seguidos no seletor de tema: o segundo se perdia | Um círculo por vez; o clique feito no meio fica na fila e vale o último (`tema/tema.js`). Medido com cliques a 140, 450 e 1300 ms e com o mouse de verdade |
| 0.16 | Faltava rodar quatro casos | Rodaram todos; o que acusaram virou 0.29 a 0.32 |
| 0.19 | Impressão: papel em branco no tema escuro e desenhos por fazer | No papel vale sempre o tema claro (`@media screen` em volta do escuro, no `tema/tema.css`) e tudo sai desenhado (`@media print` do `css/style.css`). O que ainda sai errado no papel está na 0.33 |
| 0.20 | Sem JavaScript no celular não havia navegação, e o seletor de tema não respondia | Sem a classe `js`, as abas ficam à vista embaixo do logo até 960 px, e o botão do menu e o seletor de tema não aparecem |
| 0.21 | # malformado no endereço dava erro no console | `H.porId` devolve `null` sem erro (`interface/nucleo.js`) |
| 0.23 | Voltar pelo navegador abria a página no topo | O `interface/rolagem.js` guarda a rolagem ao sair e retoma em "Voltar" e "Avançar"; recarregar segue no topo |
| 0.24 | Ferramentas não rodavam em pasta com espaço no nome | Aspas no caminho do perfil em `varrer.ps1`, `conferir.ps1`, `casos.ps1` e `fotos.ps1`. O PowerShell 7 tinha o mesmo defeito; as cinco ferramentas rodaram de uma pasta com espaço |

Da 0.26 fechou só a parte do Firefox: o `varrer-firefox.ps1` aceita
`-Firefox "caminho"` e procura também o da Loja. Ficaram abertas a 0.17
(celulares de verdade), a 0.18 (decisão do usuário), a 0.25 (espera a 0.4) e
o resto da 0.26 (é no computador `opera`).

Ferramentas: o `casos.ps1` ganhou `-Prazo`, reabre o Chrome quando uma página
trava, mede os dois cliques também com o mouse de verdade, a volta pelo
navegador nas duas situações e a página sem JavaScript em três larguras, e
fotografa as folhas impressas com o `scripts/varrer/pdf-foto.ps1`, novo.

Conferido no Chrome 158 e no Firefox 162: `conferir.ps1` com 32 de 32 itens;
`casos.ps1` com 25 de 28 medidas certas (as três que acusam são achados do caminho: 0.29, 0.30 e 0.31); `varrer.ps1` com 142 achados, os
mesmos da medida de base, e `varrer-firefox.ps1` com 128 (eram 149:
saíram o botão final cortado em 320 px e uma falha passageira em 860 px).
Todos já conhecidos: alarmes falsos da própria varredura depois do ajuste de
marca (0.27) e o selo estreito (0.28). Sete achados do caminho
ficaram anotados, sem correção, a pedido do usuário (0.27 a 0.33). Falta o
olhar de gente no que mudou (0.2).

**11/12/2026, à noite, no computador `opera`.** Marca conjunta da Homio e
da Stonera, a pedido do usuário: "o branding parecer o mais conectado
possível", com liberdade para mudar muito. Antes, o estado anterior foi
commitado (`50de532`) e marcado com o branch `site-antigo`, para voltar se o
time não aprovar. Cada marca ganhou um território
([decisão](decisoes/marca-homio-stonera.md)). Da Homio: o símbolo no logo, na
aba e no selo, o roxo e o azul do símbolo nas seções do produto, a curva do
papel de parede atrás do título e a chamada final num cartão roxo. Da
Stonera: a Playfair Display no título principal, no lugar da Young Serif, o
dourado no "STONES" do logo e o case num cartão marinho, com o selo dela, números em
dourado e veios de pedra que se traçam. O selo "Homio × Stonera" abre o topo
e fecha a página, e o case ganhou a linha "Da pedreira ao cliente, sem
intermediário.". Estrutura igual: mesmas seções, âncoras e pontos de quebra.

Fecharam junto quatro tarefas: 0.9 (o ícone da aba sumia na aba clara; agora
há um por tema, e o Chrome pede só o do tema certo), 0.14 (o botão roxo com o
mouse foi de 4,04:1 para 6,97:1, com o roxo 3 da identidade), 0.22 (as barras
do case aparecem no alto contraste) e 3.3 (o símbolo no tamanho de uso, em
`assets/marca/`). Os símbolos antigos de `assets/` saíram do git.

Conferido pelas sondas, porque o `conferir.ps1` e o `varrer.ps1` precisam do
PowerShell 7 (0.26): nove larguras de 320 a 1920 px nos dois temas, sem
transbordo, texto cortado nem erro de console (`sonda.cjs`); cabeçalho sem
sobreposição de 961 a 1200 px, botões com o mouse acima de 4,5:1, alto
contraste, reduzir movimento e teclado (`sonda2.cjs`); a entrada da marca
(`sonda3.cjs marca`); e a subida para a Vercel (`conferir-vercel.ps1`, que
roda no 5.1: com as imagens novas no git, tudo que a página pede sobe). A
Young Serif deixou de subir para a Vercel. Abaixo de 320 px úteis melhorou,
mas não fechou (0.13). Falta o olhar no Opera e a aprovação do time (1.9).

**11/12/2026, à tarde, no computador `opera`.** Segunda varredura de defeitos,
a pedido do usuário. Aqui só há PowerShell 5.1, e os três scripts de
varredura não rodam nele ([TAREFAS.md](TAREFAS.md), 0.26); a página foi
sondada com Puppeteer, em scripts novos em `scripts/sonda/` (seção 5). Oito
larguras nos dois temas sem transbordo, texto cortado nem erro de console;
catorze situações de uso acharam sete defeitos novos (0.19 a 0.25: impressão
em branco no tema escuro, celular sem JavaScript sem menu, # malformado com
erro no console, barras do case somem no alto contraste, voltar pelo
navegador volta ao topo, ferramentas quebram com espaço no caminho, foco do
painel sem marca) e deram números a três antigos (0.13, 0.14 e 0.15). Nada
foi corrigido.

**11/12/2026.** Varredura de defeitos, a pedido do usuário. A conferência
(32 de 32) e a varredura de sempre passaram; três frentes novas acharam o que
elas não viam: o Firefox (`scripts/varrer/varrer-firefox.ps1`), situações de
uso (`scripts/varrer/casos.ps1`: teclado, celular deitado, números do case) e
o endereço publicado. Nada foi corrigido: cada defeito virou tarefa
([TAREFAS.md](TAREFAS.md), 0.8 a 0.18). Parte dos casos ficou por rodar (0.16).

A Vercel foi ligada pelo usuário (antigas tarefas 0.6 e 0.7) e conferida:
<https://homiostones.vercel.app/> abre igual ao GitHub, fora da busca, e
documentos e ferramentas dão "não encontrado".

**10/12/2026, à noite.** A moldura foi commitada e enviada ao GitHub
(`6970d80`), e o usuário pediu para commitar também na Vercel. O repositório
não estava ligado a ela e este computador não tem como publicar lá. Ficou
pronto o que não depende da conta ([decisão](decisoes/vercel.md)):

- `.vercelignore`: sobe só a página (20 arquivos, 367 KB).
- `vercel.json`: a página fica fora da busca enquanto o case tiver número
  inventado.
- `scripts/conferir-vercel.ps1`: procura o que só quebra lá, como nome com
  maiúscula trocada.

Falta ligar o repositório no site da Vercel ([TAREFAS.md](TAREFAS.md), 0.6).

**10/12/2026, no fim da tarde.** Três coisas, a pedido do usuário
([decisão](decisoes/moldura-beneficios.md)):

- **Moldura dos Benefícios.** Os seis itens ficam dentro de um contorno que se
  desenha em volta ao aparecer. Clicar num item abre ele dentro da moldura,
  com o ícone voando até o alto (mola) e o desenho dele traçado ao fundo. O
  painel ainda não tem os detalhes de cada benefício. O movimento é um teste:
  o usuário decide se fica.
- **Varredura de defeitos** (`scripts/varrer/`): nove larguras e dois temas,
  sem transbordo, texto cortado, contraste baixo, foco invisível nem erro.
  Achou e foram acertados: o logo e o botão do menu do celular tinham menos de
  40 px para o dedo, e a marca de foco arredondava os cantos do botão roxo.
- **Regra nova:** cuidar da interface sem estragar a estrutura (seção 3).

**10/12/2026.** O roteiro da seção 5 virou uma conferência automática
(`scripts/conferir/`). No Chrome deste computador passou inteira, nos dois
temas, no celular, com "reduzir movimento" e direto do arquivo (hoje são 32
itens, com a moldura). Falta o olhar no Opera ([TAREFAS.md](TAREFAS.md), fase 0).

Também em 10/12, a pedido do usuário, a bolinha do trilho da Solução saiu. A
linha roxa desce sozinha com a leitura, sem passar do ponto, com a ponta
sumindo em degradê e uma gota de luz que escorre por ela de tempos em tempos
([decisão](decisoes/movimento.md)). Tudo commitado e enviado ao GitHub junto
com o [resumo do dia](<resumos/Homio Stones — resumo do dia 10 12 2026.md>).

**09/12/2026.** Projeto de arte, com a [página publicada](https://claude.ai/artifact/7dm2bjpsWJh5puqmXQWr6J)
(privada: abre para quem tiver acesso).

- O texto da página caiu de 519 para 207 palavras ([decisão](decisoes/texto-curto.md)).
- O cabeçalho deixou de ser vidro fosco e passou a embaçar sem linha. A barra
  de leitura virou um anel no botão de voltar ao topo ([decisão](decisoes/cabecalho-embacado.md)).
- Física de mola ([decisão](decisoes/movimento.md)): as dores do Desafio são
  peças tortas que se assentam com a leitura, e na Solução uma pedra desce o
  trilho e acende cada passo.
- Case: anel, barras e relógio que se completam enquanto o número conta. Os
  números são provisórios (87%, +32% e 15 min), inventados para trabalhar.
- Benefícios com um ícone próprio cada; o hero ganhou uma linha; a chamada
  final perdeu o parágrafo; as faixas alternadas perderam a borda.
- Repositório organizado: este documento, o `TAREFAS.md`, `decisoes/`,
  `resumos/`, `scripts/` e `referencias/`. O projeto passou a ficar em
  `c:\Users\paulo\vdf`, clonado do GitHub.
- Tudo commitado e enviado ao GitHub no fim do dia, junto com o
  [resumo do dia](<resumos/Homio Stones — resumo do dia 09 12 2026.md>).

**08/12/2026.** A página virou uma só, com tema claro e escuro, sistema de
interface e seletor de tema. Detalhe no
[resumo do dia](<resumos/Homio Stones — resumo do dia 08 12 2026.pdf>).

---

## 5. Como testar

No Opera, pelo Live Server:

- Recarregar no meio: volta ao topo.
- Topo: o texto entra em sequência, as chapas assentam e o mouse inclina a pilha.
- Plataforma: o fio "Prospecção → Pós-venda" se desenha; cada frente chega com o número, o fio desce até a seguinte e o desenho se monta (linhas, barras que crescem e linha por cima, o botão do catálogo que vira "Reservado" sozinho). Na 01, os pontos andam dos depósitos para o catálogo único e dele para o site. Em 960 px o número vai para a esquerda e o desenho desce para baixo do texto.
- Diferenciais: a chapa vendida no estoque aparece vendida no catálogo; o "+40" conta do zero ao aparecer; os fios andam; a luz dá a volta no infinito. Até 960 px os cartões vão de dois em dois; até 520 px, um embaixo do outro.
- O problema e a solução: a fala de um lado, as três respostas do outro, e os vistos se escrevem. Até 860 px, a solução vem embaixo.
- Resultados: cada ficha é um cartão com uma linha em volta, que fica roxa com o mouse em cima. As fichas passam sozinhas, devagar, em laço e sem tranco. Com o mouse em cima (da fileira ou das setas) elas param, e voltam a andar quando ele sai. Cada clique na seta passa uma ficha, que para alinhada; no celular as setas ficam embaixo, e a fileira espera 6 s depois de uma. Arrastar com o mouse ou o dedo tem impulso; com o foco, as setas do teclado passam uma ficha; redimensionar mantém a ficha que se lia.
- Rolar: o único menu na tela é o da Homio. No canto, o botão de voltar ao topo, com o anel que enche com a leitura.
- "Com essa estrutura": com o mouse em cima, a pílula sobe um pouco e o visto se desenha.
- Botão final: fica parado quando o mouse passa.
- Navegador no modo escuro: a página não muda, e não há botão de tema.
- Dúvidas: abrem e fecham com mola, com o mouse e com Enter ou espaço; outro clique no meio do caminho inverte sem salto.
- Botões "Agendar demonstração": rolam até o cartão, com o botão de agendar à vista (a dúvida fica no canto de baixo, à direita do cartão). "Agende sua demonstração" sai para a agenda; "Gostaria de tirar uma dúvida" abre o WhatsApp em outra aba, com a mensagem pronta.
- Janela cruzando 960, 860, 640 e 520 px: sem tranco.
- Ctrl+P: sai no claro, com todos os números no valor final, mesmo no meio da contagem, e sem controles de tela. Vale também com a página rolada.
- JavaScript desligado e "reduzir movimento": tudo à vista.

As quatro de todo dia, em Node (precisam do Chrome e, uma vez, de `npm install` em
`scripts/sonda/`; o que geram vai para `.tmp/`):

| Ferramenta | Para quê |
|---|---|
| `scripts/conferir/conferir.cjs` | o combinado funciona? Abrir, entrada do topo, mouse na pilha, cabeçalho, catálogo único, Diferenciais, a fala do Eduardo e as respostas, carrossel com as setas, dúvidas, botões de agendar, rolagem até a seção, só o menu da Homio, recarregar, janela mudando de tamanho, celular, link direto, reduzir movimento e abrir do disco. 27 itens |
| `scripts/varrer/varrer.cjs [larguras]` | nove larguras: transbordo, texto cortado, contraste (lê fundo em degradê, texto em degradê e o que passa atrás da barra presa), toque e foco |
| `scripts/varrer/casos.cjs [casos]` | situações de uso: menu pelo teclado e com o celular deitado, dúvidas pelo teclado, o "+40" no celular, botão com o mouse, alto contraste, letra, imprimir (com foto e tinta de cada folha), voltar pelo navegador, # quebrado, sem JavaScript, peso e rolagem |
| `scripts/navegadores/navegadores.cjs [navegador] [parte]` | a conferência e a varredura no Firefox e no motor do Safari, com fotos. Preparar uma vez: ver o comentário no topo dele |

As três primeiras têm gêmeas em `.ps1`, para computador com PowerShell 7 (e há a
`varrer-firefox.ps1`). Desde 15/12 elas só tiveram a sintaxe conferida (TAREFAS 3.8).

Sondas, com o mesmo `npm install`:

| Ferramenta | Para quê |
|---|---|
| `sonda.cjs [larguras] [temas]` | fotos por seção e medida de transbordo, corte e erros |
| `sonda2.cjs [casos]` | estreito, sem-js, impressao, ancora, mouse, forcado, reduzido, teclado |
| `sonda3.cjs [casos]` | entrada, contagem, larguras, voltar, rolagem |
| `vitrine.cjs [larguras] [tema]` | usa o carrossel da seção Resultados de todo jeito (velocidade, tranco, parada com o mouse em cima, setas, arrastar, roda, teclado, ciclo sem buraco nem salto, janela mudando, fora da tela, dedo, reduzir movimento, sem JavaScript, papel) e fotografa andando e parado |
| `peso.cjs [largura] [lentidão] [pasta]` | quanto cada seção pesa: quadros por segundo, trabalho por tipo, animações rodando à toa. Compara com outra cópia da página |
| `comparar-arte.cjs [pasta de antes] [larguras]` | compara a arte de duas cópias da página, pixel a pixel, com as animações congeladas |
| `fluidez.cjs [largura] [lentidão]` | quadros por segundo do carrossel andando, com e sem o que pode pesar (sombra, degradê das bordas) |
| `duvidas-conta.js` (com `medir.cjs`) | abre, fecha e inverte uma dúvida no meio, quadro a quadro, e procura saltos |
| `agendar-conta.js` (com `medir.cjs`) | o cartão de agendar: a frase inteira e no meio, o botão de agendar no meio, sozinho e maior, a dúvida no canto de baixo, à direita, o botão de voltar ao topo livre dela no fim da página, e se o número do WhatsApp já entrou |
| `fichas-conta.js` (com `medir.cjs`) | as fichas de Resultados como cartões: a linha em volta, a folga do desenho e do texto, a folga embaixo do pé, o vão entre elas, as linhas de cada título e texto, as setas no meio do desenho e se algum texto vaza |
| `prova-do-cortado.cjs` | prova o teste "cortado" da varredura: tem de deixar passar o brilho do botão roxo e pegar dois defeitos plantados. Rodar quando esse teste mudar |
| `prova-do-fundo.cjs` | prova o fundo em camadas do teste de contraste da varredura: a ficha de Resultados como é não pode dar achado, e três defeitos plantados (o pé sobre o degradê da linha, um véu meio transparente, um branco só num canto) têm de aparecer. Rodar quando essa conta mudar |
| `sonda-impressao.cjs` | abre do disco e imprime sem fundo |
| `medir.cjs`, `recorte.cjs` | uma medida ou um detalhe ampliado. O `recorte.cjs` aceita `--pairar=<seletor>`, para fotografar com o mouse em cima |
| `pdf-foto.cjs` | uma foto de cada folha de um PDF |
| `video.cjs <vídeo>` | abre um vídeo (do OBS, por exemplo) e monta uma folha de quadros, para ver o movimento |
| `cabecalho.cjs [casos]` | o alto da tela: a prévia do menu da Homio, o pé do topo, os links que levam às seções e o foco |
| `referencia.cjs` | fotografa o site de referência |
| `no-ar.cjs [endereço]` | depois de enviar à `main`: a página publicada é a do último commit? Compara, byte a byte, os arquivos que sobem, confere que ela está fora da busca e que documento não abre por lá, e abre a página em 1440 e 390 px |

Os desenhos das fichas de Resultados (precisam de `npm install` em `scripts/sonda/`):

| Ferramenta | Para quê |
|---|---|
| `scripts/desenhos/desenhos.cjs` | grava no `index.html` os quinze desenhos escritos em `fichas.cjs` |
| `scripts/desenhos/desenhos.cjs --conferir` | diz se o `index.html` está em dia com `fichas.cjs` |
| `scripts/desenhos/desenhos.cjs --tira 1-3 3` | fotografa de perto os desenhos 1 a 3, ampliados três vezes (`--galeria` fotografa as quinze fichas; `--foto 9`, uma só). Com `--ingles` no fim, os rótulos saem em inglês |
| `scripts/desenhos/desenhos.cjs --medir` | mede de novo a letra (`medidas.json`), se a fonte da página mudar |

Para o site da Homio:

| Ferramenta | Para quê |
|---|---|
| `scripts/site-novo/gerar.cjs --conferir` | diz se o pacote está em dia com a página (`npm install --prefix scripts/site-novo`, uma vez) |
| `scripts/site-novo/provar.cjs <pasta do site> [casos]` | abre o site da Homio com a landing instalada e compara com a nossa página |

`scripts/texto/texto-da-pagina.cjs` despeja o texto visível da página, conta palavras por seção, rótulos e a palavra "comercial" (linha de base do plano de texto abaixo).

Outras: `scripts/marca/previa-do-link.cjs` (refaz a imagem que aparece ao
compartilhar o link: rodar quando o topo mudar), `scripts/contar-palavras.ps1` e
`scripts/conferir-vercel.ps1` (o que sobe), que rodam no 5.1, e
`scripts/resumo/resumo-pdf.ps1` (PDF do resumo). As `.ps1` de `scripts/conferir/`,
`scripts/varrer/` e `scripts/fotos/` pedem PowerShell 7.

---

## 6. Armadilhas

- **Cena escura no HTML.** O bloco escuro (topo, Diferenciais e cartão de agendar) leva `class="cena-escura"`, que dá a ele as cores escuras de `tema/tema.css`. A página só tem o tema claro, então essa classe é o único jeito de ter cor escura.
- **Fio pontilhado** (`.pontilhado`). O curvo é um SVG esticado até as caixas (`preserveAspectRatio="none"`, com traço que não engrossa). O reto em pé não pode ser esticado: numa tela comum (1x), os pontos dele saem borrados para os lados. O item "Catálogo único" da conferência acusa o fio que não encosta na caixa.
- **Topo sem foto.** O fundo é a cor da cena e um brilho roxo (`.hero__fundo`); a foto de mármore saiu em 15/12 (TAREFAS 0.46). A foto de pedra que sobrou está nas chapas em 3D e nos desenhos.
- **Dúvidas.** Sem JavaScript valem os `<details>` do navegador. Com ele, o `open` só sai no fim do fechamento; enquanto fecha, o item leva a classe `fechando`.
- **Pilha em 3D.** Opacidade nas faces (`.chapa > i`), nunca em `.chapa`: opacidade no pai achata o 3D.
- **Título** medido em `cqw`, a largura da coluna dele. Entre 961 e 1200 px a coluna do texto cresce junto com a janela: sem isso, a letra encolhia de 60 para 46 px de uma vez quando a pilha de chapas aparecia.
- **Plataforma.** Os estados escondidos (`.js .frente:not(.visivel) ...`) valem só com JavaScript; no papel os desenhos, o fio e a jornada saem (`display: none`) e o número volta inteiro. O desenho da frente 01 não passa de 460 px de altura: é a ideia do case comprimida, e não o case ([decisão](decisoes/pagina-sem-case.md)). Os três recortes de pedra do catálogo usam a foto das chapas (`assets/pedra/pedra-900.webp`): se ela não tiver licença (TAREFAS 1.11), trocar também ali. Em 380 px o fuso horário vira uma coluna e o catálogo mostra duas pedras, sem o "Estoque conectado": abaixo disso não cabia. A luz atrás de cada desenho (`.frente__arte::before`) não pode passar dos lados (`inset: -14% 0`), senão alarga a página inteira.
- **Resultados (o carrossel).** É uma transformação (`translate3d`) do trilho inteiro, e não uma rolagem: rolar com `scrollLeft` anda de pixel em pixel inteiro e treme em velocidade baixa. São sempre quinze fichas: quem saiu pela esquerda ganha um `translateX` de um jogo inteiro e vai para o fim da fila (função `ciclar`). Por isso a ordem na tela não é a do HTML, e a fileira nunca pode mostrar mais de catorze: o CSS limita a treze (`--fileira`). Na velocidade certa o movimento é uma animação (`trilho.animate`) e a variável `x` fica parada no tempo: quem for mexer chama `acordar()` antes de ler `x`. O jogo se mede com as casas decimais, senão a volta dá um tranco de um pixel; parado, a posição é arredondada (texto nítido). Sem JavaScript ou com reduzir movimento, a `.fichas-janela` é uma rolagem comum com encaixe (`scroll-snap`); a classe `passa`, posta pelo `vitrine.js`, liga o carrossel. A largura das fichas usa `cqw` (a seção `.vitrine` é um `container-type: inline-size`); `%` não serve, porque o trilho tem a largura do conteúdo. As fichas usam `subgrid` para alinhar títulos e pés. O que passa da borda dentro de `.ficha` é de propósito, e as sondas pulam. No papel vira uma grade de três colunas, sem os desenhos. Quatro desenhos e as miniaturas usam a mesma foto de pedra (ver a Plataforma, acima). A velocidade é uma decisão de leitura (TAREFAS 1.14): trocar `SEGUNDOS_POR_FICHA` no `vitrine.js` e na `scripts/sonda/vitrine.cjs`.
- **Medir com o Chrome sem janela.** Ele abre com 800 px de largura real e nem desenha o que passa disso: as sondas de peso precisam de `--window-size`. E a foto por bloco (`element.screenshot`) perde as chapas em 3D do topo; ali, fotografar a janela.
- **Animação sem fim nova.** Só `transform` e `opacity` (sombra e traço animados refazem a página a cada quadro), e o bloco dela entra em `BLOCOS`, no `interface/descanso.js`. A exceção são os fios pontilhados e o infinito dos Diferenciais, que andam pelo traço: são finos, poucos e param fora da tela.
- **Degradê em texto some no papel** sem os fundos: texto novo com `background-clip: text` precisa voltar a cor comum no `@media print` (o caso `impressao` acusa).
- **Impressão** muda os pontos de quebra: `adaptacao.js` ignora a troca de modo nessa hora.
- **Foto com o Puppeteer.** `clip` com `captureBeyondViewport` (o padrão) perde o 3D, fotografa o topo do documento e atrapalha a foto seguinte: usar `false` e coordenadas do documento. `waitForFunction` não resolve neste Chrome.
- **`chegada.js` é o último** script do sistema: sem o aviso dele, a página tira a classe `js` e mostra tudo parado.
- **Fonte** vem do Google Fonts: sem internet, muda a letra.
- **`calc()` sem unidade** em `stroke-dashoffset` quebra no Firefox: terminar em `* 1px`.
- **Espaço no caminho** (`Desktop\Nova pasta\Homestones`): aspas nos argumentos de `Start-Process`.
- **PowerShell 5.1** não roda as `.ps1` de `conferir`, `varrer` nem `fotos`: usar as de Node. O `pdf-foto.ps1` (leitor de PDF do Windows) travou na segunda folha da landing no `opera`: lá, usar o `pdf-foto.cjs`. O `casos.ps1` fotografa as folhas com o leitor de PDF do próprio Chrome.
- **PDF com texto não é folha desenhada.** O `pdftotext` acha o texto de uma folha que sai em branco: só a foto mostra o papel. E imprimir do alto da página não é imprimir com ela rolada (TAREFAS 0.36).
- **O "+40" dos Diferenciais conta uma vez por carga.** Medida que precisa ver a contagem vem antes de qualquer outra que role até ele: no `roteiro.js`, a ordem dos itens importa.
- **Sem JavaScript a página rola macio** (`scroll-behavior: smooth`): medida que rola e lê a posição em seguida lê o lugar antigo. Pedir `behavior: 'instant'`.
- **Peso de letra não usado não carrega.** Perguntar se um peso carregou antes de algum texto com ele aparecer dá alarme falso. Vale o peso do texto à vista.
- **Dois `@keyframes` com o mesmo nome:** o segundo vale por cima do primeiro, na página inteira, sem aviso. Em 18/12 um "reflexo" novo, do botão de agendar, trocou sem querer o reflexo da chapa do topo. Antes de criar um, procurar o nome no `css/style.css`.
- **Desenhos das fichas.** A foto de pedra só é nítida da metade para a direita (de x = 350 em diante, dos 900 px): recorte mais à esquerda sai borrado, e o `pecas.cjs` recusa recorte que sai da foto. A largura de cada etiqueta vem da medida da letra (`medidas.json`), pelo idioma mais comprido; rótulo que não cabe para a ferramenta, com o nome dele. Os `id` dos recortes (`rec-7-2`) levam o número da ficha: não se repetem na página.
- **Brilho que atravessa um botão** (o `::before` do botão roxo) dobra a largura de rolagem do botão enquanto passa, mesmo cortado: nem `overflow: clip` nem `contain: paint` mudam isso no Chrome (medido em 18/12). Por isso o teste "cortado" da varredura confere se o que está escrito sai mesmo da caixa, e não só a largura de rolagem. A prova dele: `node scripts/sonda/prova-do-cortado.cjs`.
- **`overflow: hidden` deixa a caixa rolar por dentro.** O navegador rola a caixa quando leva um trecho dela para o meio da tela (busca na página, `scrollIntoView`), se houver algo maior que ela lá dentro, como um brilho de fundo. No cartão de agendar o conteúdo subia 266 px. Cena com brilho corta com `overflow: hidden; overflow: clip`: o topo, os Diferenciais e, desde 18/12, o cartão.
- **Nada entra nos 6% de baixo da janela** (`interface/revelar.js`). Um `data-revelar` no pé de um bloco que cabe inteiro na tela pode ficar à vista e apagado até a pessoa rolar. Foi assim com a dúvida no canto do cartão de agendar, que por isso aparece junto com o cartão.
- **Fim de linha misturado.** Parte dos arquivos é CRLF na pasta (`index.html`, `css/style.css`, `scripts/varrer/varredura.js`, as `.ps1`) e parte é LF. `sed -i` no Git Bash regrava o arquivo inteiro em LF: o `git diff` fica limpo, porque o git guarda LF, mas a pasta muda. Trocar texto com a ferramenta de edição ou com um script de Node que respeite o fim de linha do arquivo.
- **Fundo em camadas** (`linear-gradient(branco) padding-box, linear-gradient(roxo...) border-box`, o jeito da linha em volta das fichas): até 18/12 a varredura tratava as camadas de um fundo como alternativas, e acusou o pé das fichas com contraste 3,7, como se o texto estivesse sobre o roxo da linha (270 achados falsos). Agora as camadas se empilham: uma camada chapada do tamanho do fundo cobre as de baixo, e uma menor vale nas duas contas. A prova: `node scripts/sonda/prova-do-fundo.cjs`. O axe, que o site da Homio usa no contraste, não mede texto sobre degradê: deixa para conferir.
- **Na Vercel** maiúscula conta, e só sobe o que está no git. Uma pasta `public/` mudaria o que ela serve.
- **Identidade visual fora do git:** `assets/Homio - Nova Id Visual/` fica no `.gitignore` (arquivo acima de 100 MB).

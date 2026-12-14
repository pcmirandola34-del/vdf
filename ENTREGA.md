# Homio Stones, estado da entrega

Documento para quem vai continuar o projeto. Descreve o que existe, as regras,
o que mudou por último, como testar e onde estão as armadilhas. O que falta
fazer está no [TAREFAS.md](TAREFAS.md).

Última atualização: 14/12/2026.

---

## 1. O que é e como rodar

Landing page do produto Homio Stones, para marmorarias. Vai entrar dentro do
site da Homio: o cabeçalho e o rodapé institucionais vêm de lá, e esta página
só tem a barra do produto.

| | |
|---|---|
| Página | `index.html`, uma só, com as seções em âncoras: hero (`#topo`), `#desafio`, `#solucao`, `#case-stonera`, `#beneficios` e `#contato` |
| Código | HTML, CSS e JavaScript puros, sem biblioteca e sem build |
| Fontes | Montserrat (a da Homio) e Playfair Display (a da Stonera), do Google Fonts. A Young Serif (local, em `assets/fontes/`, licença OFL) ficou só no PDF do resumo do dia |
| Abrir | Live Server do VS Code (http://127.0.0.1:5500) ou o `index.html` direto do disco |
| Repositório | github.com/pcmirandola34-del/vdf |
| Vercel | ligada: <https://homiostones.vercel.app/>. Cada envio à `main` publica só a página, fora da busca ([decisão](decisoes/vercel.md)) |
| Site da Homio | código em `../sitenovo` (React + Vite); os textos dele ficam em `../sitenovo/i18n` |

---

## 2. Mapa de arquivos

Cada assunto tem um lugar: conteúdo no `index.html`, cores em `tema/`,
comportamento em `interface/`, visual em `css/style.css`. Todo arquivo começa
com um comentário em português dizendo o que faz.

| Arquivo | O que faz |
|---|---|
| `index.html` | seções, textos e a ordem dos scripts. Um script no `<head>` liga as animações, garante o início no topo e guarda o `#âncora` vindo de link |
| `css/style.css` | layout e componentes. Pontos de quebra em 960 px (menu vira botão, peças em duas por fileira), 860 px (colunas viram uma) e 520 px (celular). Abaixo de 320 px a barra aperta aos poucos, sem ponto de quebra novo. No fim, os blocos de "reduzir movimento", alto contraste e impressão |
| `tema/tema.css` | as cores dos dois temas em variáveis, o seletor sol/lua e a troca em círculo. No alto, num bloco à parte, as paletas da Homio e da Stonera e as cores dos cartões do case e da chamada, iguais nos dois temas. O tema escuro vale só na tela (`@media screen`): no papel, sempre o claro |
| `tema/tema.js` | escolhe o tema antes do primeiro quadro, guarda a escolha (`homio-stones:tema`) e avisa os outros arquivos (evento `homio:tema`). Clique no seletor durante o círculo fica na fila: vale o último |
| `interface/nucleo.js` | base comum: pontos de quebra, curvas, o quadro compartilhado e os avisos entre arquivos |
| `interface/fisica.js` | molas (`H.mola`): movimento com impulso e balanço, medido por tempo |
| `interface/rolagem.js` | recarregar começa do topo; voltar pelo navegador retoma a leitura (o lugar fica na memória da aba, `homio-stones:rolagem:<entrada>`); rolagem suave até as seções |
| `interface/navegacao.js` | menu do celular (pelo teclado, o foco entra no menu ao abrir e ele fecha quando o foco sai), aba da seção na tela e o traço roxo que desliza até ela |
| `interface/cena.js` | o que segue a rolagem: cabeçalho, anel de leitura, brilho do fundo, hero e a linha do trilho |
| `interface/pecas.js` | as peças do Desafio, que se assentam conforme a leitura |
| `interface/beneficios.js` | a moldura dos Benefícios: cria o botão de cada item e o painel, e faz o ícone voar ao abrir e fechar |
| `interface/adaptacao.js` | janela mudando de tamanho: leitura no lugar, blocos que deslizam, troca de modo do cabeçalho |
| `interface/toque.js` | só com mouse: luz que segue o cursor e botão ímã |
| `interface/revelar.js` | entrada da página, elementos que aparecem ao entrar na tela e números que contam |
| `interface/particulas.js` | fundo de partículas: continua de onde estava ao recarregar e muda de cor com o tema |
| `interface/interface.css` | estilos das entradas e do ímã |
| `assets/marca/` | as imagens das duas marcas no tamanho de uso: o símbolo da Homio (colorido e branco), o selo da Stonera e os dois ícones da aba. Saem de `scripts/marca/reduzir-imagem.cjs` ([decisão](decisoes/marca-homio-stonera.md)) |
| `vercel.json` | na Vercel, deixa a página fora da busca enquanto o case tiver número inventado |
| `.vercelignore` | o que não sobe para a Vercel: documentos, ferramentas e referências |

A ordem dos scripts importa: `tema.js` no `<head>`, `particulas.js` logo depois
do fundo e, no fim da página, `nucleo`, `fisica`, `rolagem`, `navegacao`,
`cena`, `pecas`, `beneficios`, `adaptacao`, `toque` e `revelar`, nesta ordem.

Atributos que ligam comportamento direto no HTML:

| Atributo | O que faz |
|---|---|
| `data-revelar` | aparece ao entrar na tela. Vazio sobe; `esquerda`, `zoom` e `desfoque` mudam o jeito |
| `data-adaptar` | desliza até o lugar novo quando o layout muda; `data-adaptar="moldura"` só serve de referência |
| `data-luz` | uma luz suave segue o cursor dentro do elemento |
| `data-ima` | o botão segue um pouco o mouse e volta macio |
| `data-contar` | o número conta do zero quando o bloco dele (o `data-revelar` mais próximo) aparece; o desenho da `.metrica` lê o valor em `--n` |
| `data-tema-alternar` | transforma o botão em seletor de tema |
| `class="traco"` | ícone que se desenha ao aparecer; cada traço leva `pathLength="1"` |

---

## 3. Regras do projeto

Valem para qualquer mudança nova. As que têm mais contexto estão em
`decisoes/`.

| Regra | Por quê |
|---|---|
| Uma página só, seções em âncoras, sem cabeçalho e rodapé institucionais | É uma extensão do homio.com.br ([decisão](decisoes/pagina-e-tema.md)) |
| O tema segue o do navegador, claro por padrão; o seletor guarda a escolha | Modo escuro fixo não combina com marmorarias ([decisão](decisoes/pagina-e-tema.md)) |
| Toda cor nova ganha variável nos dois temas, em `tema/tema.css` | O tema troca a página inteira; cor solta quebra um dos dois |
| Texto curto: título de até 6 palavras, no máximo uma linha de até 9, sem travessão | Ninguém lê tudo ([decisão](decisoes/texto-curto.md)) |
| O cabeçalho embaça e some em degradê: sem borda, sombra, grão ou barra no pé | Correção do usuário em 09/12 ([decisão](decisoes/cabecalho-embacado.md)) |
| Muita animação, sempre suave; o que imita objeto se mexe com mola | Pedido dos dois vídeos de 08/12 ([decisão](decisoes/movimento.md)) |
| Recarregar volta ao topo; o fundo de partículas continua de onde estava | Defeitos do 1º vídeo |
| Redimensionar não dá tranco: a leitura fica no lugar e os blocos deslizam | Defeito do 2º vídeo |
| "Reduzir movimento" do sistema é respeitado: tudo aparece parado e visível | Acessibilidade |
| Sem JavaScript e no papel, a página também se lê inteira: o que só aparece com a classe `js`, com `.visivel` ou com a rolagem ganha o estado final em `html:not(.js)` e em `@media print` | Tarefas 0.19 e 0.20, de 14/12 |
| Cada marca no seu território: a Homio no topo, nas seções do produto e na chamada final (roxo e azul do símbolo, curva, Montserrat); a Stonera no case (marinho, dourado e o selo dela); as duas juntas no logo e no selo "Homio × Stonera" | Pedido do usuário em 11/12 ([decisão](decisoes/marca-homio-stonera.md)) |
| Título principal em Playfair Display, a letra da Stonera, com o destaque em itálico; o nome da Stonera e os números do case também; o resto em Montserrat | Substituiu a Young Serif do teste de 08/12, que não era de nenhuma das marcas ([decisão](decisoes/marca-homio-stonera.md)) |
| Cada sistema numa pasta própria (`tema/`, `interface/`), sem build; a página abre direto do arquivo | Facilita entregar ao site da Homio |
| Ferramentas ficam em `scripts/`, numa pasta própria quando têm mais de um arquivo; o que elas geram vai para `.tmp/`, fora do git | Os testes de 08/12 ficaram na pasta temporária do outro computador e se perderam |
| Cuidar da interface em toda tarefa, sem estragar a estrutura: mesmo HTML, âncoras e pontos de quebra, discreto antes de chamativo | Pedido do usuário em 10/12 ([decisão](decisoes/moldura-beneficios.md)) |
| Os benefícios abrem dentro da moldura, que não muda de tamanho | A página não pula ao abrir ([decisão](decisoes/moldura-beneficios.md)) |
| Mudou a página: rodar `pwsh scripts/conferir/conferir.ps1` antes de entregar (rodada longa em segundo plano); mudou o layout, rodar também `pwsh scripts/varrer/varrer.ps1` | 32 itens em cerca de dois minutos e meio, com o que mediu; a varredura procura o que ninguém combinou |
| Conversa com o usuário em português, inclusive nas mensagens curtas | Pedido do usuário em 10/12 |
| O resumo de cada dia vai para `resumos/`, em Markdown (a fonte) e em PDF, gerado por `scripts/resumo/` | O histórico fica junto do código, e o Markdown se lê e se compara no git |
| O case não vai ao ar com número inventado nem sem autorização da Stonera | O site da Homio só cita cliente pelo nome com autorização |
| Na Vercel sobe só a página, fora da busca até a fase 2 fechar; até lá o link é só para o time. Entrou arquivo que a página usa: rodar `pwsh scripts/conferir-vercel.ps1` | O endereço abre para quem tem o link, e a Vercel diferencia maiúsculas no nome dos arquivos ([decisão](decisoes/vercel.md)) |

---

## 4. O que mudou por último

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

No Opera, pelo Live Server, nos dois temas:

- Recarregar no meio da página: volta ao topo e o fundo continua de onde estava.
- Rolar devagar: o cabeçalho embaça sem linha, o anel do botão de topo enche e
  a aba da seção acende.
- Desafio: as peças chegam tortas e se assentam até a altura da leitura. Com o
  mouse em cima, a peça se acerta na hora.
- Solução: a linha, do roxo ao azul, desce o trilho junto com a leitura, sem passar do
  ponto, e acende cada passo; de tempos em tempos uma gota de luz escorre por ela.
- Topo: o selo "Homio × Stonera" chega pelos dois lados e o × gira até o
  lugar; a curva roxa aparece atrás do título, que tem o "à frente" em
  itálico, do roxo ao azul.
- Case: o cartão é marinho nos dois temas; os veios dourados se traçam ao
  aparecer, cada número conta do zero e o desenho ao lado se completa junto.
- Chamada final: cartão roxo nos dois temas, botão branco, e o selo das duas
  marcas aparece embaixo.
- Aba do navegador: o símbolo colorido com o sistema claro, o branco com o escuro.
- Benefícios: o contorno da moldura se desenha em volta ao aparecer. Clicar num
  item abre ele dentro da moldura, que não muda de tamanho: o ícone voa até o
  alto e o desenho dele se traça ao fundo. O "×" ou Esc fecham, e o ícone volta.
- Clicar numa aba: a rolagem é suave e o traço vai direto ao destino. Girar a
  roda no meio interrompe.
- Arrastar a borda da janela cruzando 960, 860 e 520 px: o trecho lido fica no
  lugar e os blocos deslizam (as peças passam de 4 para 2 e 1 por fileira).
- Trocar o tema no seletor: o tema novo abre em círculo e continua ao recarregar.
- Celular: o menu abre, some em degradê embaixo, tocar num link fecha e Esc fecha.
  Deitado e baixo, o menu rola por dentro até o botão. Pelo teclado, Enter no
  botão leva o foco ao primeiro item, e sair do menu com Tab fecha.
- Dois cliques seguidos no seletor de tema: o círculo termina e a página volta
  ao tema de antes.
- Sair pelo botão final e voltar pelo navegador: a leitura continua onde estava.
- Imprimir (Ctrl+P) em qualquer tema: sai no claro, com tudo desenhado.
- Com o JavaScript desligado: tudo parado e visível; até 960 px as abas ficam
  à vista embaixo do logo, sem o botão do menu nem o seletor de tema.
- Link direto para uma seção (ex.: `index.html#case-stonera`): rola até ela com animação.
- "Reduzir movimento" ligado (Windows: Configurações > Acessibilidade > Efeitos
  visuais > Efeitos de animação, desligado): tudo parado, peças alinhadas.
- Abrir o `index.html` direto do disco, sem o Live Server: tudo funciona.

Ferramentas, em `scripts/`:

| Ferramenta | Para quê |
|---|---|
| `scripts/fotos/fotos.ps1` | fotos da página no Chrome sem janela, em qualquer largura, tema e rolagem. As fotos saem em `.tmp/fotos/` |
| `scripts/contar-palavras.ps1` | palavras visíveis por seção, e a comparação com um commit |
| `scripts/resumo/resumo-pdf.ps1` | transforma o resumo do dia em Markdown no PDF, pelo Chrome. Roda no PowerShell 5.1 e no 7, com espaço no caminho |
| `scripts/conferir/conferir.ps1` | roda o roteiro desta seção sozinho, no Chrome sem janela: 32 itens nos dois temas, com o que mediu. Servidor local no lugar do Live Server; relatório e fotos em `.tmp/conferir/` |
| `scripts/varrer/varrer.ps1` | varredura de defeitos em nove larguras e dois temas: transbordo, texto cortado, elemento que não apareceu, contraste, alvo de toque, foco do teclado (com Tab de verdade), erros e estrutura. `-Fotos` guarda a página inteira; `-Js` roda algo antes (ex.: abrir um painel); `-Altura 375` testa tela baixa. Relatório em `.tmp/varrer/` |
| `scripts/varrer/varrer-firefox.ps1` | a mesma varredura no Firefox, por um servidor local. Não confere a marca de foco (sem janela, o Firefox nunca está em foco). `-Perguntar "expressão"` só mede algo em cada largura. `-Firefox "caminho"` escolhe o Firefox; sem isso, procura o da instalação comum e o da Loja. Relatório e fotos em `.tmp/varrer-firefox/` |
| `scripts/varrer/casos.ps1` | situações de uso no Chrome: menu pelo teclado, celular deitado, números do case, dois cliques no tema (também com o mouse de verdade), impressão, voltar pelo navegador (página devolvida e página aberta de novo), sem JavaScript em três larguras e outras. `-Lista` mostra os casos, `-So` escolhe, `-Site` usa o endereço publicado, `-Janela` abre o Chrome à vista, `-Prazo` diz quantos segundos esperar por uma resposta antes de dar a página por travada (aí o Chrome é reaberto e os casos seguintes rodam). Relatório em `.tmp/varrer/casos.txt`; fotos e os PDFs da impressão na mesma pasta |
| `scripts/varrer/pdf-foto.ps1` | uma foto de cada folha de um PDF, pelo leitor do próprio Windows, sem instalar nada. O caso `imprimir` usa para mostrar o papel. Roda no Windows PowerShell 5.1 (`powershell`, não `pwsh`) |
| `scripts/conferir-vercel.ps1` | o que vai para a Vercel, sem abrir navegador: confere se tudo que a página pede está no git com o nome exato e não foi barrado pelo `.vercelignore`, lista o que sobe e diz se a página está fora da busca |
| `scripts/sonda/*.cjs` | sondas em Node com Puppeteer, para quando o PowerShell 7 não está à mão (`npm install` na pasta, uma vez). `sonda.cjs` fotografa cada seção em várias larguras e temas e mede transbordo, texto cortado e erros; `sonda2.cjs` roda situações de uso (cabeçalho estreito, sem JavaScript, impressão, # quebrado, dois cliques no tema, mouse, cores forçadas, reduzir movimento, teclado); `sonda3.cjs` amplia os desenhos do case, volta pelo navegador, mede a rolagem com o processador freado e filma a entrada da marca (`marca`: selo do topo e veios do case); `sonda-impressao.cjs` mostra como a página sai impressa sem fundo. Fotos e relatórios em `.tmp/sonda*/` |
| `scripts/marca/reduzir-imagem.cjs` | reduz uma imagem da marca ao tamanho de uso, pelo Chrome: corta a margem transparente e reduz em etapas, para o traço não serrilhar. `--quadrado` para o ícone da aba. Usa o Puppeteer de `scripts/sonda/` |

Exemplos de uso estão no comentário do topo de cada uma.

---

## 6. Armadilhas

- **Cada movimento mexe numa coisa só.** As entradas (`data-revelar`) usam as
  propriedades `translate`, `scale` e `filter`; o deslize da adaptação usa
  `transform` com `composite: 'add'`; as peças do Desafio usam `translate` e
  `rotate` no `.peca`, que fica dentro do `li` com `data-revelar`. Pôr dois no
  mesmo elemento e na mesma propriedade faz um apagar o outro.
- **Medir sem a própria animação.** Onde a animação mexe no elemento, o JS mede
  pela posição de layout (`offsetTop` somado), não por `getBoundingClientRect`;
  senão a mola persegue a si mesma.
- **`revelar.js` é o último.** Ele avisa o `<head>` que deu tudo certo
  (`window.homioPronto`). Sem esse aviso 1 s depois do `DOMContentLoaded`, a
  página tira a classe `js` e mostra tudo parado. Script novo entra antes dele.
- **Fonte do título.** A Playfair Display e a Montserrat vêm do Google Fonts,
  também direto do disco, mas só com internet. A entrada espera as duas no
  máximo 1 s (`interface/revelar.js`); sem internet, o título sai em Georgia.
- **A curva atrás do título usa `hypot()`.** O círculo passa sempre pelos
  mesmos dois pontos da tela, em qualquer formato, e o raio sai de
  `hypot(75vw, 75vh)`. Navegador sem `hypot()` (Chrome antes do 120, Safari
  antes do 15.4, Firefox antes do 118) fica sem a curva, e o resto segue igual.
- **Itálico com degradê.** O "à frente" do título pinta o texto com
  `background-clip: text`; o itálico passa da caixa da letra, e o fim do "e"
  sairia cortado sem o `padding-right` e o `margin-right` de 0,08em. Não tirar.
- **Os cartões do case e da chamada não trocam com o tema.** O marinho e o roxo
  são os mesmos nos dois temas, de propósito. As cores deles ficam no bloco
  fixo do alto do `tema/tema.css`; texto novo dentro deles usa `--case-*` ou
  `--chamada-*`, nunca `--texto`.
- **Foto com o Chrome sem janela.** `chrome --screenshot` com
  `--virtual-time-budget` fotografa antes das animações. Use
  `scripts/fotos/fotos.ps1`, que espera em tempo real.
- **Rodadas longas no PowerShell do Claude.** A janela de PowerShell que o
  Claude usa cortou a conferência no meio, sem erro do script. Rode pelo
  terminal do VS Code ou em segundo plano.
- **Hora de Brasília no Git Bash.** `TZ=America/Sao_Paulo date` devolve a
  hora de Londres (UTC): o Git Bash não tem a tabela de fusos e ignora o nome.
  O relógio do computador `paulo` já está em Brasília: use `date` puro, ou a
  hora dos commits (`git log --date=iso`), para a linha do tempo do resumo.
- **Espaço no caminho do projeto.** No computador `opera` a pasta é
  `Desktop\Nova pasta\Homestones`. O `Start-Process` (no PowerShell 5.1 e no
  7) não põe aspas nos argumentos: caminho que vai para o navegador leva
  aspas escritas à mão, como em `"--user-data-dir=`"$perfil`""`. Sem elas, o
  Chrome cria `Desktop\Nova` como perfil e a ferramenta diz que ele "não
  abriu a porta de depuração". Corrigido em 14/12 nas quatro ferramentas; se
  ainda houver uma pasta `Nova` solta no Desktop, é resto disso: pode apagar.
- **PowerShell 5.1 não serve.** `conferir.ps1`, `casos.ps1` e
  `varrer-firefox.ps1` usam `Start-ThreadJob`, que só existe no 7, e
  `varrer.ps1` estoura memória no `ConvertTo-Json` do 5.1. Sem o 7, use as
  sondas de `scripts/sonda/` (precisam só de Node e Chrome). As sondas não
  acompanharam as mudanças de 14/12 nos casos (impressão, voltar, sem
  JavaScript): o que vale é o `casos.ps1`.
- **Puppeteer neste Chrome.** `page.waitForFunction` nunca resolveu no Chrome
  159 sem janela; as sondas esperam com um laço de `page.evaluate`. O `clip` do
  `page.screenshot` conta da página inteira, não da tela: para fotografar uma
  seção, use `elemento.screenshot()`. E o
  `localStorage` fica de uma página para a outra no mesmo navegador: um teste
  que troca o tema contamina o seguinte, a menos que apague
  `homio-stones:tema` antes de carregar (`evaluateOnNewDocument`).
- **Desvio raro ao redimensionar.** Em 1 de 3 rodadas da conferência, ao
  arrastar a janela, a leitura saiu 12 px do lugar no meio do caminho e voltou
  a 0 px no fim; nas outras duas, 0 px. Se voltar a aparecer, a primeira
  suspeita é a âncora de rolagem do próprio Chrome (`overflow-anchor`), que
  está ligada e pode brigar com o `interface/adaptacao.js`: testar com
  `overflow-anchor: none` no `html`.
- **Durante o círculo do tema, o clique cai no `<html>`.** Enquanto a troca
  de tema roda (850 ms), o navegador mostra uma foto da página e nenhum
  elemento responde ao mouse: o clique chega ao `<html>`.
  `::view-transition { pointer-events: none }` não resolve (testado em 14/12).
  O `tema/tema.js` ouve o clique no documento, vê se caiu em cima do seletor e
  guarda o pedido para o fim do círculo. Nunca começar um círculo com outro
  rodando.
- **`calc()` sem unidade em `stroke-dashoffset`.** O Chrome aceita; o Firefox
  recusa a regra inteira e o traço fica cheio. Toda conta ali termina em
  `* 1px` (anéis do case e anel de leitura).
- **Impressão e sem JavaScript são CSS à parte.** Estado novo que esconde algo
  até a rolagem chegar (`.js ...:not(.visivel)`, estilo posto pelo JS) precisa
  do estado final no `@media print` do `css/style.css`, com `!important`; e o
  que só funciona com JS se esconde com `html:not(.js)`. O caso `imprimir`
  mede e fotografa as folhas; o `sem-js` fotografa em 390, 900 e 1440 px.
- **Transição também vale na impressão.** Sem `transition: none` no
  `@media print`, o que muda com a mídia sai no meio do caminho (os blocos
  saíam invisíveis mesmo com `opacity: 1 !important`).
- **O menu compacto rola por dentro.** Até 960 px ele tem altura máxima (a
  tela menos a barra) e `overflow-y: auto`; os itens levam `flex: none` para
  não encolherem. No celular deitado, é assim que se chega ao botão.
- **Abaixo de 320 px, a barra aperta por conta.** O respiro, o vão e a letra
  do logo usam `clamp()` com `(320px - 100vw)`: de 320 px para cima dá o valor
  de sempre; o mínimo chega em 300 px. Não trocar por ponto de quebra.
- **A varredura tem achados conhecidos.** Desde o ajuste de marca, o
  `varrer.ps1` e o `varrer-firefox.ps1` acusam contraste nos cartões do case
  e da chamada no tema claro (não enxergam o fundo em degradê) e o título
  "cortado" pela folga do itálico. Não são defeitos da página
  ([TAREFAS.md](TAREFAS.md), 0.27). Compare com a rodada anterior, em vez de
  esperar zero.
- **PDF não vira imagem sozinho.** O Chrome e o Firefox sem janela não
  fotografam um PDF, e aqui não há Ghostscript. O `scripts/varrer/pdf-foto.ps1`
  usa o leitor do Windows, e só roda no Windows PowerShell 5.1.
- **Primeiro passo do trilho.** Antes do trilho, o alvo da linha fica um pouco
  abaixo de 0, para o passo 1 (marco 0) não acender ao carregar.
- **A linha do trilho cresce, não estica.** Ela muda de altura em vez de usar
  `scaleY`: esticada, a ponta em degradê e a gota de luz se deformariam.
- **O ícone dos Benefícios voa por `transform`, o resto do painel não.** A
  mola do `interface/beneficios.js` escreve o `transform` do ícone grande a
  cada quadro; as medidas do voo vêm do layout (`offsetLeft`/`offsetTop` até a
  moldura), para não contar o hover do item. A grade some por `opacity` e
  `transform` na `ul`, e não nos `li`, que já têm a entrada do `data-revelar`.
- **A moldura não muda de altura.** O painel aberto fica por cima da grade
  (`position: absolute`), que continua ocupando o lugar. No celular isso deixa
  um vazio embaixo do painel enquanto não houver os detalhes.
- **Foto da página inteira engana no cabeçalho.** Na captura além da tela
  (`varrer.ps1 -Fotos`) o Chrome muda o tamanho da janela por um instante, e
  as abas podem sair no meio da animação de entrada. Para o cabeçalho, vale a
  foto normal do `scripts/fotos/`.
- **Lista em parâmetro de script.** Com `pwsh -File`, `-Larguras 520,1440`
  chega como um texto só. O `varrer.ps1` recebe texto e separa nas vírgulas.
- **Variável com o nome de um parâmetro.** No PowerShell, `$altura` e o
  parâmetro `$Altura` são a mesma variável (`$site` e `$Site` também). Numa
  ferramenta, não reaproveitar o nome de um parâmetro com outra caixa.
- **Firefox sem janela não tem foco.** `document.hasFocus()` é sempre falso,
  então `:focus-visible` não vale ali. A marca de foco se confere no Chrome.
- **Elemento que não apareceu, uma vez só.** Numa rodada longa da varredura,
  dois elementos ficaram sem aparecer em 520 px; em três repetições, nenhum.
  Foi o Chrome sem janela atrasando um quadro durante a rolagem rápida. Rolar
  de volta até eles faz aparecer.
- **Na Vercel, maiúscula conta, e só sobe o que está no GitHub.** O Windows
  abre `Assets/Logo.png` e `assets/logo.png` como o mesmo arquivo; a Vercel
  não. Arquivo fora do git, ou barrado pelo `.vercelignore`, não existe lá. O
  `scripts/conferir-vercel.ps1` procura os dois casos.
- **Pasta `public/` muda o que a Vercel serve.** Sem build, ela serve a raiz
  do repositório; se existir uma pasta `public/`, passa a servir só ela.
- **Números do case.** 87%, +32% e 15 min são inventados. Trocar antes de
  publicar ([TAREFAS.md](TAREFAS.md), fase 2).
- **Identidade visual fora do git.** A pasta `assets/Homio - Nova Id Visual/`
  (720 MB, com um .ai de 353 MB) está no `.gitignore`. Não tirar essa linha: o
  GitHub recusa arquivo acima de 100 MB. Ela só existe nos computadores de
  trabalho (no `opera` também). A pasta `Símbolo-png`, dentro dela, tem o
  acento gravado em duas partes: digitado, o nome não bate; no Bash, use
  `S*mbolo-png`.

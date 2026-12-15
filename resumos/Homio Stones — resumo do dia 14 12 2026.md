# Homio Stones — resumo do dia 14/12/2026

Atualizado em 14/12/2026, às 21h. Este PDF sai do arquivo `.md` de mesmo nome, na pasta `resumos/`.

O dia teve três partes, da mais recente para a mais antiga: a noite (as conferências refeitas), a tarde (a página refeita) e a manhã (defeitos da página antiga).

## A noite: as conferências refeitas

**Pedido:** "retome da parte que você parou hoje, 18:00, aonde você falou que demoraria um pouco mais", depois atualizar este resumo e commitar na `main`.

**O que foi retomado:** a conversa das 18h aconteceu no computador `opera` e não está neste. O que ela deixou para depois, pelo que o commit da tarde registrou, era o que só roda com PowerShell 7: refazer as conferências para a landing (0.34) e a varredura (0.27). Foi isso que se fez, no computador `paulo`. **A página não mudou**: só ferramentas e documentos.

| Ferramenta | O que mudou | Resultado na landing |
|---|---|---|
| `conferir.ps1` | Refeita: 39 itens da landing (eram 32, da página antiga) | 39 de 39, nos dois temas |
| `casos.ps1` | 15 situações de uso da landing; o caso de impressão agora fotografa cada folha do PDF | 28 medidas certas, uma nota e três defeitos, todos da impressão |
| `varrer.ps1` e `varrer-firefox.ps1` | Leem fundo em degradê, texto em degradê e o que passa atrás da barra presa | 12 achados em cada navegador; eram 16, com 13 alarmes falsos |

**Como rodar:** `pwsh scripts/conferir/conferir.ps1`, `pwsh scripts/varrer/casos.ps1` e `pwsh scripts/varrer/varrer.ps1`. Relatórios, fotos e PDFs saem em `.tmp/`.

**O que apareceu no caminho.** Nada foi corrigido, como combinado de manhã. Está no `TAREFAS.md`, em "Achados de 14/12, à noite".

| # | Achado |
|---|---|
| 0.36 | **Imprimir com a página rolada deixa a primeira folha em branco**, só com o logo. Do alto da página sai certa. A causa é o véu embaçado do cabeçalho, que continua ligado no papel (Chrome 158, nos dois temas) |
| 0.37 | Imprimir enquanto os números do case contam põe no papel o número pela metade (por exemplo, 2.319 em vez de 4.368) |
| 0.38 | O link "Ver o catálogo no ar" tem 37 px de altura no celular; o mínimo para o dedo é 40 |
| 0.39 | No tema claro, no fim da página em tela larga, as abas ficam sobre a beirada do cartão escuro. A conta dá contraste de 4,41 (mínimo 4,5); na foto, de 5,3 a 6,4. É para olhar e decidir |

**Erros meus no caminho, já acertados:** quatro medidas novas davam alarme falso na primeira rodada (cor do cabeçalho em 1440 px, letra, clique sem JavaScript e número lido no meio da contagem), e a primeira versão da varredura nova trocou 13 alarmes falsos por 72. Nenhum chegou ao commit.

| Hora | Pedido | O que foi entregue |
|---|---|---|
| ~20h06 | "Carrega o último commit de hoje" | A limpa da tarde trazida do GitHub |
| ~20h10 | "Retome da parte que você parou hoje, 18:00" | Medida de base com as ferramentas antigas, as quatro ferramentas refeitas e a rodada final |
| ~21h00 | (fim do mesmo pedido) | `TAREFAS.md`, `ENTREGA.md` e `CLAUDE.md` em dia, este resumo e o commit na `main` |

## A tarde: a limpa da página

**Este é o estado atual da página.** A parte da manhã, mais abaixo, fala da página que foi substituída.

**Pedido:** a página seguia a ideia errada do que é a Homio Stones. Refazer como landing que continua uma chamada do site da Homio, na ordem de um rascunho à mão: topo (título e uma frase), resultados, case Stonera, principais dúvidas e agendar.

**O Homio Stones** lê o estoque do ERP do cliente e monta um catálogo online, com foto real de cada bundle, preço por cliente, reserva e oferta em português e inglês. É para exportadoras e distribuidoras de mármore, granito e quartzito.

| Parte | O que ficou |
|---|---|
| Topo | "O estoque do seu pátio, à venda no mundo inteiro.", a frase única, foto de pedra e pilha de chapas em 3D |
| Resultados | 1h, 24h, 2 idiomas e 0 venda dupla |
| Case Stonera | 4.368 chapas, 617 bundles e 108 pedras, do catálogo público dela, com desenho da tela |
| Dúvidas | Oito perguntas de primeira impressão |
| Agendar | Cartão no modelo da home da Homio, com o botão para a agenda oficial |

**Saíram:** Desafio, Solução, Benefícios, a marca conjunta, a Playfair Display e os números inventados. O estado de antes está no branch local `site-antes-da-limpa`.

**Acertado no caminho:** cabeçalho sobre o cartão de agendar, alto contraste do Windows, impressão (páginas, controles e números em degradê que sumiam sem os fundos).

**Conferido pelas sondas:** 83 larguras sem transbordo, situações de uso, contagem, entrada, voltar e rolagem. **Não conferido:** Opera, Safari, celular de verdade e impressora. Os scripts de PowerShell 7 rodaram à noite (seção acima).

**Atenção antes de divulgar:** a página afirma que o catálogo da Stonera roda no Homio Stones e usa o nome, o selo e os números dela. Falta a autorização.

## O que falta

A lista completa, separada por fase, está no `TAREFAS.md`. O guia para continuar está no `ENTREGA.md`, em "Para retomar".

1. Olhar a página no Opera e num celular (0.2 e 0.17).
2. Autorização da Stonera e resultado de venda (2.1 e 2.2).
3. Aprovar o texto, o destino do botão e como entra no site da Homio (1.1 a 1.5).
4. Acertar a impressão com a página rolada e os outros achados da noite (0.36 a 0.39).
5. Instalar o PowerShell 7 no computador `opera` (0.26).
6. Atualizar o README e as decisões antigas (3.6 e 3.7).

## A manhã: correção de defeitos

### Visão geral da manhã

A Homio Stones é a landing page do produto da Homio para marmorarias. Ela entra dentro do site da Homio, não é um site separado. Em 14/12/2026 o dia teve um pedido só: corrigir os defeitos da varredura de 11/12 que estavam livres e ao alcance deste computador, sem errar e sem corrigir o que aparecesse no caminho. Fecharam doze defeitos; sete achados novos ficaram anotados como tarefas.

- **Pasta do projeto:** `c:\Users\paulo\vdf`, no computador `paulo` (PowerShell 7, Chrome 158 e Firefox 162). Repositório: github.com/pcmirandola34-del/vdf, branch `main`.
- **Estado completo do projeto:** no `ENTREGA.md` (mapa, regras, como testar e armadilhas) e no `TAREFAS.md` (o que falta). Este resumo conta o dia e aponta para eles.
- **Publicação:** o commit do dia vai para a `main`, e a Vercel publica sozinha em <https://homiostones.vercel.app/>. Desta vez a página mudou.
- **Dia anterior:** `resumos/Homio Stones — resumo do dia 11 12 2026.md`. Em 12/12 o usuário anotou pelo GitHub, no fim do `TAREFAS.md`, "consertar o 87% que está completando toda a volta em case stonera": era o defeito 0.8, fechado hoje.

## Linha do tempo do dia

Um pedido. Mais recente primeiro:

| Hora | Pedido | O que foi entregue |
|---|---|---|
| ~11h03 | "No final de tudo deixe em aberto o resumo de hoje na pasta resumos e commita no vdf" | Este resumo, em Markdown e PDF, aberto no editor, e o commit do dia na `main` |
| ~11h00 | (fim do mesmo pedido) | Rodada final de conferência, `TAREFAS.md` e `ENTREGA.md` em dia |
| ~10h50 | (continuação) | Ferramentas em pasta com espaço (0.24) e o Firefox por parâmetro (parte da 0.26) |
| ~10h45 | (continuação) | Telas abaixo de 320 px (0.13) |
| ~10h40 | (continuação) | Voltar pelo navegador retoma a leitura (0.23) |
| ~10h35 | (continuação) | Impressão (0.19) e a ferramenta que fotografa as folhas |
| ~10h30 | (continuação) | Página sem JavaScript (0.20) |
| ~10h25 | (continuação) | Anéis no Firefox (0.8), menu pelo teclado e deitado (0.10 e 0.11), números do case (0.12), dois cliques no tema (0.15) e # quebrado (0.21) |
| ~10h10 | (começo) | Medida de base, antes de mexer: conferência com 32 de 32, as duas varreduras e todos os casos (0.16) |
| 10h07 | "Pode fazer os defeitos de varredura 11/12, todos os livres e que você conseguir fazer dentro do seu alcance, não cometa erros; se você encontrar algum erro no caminho, não resolva, adicione ele a tarefas.md e me notifique aqui" | Doze defeitos fechados e sete achados anotados (seções seguintes) |

As horas com "~" são aproximadas: saem da hora dos arquivos gerados em cada etapa.

## O que mudou na página

A estrutura ficou igual: mesmas seções, âncoras e pontos de quebra. No `index.html` mudou só um comentário. Quem abre a página no computador, com mouse, não vê diferença; as mudanças aparecem nas situações da tabela.

| Tarefa | Situação | Antes | Agora |
|---|---|---|---|
| 0.8 | Firefox | Os anéis do "87%" e do "15 min" e o anel de leitura ficavam sempre cheios | Enchem na medida certa, como no Chrome |
| 0.10 | Menu do celular pelo teclado | Enter abria, o Tab seguinte saía do menu e ele ficava aberto | O foco entra na primeira aba; ao sair do cabeçalho, o menu fecha |
| 0.11 | Celular deitado e baixo (568 × 320 px) | O botão do fim do menu ficava fora da tela | O menu rola por dentro até o botão |
| 0.12 | Case no celular | Os três números contavam juntos, o último ainda fora da tela | Cada número conta quando aparece, junto com o desenho dele |
| 0.13 | Tela com menos de 320 px | A página rolava para o lado, o botão do menu passava da borda e o texto do botão final saía do botão | A barra aperta aos poucos e cabe até 256 px; o botão final ganhou folga e, em 280 px, quebra em duas linhas |
| 0.15 | Dois cliques seguidos no seletor de tema | O segundo clique se perdia e a página ficava no tema errado | O círculo termina e a página volta ao tema de antes |
| 0.19 | Imprimir | No tema escuro o papel saía em branco; nos dois, título, ícones, anéis e trilho por desenhar | Sai sempre no tema claro, com tudo desenhado |
| 0.20 | JavaScript desligado, no celular | Sem navegação: botão do menu e seletor de tema apareciam e não faziam nada | As abas ficam à vista embaixo do logo; os dois controles somem |
| 0.21 | Endereço com # quebrado | Erro no console | Nenhum erro; a página abre do topo |
| 0.23 | Sair pelo botão final e voltar pelo navegador | A página abria no topo quando o navegador não a tinha guardado | A leitura continua onde estava; recarregar segue começando do topo |

De 320 px para cima, o cabeçalho e o cartão final seguem com o mesmo desenho (visto nas fotos de 320 e 390 px).

**Fora da página:** a 0.16 era rodar os casos que faltavam (rodaram, e o que acusaram virou tarefa) e a 0.24, fazer as ferramentas rodarem em pasta com espaço no nome.

## O que apareceu no caminho

Nada disto foi corrigido, como pedido. Está no `TAREFAS.md`, na tabela "Achados no caminho, em 14/12/2026".

| # | Achado |
|---|---|
| 0.27 | A varredura não sai mais zerada: quase tudo é alarme falso da própria ferramenta desde o ajuste de marca (contraste nos cartões marinho e roxo, e o título "cortado" pela folga do itálico) |
| 0.28 | O selo "Homio × Stonera" não cabe em tela estreita: corta 3 px em 320 px no cartão final e, de 300 px para baixo, o "×" encosta no "Homio" |
| 0.29 | No alto contraste do Windows somem as barras do botão do menu, o traço dos rótulos e o disco do seletor de tema |
| 0.30 | O caso `fonte-do-titulo` dá alarme falso (a fonte carrega; a medida é que não enxerga) |
| 0.31 | Esc com um benefício aberto, lendo outra seção, leva a página até os Benefícios |
| 0.32 | Em celular lento a rolagem perde quadros, no limite (acusou numa medida e passou na outra), e a página parada gasta processador |
| 0.33 | No papel ainda sai errado: a barra do topo no meio da folha, o "à frente" do título sem aparecer e cartões cortados entre folhas |

## Regras e decisões novas

A lista completa está no `ENTREGA.md`, seção 3.

| Regra | Por quê |
|---|---|
| Erro achado no meio de uma tarefa não se corrige por conta: vira tarefa e é avisado | Pedido do usuário em 14/12, para este trabalho |
| Sem JavaScript e no papel a página também se lê inteira: o que depende de `js`, de `.visivel` ou da rolagem ganha o estado final em `html:not(.js)` e em `@media print` | Tarefas 0.19 e 0.20 |
| No papel vale sempre o tema claro | O navegador imprime sem os fundos; texto claro some |
| Um círculo de troca de tema por vez; pedido feito no meio espera, e vale o último | Tarefa 0.15 |

Não houve decisão nova com arquivo em `decisoes/`.

## Arquivos novos e o que mudou de lugar

| Arquivo ou pasta | O que é |
|---|---|
| `scripts/varrer/pdf-foto.ps1` | Uma foto de cada folha de um PDF, pelo leitor do próprio Windows, sem instalar nada. O caso `imprimir` usa para mostrar o papel |
| `resumos/Homio Stones — resumo do dia 14 12 2026.md` e `.pdf` | Este resumo |

Mudaram, na página: `css/style.css`, `tema/tema.css`, `tema/tema.js`, `interface/navegacao.js`, `interface/nucleo.js`, `interface/revelar.js`, `interface/rolagem.js` e um comentário do `index.html`. Nas ferramentas: `scripts/varrer/casos.ps1`, `casos.js`, `varrer.ps1` e `varrer-firefox.ps1`, `scripts/conferir/conferir.ps1` e `scripts/fotos/fotos.ps1`. Nos documentos: `ENTREGA.md` e `TAREFAS.md`. Nada mudou de lugar.

## Problemas encontrados e como foram resolvidos

Mais recente primeiro.

| Problema | Causa | Como ficou |
|---|---|---|
| A hora de Brasília saía 3 h adiantada | No Git Bash, `TZ=America/Sao_Paulo date` devolve UTC: não há tabela de fusos | Vale o relógio do computador (`date` puro); anotado nas armadilhas |
| Um comando de edição foi barrado pela checagem de segurança | Ele não apagava nada; a checagem não conseguiu ler o texto embutido | Não foi contornado: o script foi gravado num arquivo e rodado de lá |
| A falha da pasta com espaço era "só do PowerShell 5.1" | O PowerShell 7 tem o mesmo defeito: o `Start-Process` não põe aspas | Aspas escritas à mão nas quatro ferramentas; as cinco rodaram de uma pasta com espaço |
| Em 256 e 280 px a página media 299 px | A barra não cabia, e o Chrome de celular alarga a página até caber | Respiro, vão e letra do logo encolhem abaixo de 320 px, com `clamp()`, sem ponto de quebra novo |
| O caso "voltar" não conseguia testar a página aberta de novo | O Chrome guardava a página mesmo com uma trava aberta | A segunda medida roda num Chrome com a guarda de páginas desligada |
| Não havia como ver o PDF da impressão | Chrome e Firefox sem janela não fotografam PDF; não há Ghostscript | `pdf-foto.ps1`, com o leitor de PDF do Windows |
| Blocos saíam invisíveis no papel, mesmo com `opacity: 1 !important` | A transição também roda quando a mídia vira impressão | `transition: none` e `animation: none` no `@media print` |
| Sem JavaScript, a curva atrás do título ganhou uma borda reta | A barra ficou mais alta com as abas à vista | A curva sobe junto com a barra |
| `::view-transition { pointer-events: none }` não devolvia o clique ao seletor | Durante o círculo a página é uma foto: o clique cai no `<html>` | O `tema.js` ouve o clique no documento, vê se foi em cima do seletor e guarda o pedido |
| O caso dos dois cliques travava a ferramenta inteira | A página parava de responder e o script esperava para sempre | `-Prazo`: sem resposta, o caso é dado por travado, o Chrome é reaberto e os outros casos rodam |

## Como testar

O roteiro completo está no `ENTREGA.md`, seção 5. O que é novo hoje:

- **Firefox:** o anel do "87%" não fecha a volta; o do "15 min" enche um quarto.
- **Menu no celular, pelo teclado:** Enter no botão leva o foco à primeira aba; Tab até sair fecha o menu.
- **Celular deitado:** o menu rola por dentro até o botão.
- **Seletor de tema:** dois cliques rápidos voltam ao tema de antes.
- **Imprimir (Ctrl+P), nos dois temas:** sai no claro, com ícones, anéis, trilho e moldura desenhados.
- **JavaScript desligado, em janela estreita:** as abas aparecem embaixo do logo.
- **Sair pelo botão final e voltar:** a leitura continua no lugar.
- **Janela de 280 px:** nada passa da borda.

Conferido hoje, no Chrome 158 e no Firefox 162, depois de todas as correções: `conferir.ps1` com 32 de 32 itens; `casos.ps1` com 25 de 28 medidas certas (as três que acusam são achados de hoje: 0.29, 0.30 e 0.31); `varrer.ps1` com 142 achados, os mesmos da medida de base, e `varrer-firefox.ps1` com 128 (eram 149), todos já conhecidos (0.27 e 0.28); `conferir-vercel.ps1` sem falta: tudo que a página pede sobe. **Não conferido:** olho de gente no Opera (0.2), celular de verdade e Safari (0.17), e a impressora (só o PDF).

Ferramentas, a partir da raiz do projeto:

- `pwsh scripts/conferir/conferir.ps1` roda os 32 itens.
- `pwsh scripts/varrer/casos.ps1 -Lista` mostra as situações de uso; `-So imprimir` roda uma e deixa as fotos das folhas em `.tmp/varrer/`.
- `pwsh scripts/varrer/varrer.ps1 -Larguras 256,280,300,320` varre as telas estreitas.
- `pwsh scripts/varrer/varrer-firefox.ps1 -Firefox "C:\caminho\firefox.exe"` usa outro Firefox.

## Glossário

Termos novos que aparecem neste resumo e no código, em ordem alfabética.

| Termo | O que é |
|---|---|
| Achado no caminho | Defeito visto durante outra tarefa; hoje foi só anotado |
| Alarme falso | Achado da varredura que não é defeito da página, e sim limite da ferramenta |
| Círculo do tema | A troca de tema que abre em círculo a partir do seletor; dura 850 ms |
| `clamp()` | Função de CSS que dá um valor entre um mínimo e um máximo; aqui encolhe a barra abaixo de 320 px |
| Guarda de páginas | Recurso do navegador que mantém a página inteira na memória para o "Voltar" ser instantâneo (bfcache) |
| Largura útil | A largura da janela menos a barra de rolagem |
| Medida de base | A rodada das ferramentas feita antes de mexer, para comparar no fim |
| `@media print` | O bloco do CSS que só vale no papel ou no PDF |

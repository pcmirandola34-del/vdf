# Homio Stones — resumo do dia 15/12/2026

Atualizado em 15/12/2026, às 18h35. Este PDF sai do arquivo `.md` de mesmo nome, na pasta `resumos/`.

## Visão geral

A landing do Homio Stones ganhou quase todo o conteúdo do roteiro e perdeu o modo escuro. O topo tem texto novo, entrou a seção Plataforma, os Resultados viraram um carrossel de quinze ferramentas, o case foi refeito em três atos e as dúvidas são sete, com o texto mandado pelo usuário. No fim da tarde saíram o botão de tema, o tema escuro, as partículas e a foto do fundo do topo. O topo, o case e o cartão de agendar continuam escuros.

- **Pasta do projeto:** `C:\Users\opera\Desktop\Nova pasta\Homestones`, no computador `opera` (PowerShell 5.1, Chrome e Node).
- **Repositório:** github.com/pcmirandola34-del/vdf, branch `main`.
- **Publicação:** cada envio à `main` publica em <https://homiostones.vercel.app/>, fora da busca.
- **Para continuar:** `ENTREGA.md` (mapa, regras, testes e armadilhas) e `TAREFAS.md` (o que falta).
- **Dia anterior:** `resumos/Homio Stones — resumo do dia 14 12 2026.md`.

## Linha do tempo do dia

Mais recente primeiro. As horas com "~" são aproximadas.

| Hora | Pedido | O que foi entregue |
|---|---|---|
| ~18h30 | "Quando eu falei pra deixar a interface branca era pra deixar no tema branco normal que tava antes, apenas excluir a opção de modo escuro" | Os blocos escuros do topo, do case e do cartão de agendar voltaram como estavam (ver "Problemas") |
| ~18h | Fazer as tarefas anotadas ontem, pular as da versão antiga, atualizar este resumo e enviar ao GitHub | Sem modo escuro e sem botão de tema, dúvidas com mola, impressão corrigida, documentos em dia e este resumo |
| ~17h50 | Case novo e sete dúvidas, com o texto pronto e mais cuidado de desenho | Case em três atos e dúvidas novas (commit `df15a0b`) |
| tarde | A segunda seção do roteiro, "O que sua empresa pode alcançar com a Homio Stones" | Resultados em carrossel, no lugar dos quatro cartões com número |
| tarde | A primeira seção do roteiro, fácil de ler e sem fadiga | Seção Plataforma, com quatro frentes e um desenho em cada uma |
| 14h43 | Testar um texto novo no topo | "Esteja à frente das próximas decisões de compra dos seus clientes." (commit `692b0bb`) |

## O que mudou na página

| Parte | Antes | Agora |
|---|---|---|
| Topo | "O estoque do seu pátio, à venda no mundo inteiro.", sobre foto de mármore | Texto de teste novo, no fundo escuro com brilho roxo, sem a foto. As chapas em 3D ficaram |
| Plataforma | Não existia | Abertura, o fio da prospecção ao pós-venda, quatro frentes com desenho e um fecho |
| Resultados | Quatro cartões: 1h, 24h, 2 idiomas e 0 venda dupla | Quinze ferramentas passando de lado, devagar. Para com o mouse ou o foco, e se arrasta |
| Case | Case da Stonera, com nome, selo e tela do catálogo | Desafio, Solução implementada e Resultados, sem nome de cliente: 4.500, 97%, 98%, 3.700 e 63. Faixa escura, como antes |
| Dúvidas | Oito perguntas | Sete, com o texto do usuário e letra maior. Abrem e fecham com mola |
| Tema | Seguia o navegador, com botão para escolher claro ou escuro | Um só, o claro, também com o navegador no escuro. Não há botão |
| Fundo | Partículas e luz seguindo o mouse | Saíram as duas. O botão ainda puxa de leve para o mouse |

## As tarefas de ontem

| # | Tarefa | Situação |
|---|---|---|
| 0.40 | Trazer os roteiros da Juliane | Em andamento: entrou tudo que foi mandado até aqui |
| 0.41 | Interface sempre no tema claro, sem botão de tema | Feita: saíram o botão e o tema escuro. Os blocos escuros ficaram (ver "Problemas") |
| 0.43 | Tirar a luz que segue o mouse no botão | Feita |
| 0.44 | Animação em JavaScript ao abrir e fechar as dúvidas | Feita |
| 0.45 | Tirar as partículas do fundo | Feita |
| 0.46 | Tirar a foto de mármore do fundo do topo | Feita |
| 0.42 e 0.48 | Pedidos sobre o case e as seções antigas | Saíram da lista com as seções novas de hoje |
| 0.47 | Rolar por dez mármores no case | Não feita: era do case antigo. Se voltar, precisa de fotos de dez pedras |
| 0.36 | Primeira folha em branco ao imprimir com a página rolada | Corrigida e conferida na foto da folha |
| 0.39 | Abas sobre a beirada do cartão escuro de agendar | Continua aberta: o cartão escuro voltou |

## Regras e decisões novas

| Regra | Por quê |
|---|---|
| A página tem um tema só, o claro, e não há botão de tema. Topo, case e cartão de agendar são escuros | Pedido do usuário; o dia começou entendendo "tudo branco", e ele corrigiu |
| Texto longo vira blocos: um parágrafo, uma ideia, um desenho | Leitura sem fadiga |
| Lista longa passa de lado, devagar e com letra grande | O público é de 40 anos para cima |
| O case não diz o nome do cliente | O texto novo não diz |

O contexto está em `decisoes/landing-homio-stones.md`. A decisão antiga do tema, em `decisoes/pagina-e-tema.md`, foi marcada como superada em parte.

## Arquivos

| Arquivo | O que aconteceu |
|---|---|
| `interface/vitrine.js` | Novo: o carrossel dos Resultados |
| `interface/duvidas.js` | Novo: as dúvidas com mola |
| `tema/tema.js` e `interface/particulas.js` | Apagados. Continuam no commit `df15a0b` |
| `scripts/sonda/` | Entraram `vitrine.cjs`, `fluidez.cjs` e `duvidas-conta.js` |
| `scripts/conferir/` e `scripts/varrer/` | Ajustados para a página nova, ainda sem rodar |

## Problemas encontrados e como foram resolvidos

| Problema | Como ficou |
|---|---|
| O carrossel entrou primeiro como seção nova, ao lado dos Resultados antigos | O usuário corrigiu: ele é a seção Resultados. Os quatro cartões saíram |
| Um cartão do case passava da borda em telas estreitas | A grade agora se ajusta à largura |
| O título "Resultados" do case ficava sozinho no pé da folha impressa | A quebra de página acompanha os números |
| Entendi "interface branca" como página toda branca e tirei os blocos escuros | O usuário queria só tirar o modo escuro, com a página como no tema claro de antes. Os blocos escuros voltaram; a foto do topo, as partículas e a luz do mouse seguem fora, como pedido em outras tarefas |
| A folha em branco na impressão | O embaçado do cabeçalho continuava ligado no papel. Agora ele sai |
| Duas medidas da sonda acusavam peças que saíram da página | Sonda ajustada |

## Como testar

1. Abrir a página com o navegador no modo escuro: ela não muda e não há botão de tema.
2. Abrir e fechar as dúvidas, clicando de novo no meio do movimento: inverte sem salto.
3. Deixar o carrossel andar, parar com o mouse em cima e arrastar.
4. Rolar até o meio e imprimir (Ctrl+P): a primeira folha sai com o topo inteiro.
5. No celular: menu, case e o cartão de agendar.

**Conferido no Chrome:** 83 larguras sem transbordo, a cor do cabeçalho em cada trecho, carrossel, dúvidas quadro a quadro, contagem dos números, teclado, mouse, alto contraste, sem JavaScript, "reduzir movimento" e impressão em PDF.

**Não conferido:** Opera, Safari, celular de verdade, impressora e as ferramentas de PowerShell 7, que foram ajustadas e só tiveram a sintaxe checada (0.49).

## O que falta

1. Olhar a página no Opera e num celular (0.2 e 0.17).
2. Decidir a linha do topo que ainda cita a Stonera pelo nome: ter a autorização ou tirar (2.1).
3. Aprovar os textos e desenhos novos: topo, Plataforma, Resultados e case (1.1, 1.12, 1.14 e 1.15).
4. Decidir se o carrossel ganha um botão de pausa à vista (1.14).
5. Receber as próximas seções do roteiro, se houver (0.40).
6. Confirmar a licença da foto de pedra, que segue nas chapas e nos desenhos (1.11).
7. Rodar as conferências num computador com PowerShell 7 (0.49).

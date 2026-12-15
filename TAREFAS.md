# Tarefas da Homio Stones

Lista de execução: só o que **ainda falta**. Cada item é uma tarefa que uma
pessoa começa e termina. Quando fecha, sai daqui e entra na seção 4 do
[ENTREGA.md](ENTREGA.md).

**Onde mora**: `site` é código desta pasta, `texto` é redação, `decisão` é
conversa com o time, `Stonera` depende do cliente, `conferência` é olhar no
navegador, `operação` é máquina ou conta.

**Tamanho**: P até 2 horas, M meio dia, G um dia ou mais.

Última atualização: 15/12/2026, às 18h30, no computador `opera` (a página perdeu o modo escuro e o botão de tema; topo, case e agendar seguem escuros; fecharam a 0.36 e as 0.41 a 0.46).

---

## Por onde continuar

0. **0.40, PRIORIDADE MÁXIMA, em andamento**: trazer os roteiros da Juliane para a página. Já entraram o topo, a Plataforma, os Resultados, o case e as dúvidas.
1. **0.2**: olhar a landing nova no Opera (é o que mais importa).
2. **2.1**: a linha do topo que cita a Stonera: ter a autorização ou tirar o nome. Sem isso a página não pode ser divulgada.
3. **1.1** e **1.3**: aprovar o texto e o destino do botão de agendar.
4. **1.12**, **1.14** e **1.15**: aprovar as seções Plataforma, Resultados e Case.

## Fase 0. Conferir

| # | Tarefa | Onde | Tam. | Depende de |
|---|---|---|---|---|
| 0.2 | Olhar a landing no Opera, pelo Live Server: a página igual com o navegador claro ou escuro, entrada do topo sem a foto, pilha de chapas em 3D, case e cartão de agendar escuros, números do case, dúvidas abrindo e fechando, impressão (Ctrl+P) e voltar pelo navegador | conferência | P | livre |
| 0.17 | Abrir <https://homiostones.vercel.app/> num Android e num iPhone. O Safari nunca foi testado: cabeçalho embaçado, pilha em 3D, dúvidas abrindo e fechando, números em degradê | conferência | P | livre |
| 0.32 | Rolagem com processador lento: na sonda de 14/12, em 390 px com o processador 4x mais lento, nenhum quadro passou de 33 ms; em 1440 px 4x, 25 de 336. Confirmar num celular de verdade | conferência | P | 0.17 |
| 0.35 | Salto de tamanho no título ao cruzar 960 px (38,6 px em 980 e 54,4 px em 960, na troca de duas colunas para uma). Decidir se suaviza | site | P | 0.2 |

## Pedidos do usuário, 14/12 à noite

As 0.41 a 0.46 foram feitas em 15/12 (ENTREGA, seção 4). Na 0.41, o usuário esclareceu à noite que era só tirar o modo escuro e o botão: as cenas escuras (topo, case e cartão de agendar) ficam como estavam. A 0.47 (rolar por dez
mármores no case) saiu da lista: era para o case antigo, que mudou em 15/12. Se
voltar, precisa de fotos de dez pedras, com licença.

| # | Tarefa | Onde | Tam. | Depende de |
|---|---|---|---|---|
| 0.40 | **Prioridade máxima, em andamento**: trazer os roteiros da Juliane para a página. O usuário confirmou em 15/12 que são os textos que ele manda seção a seção. Já entraram: o topo, a primeira seção (Plataforma) a segunda (Resultados, em carrossel), o case e as sete dúvidas. Falta: as próximas seções do roteiro, quando ele mandar | texto e site | a definir | o usuário mandar |

## Achados de 14/12, à noite

Apareceram ao refazer as ferramentas de conferência. Não foram corrigidos, a
pedido do usuário. As ferramentas acusam cada um até ele ser acertado.

| # | Tarefa | Onde | Tam. | Depende de |
|---|---|---|---|---|
| 0.37 | Imprimir enquanto os números do case contam (1,8 s depois que aparecem) põe no papel o número pela metade (por exemplo, 2.319 em vez de 4.500). O caso `imprimir`, medida "contando", acusa | site | P | livre |
| 0.39 | No tema claro, no fim da página em tela larga (1440 e 1920 px), as abas ficam sobre a beirada do cartão escuro de agendar com a barra ainda clara. A varredura calcula contraste de 4,41 (mínimo 4,5), mas não enxerga o embaçado; medido na foto, dá de 5,3 a 6,4. Olhar no navegador e decidir se fica assim | conferência | P | 0.2 |

## Ferramentas

| # | Tarefa | Onde | Tam. | Depende de |
|---|---|---|---|---|
| 0.26 | O computador `opera` só tem o PowerShell 5.1. Instalar o 7 (`winget install Microsoft.PowerShell`), para rodar lá o `conferir.ps1`, o `casos.ps1` e as varreduras | operação | P | livre |
| 0.49 | Rodar o `conferir.ps1`, o `casos.ps1` e as duas varreduras num computador com PowerShell 7. Em 15/12 eles foram ajustados (Plataforma, carrossel, case novo, sem o botão de tema) sem poder rodar: só a sintaxe foi conferida. Acertar o que der alarme falso e anotar no ENTREGA quantos itens o `conferir.ps1` tem agora | conferência | P | PowerShell 7 |
| 0.50 | Apagar as imagens que a página não usa mais: `assets/pedra/pedra-1600.webp` (era a foto do topo) e o selo da Stonera em `assets/marca/` | site | P | 2.1 |

## Documentos

| # | Tarefa | Onde | Tam. | Depende de |
|---|---|---|---|---|
| 3.6 | Atualizar o `README.md` (ainda diz "marmorarias", moldura dos Benefícios e Young Serif) | texto | P | livre |
| 3.7 | Marcar como superadas ou ajustadas as decisões antigas em `decisoes/` (marca Homio e Stonera, moldura, texto curto, movimento, página e tema), apontando para [landing-homio-stones](decisoes/landing-homio-stones.md); lá, completar a regra do cabeçalho sobre o cartão de agendar | texto | P | livre |

## Fase 1. Decisões com o time

| # | Tarefa | Onde | Tam. | Depende de |
|---|---|---|---|---|
| 0.18 | Decidir se o repositório do GitHub fica privado. Hoje é público | decisão | P | livre |
| 1.1 | Aprovar o texto da landing: título, subtítulo e as sete dúvidas (o texto delas veio pronto em 15/12) | texto | P | livre |
| 1.3 | Confirmar o destino do botão. Hoje é a agenda geral, <https://www.homio.com.br/agendar-demo>; o site da Homio tem etiquetas de agenda (demo, parceiros, granito, construtora) e nenhuma é da Stones | decisão | P | livre |
| 1.4 | Decidir a barra de abas dentro do site da Homio: manter, tirar ou fixar abaixo do cabeçalho de lá | decisão | P | livre |
| 1.5 | Decidir como a landing entra no site da Homio (React + Vite; esta é HTML puro) e de onde vem a chamada que leva até ela. Versão em inglês? | decisão | M | 1.4 |
| 1.10 | Confirmar como citar o sistema "Stone Profits" | decisão | P | livre |
| 1.11 | Confirmar a origem e a licença da foto de pedra (veio do site da Homio). Ela saiu do fundo do topo em 15/12, mas continua nas chapas em 3D e nos desenhos da Plataforma, dos Resultados e do case | decisão | P | livre |
| 1.12 | Aprovar a seção Plataforma (15/12): o texto dividido em abertura, quatro frentes e fecho; os títulos e rótulos novos (o roteiro original não tinha); a frase da reserva, escrita de novo porque estava truncada; e a aba "Plataforma" no menu | texto | P | livre |
| 1.13 | Trocar os desenhos da Plataforma por imagens reais, se houver: prints do painel e do CRM, foto da equipe ou do pátio. Os desenhos de hoje não trazem dado real; os horários dos fusos (Brasil 09:00, EUA 07:00, Europa 13:00) são só um exemplo | texto e site | M | 1.12 |
| 1.14 | Aprovar a seção Resultados em carrossel (15/12): os quinze desenhos; a velocidade do carrossel (uma ficha a cada 11 s: ver se dá para ler, e se o usuário quer um botão de pausa à vista, que hoje não existe); e se os quatro números antigos (1h, 24h, 2 idiomas, 0) que saíram devem voltar em algum lugar (estão no commit 692b0bb) | texto | P | livre |
| 1.15 | Aprovar o case novo (15/12): o título "Dois depósitos, um catálogo só", que é nosso; os desenhos; e a frase do 98%, que saiu na ordem número, legenda e explicação | texto | P | livre |

## Fase 2. Cliente citado

| # | Tarefa | Onde | Tam. | Depende de |
|---|---|---|---|---|
| 2.1 | Decidir a linha de prova do topo, que ainda cita a Stonera pelo nome ("No ar hoje na Stonera, com mais de 4 mil chapas no catálogo"): pedir a autorização ou tirar o nome. O case já não diz o nome de ninguém | decisão | P | livre |
| 2.2 | Trazer resultado de venda aprovado. Os números do case medem o catálogo e a operação, não o que se vendeu a mais | cliente | M | livre |
| 2.3 | Trazer um depoimento de até 20 palavras, com nome e cargo, se o cliente autorizar | cliente | P | 2.1 |
| 2.5 | Apagar o bloco `headers` do `vercel.json`, para a página aparecer na busca ([decisão](decisoes/vercel.md)) | site | P | 2.1 e a fase 1 |

## Fase 3. Opcionais

| # | Tarefa | Onde | Tam. | Depende de |
|---|---|---|---|---|
| 3.2 | Trazer para `scripts/sonda/` o que prestar dos testes de 08/12 que estão na pasta temporária do `opera` | operação | P | livre |
| 3.4 | Cabeçalhos de segurança no `vercel.json`, como os do site da Homio | site | P | livre |
| 3.5 | Prévia ao compartilhar o link: etiquetas Open Graph e `apple-touch-icon` | site | P | 2.1 |

# Tarefas da Homio Stones

Lista de execução: só o que **ainda falta**. Cada item é uma tarefa que uma
pessoa começa e termina. Quando fecha, sai daqui e entra na seção 4 do
[ENTREGA.md](ENTREGA.md).

**Onde mora**: `site` é código desta pasta, `texto` é redação, `decisão` é
conversa com o time, `Stonera` depende do cliente, `conferência` é olhar no
navegador, `operação` é máquina ou conta.

**Tamanho**: P até 2 horas, M meio dia, G um dia ou mais.

Última atualização: 18/12/2026, no computador `opera`: o cartão de agendar (tudo no
meio, botão maior, dúvida no canto), os desenhos novos das fichas e, depois, a borda
em volta de cada ficha mudaram a 1.14, a 1.17 e a 1.20. Em 17/12 fechou tudo o
que dava para fazer sem esperar ninguém: 0.26, 0.35, 0.37, 0.39, 0.49 a 0.51, 0.53,
1.10, 3.2 e 3.4 a 3.7. **O que sobrou aqui depende de uma resposta, de uma
aprovação, de um material ou de um aparelho.**

---

## Por onde continuar

1. **0.40, prioridade máxima**: as próximas seções do roteiro da Juliane, quando o usuário mandar.
2. **1.16**: o número do WhatsApp. Sem ele, o link de dúvida não chega a ninguém.
3. **2.1**: a linha do topo que cita a Stonera: ter a autorização ou tirar o nome. Sem isso a página não pode ser divulgada.
4. **1.22**: a autorização do Eduardo, com sobrenome, empresa e foto. **1.23**: as três afirmações fortes dos Diferenciais.
5. **1.1**, **1.12**, **1.14**, **1.17**, **1.18** e **1.20**: aprovar os textos e as seções.
6. **1.5**: qual das duas versões da landing fica no site e de onde vem a chamada.
7. **0.17**: olhar a página num iPhone e num Android de verdade.

## Fase 0. Conferir

| # | Tarefa | Onde | Tam. | Depende de |
|---|---|---|---|---|
| 0.2 | Olhar a landing no Opera, que não está instalado no `opera`. Ele usa o mesmo motor do Chrome, onde tudo passa; o que falta é o olhar de gente no topo, nos Diferenciais, nas dúvidas e na impressão (Ctrl+P) | conferência | P | livre |
| 0.17 | Abrir <https://homiostones.vercel.app/> num Android e num iPhone. O motor do Safari já foi testado no computador (`scripts/navegadores/`); falta o aparelho: a barra de endereço que encolhe, o toque e a letra | conferência | P | livre |
| 0.32 | Rolagem num celular simples, de verdade. Na sonda de 17/12, com o processador 4x mais lento, a média foi de 17 ms por quadro em 390 px (o ideal é 16,7) | conferência | P | 0.17 |

## Pedidos do usuário

| # | Tarefa | Onde | Tam. | Depende de |
|---|---|---|---|---|
| 0.40 | **Prioridade máxima, em andamento**: trazer os roteiros da Juliane para a página. O usuário confirmou em 15/12 que são os textos que ele manda seção a seção. Já entraram: o topo, a Plataforma, os Resultados (em carrossel), as sete dúvidas, o agendamento (16/12), os Diferenciais e o depoimento (17/12). Falta: as próximas seções do roteiro, quando ele mandar | texto e site | a definir | o usuário mandar |

## Fase 1. Decisões com o time

| # | Tarefa | Onde | Tam. | Depende de |
|---|---|---|---|---|
| 0.18 | Decidir se o repositório do GitHub fica privado. Hoje é público | decisão | P | livre |
| 1.1 | Aprovar o texto da landing: título, subtítulo e as sete dúvidas (o texto delas veio pronto em 15/12) | texto | P | livre |
| 1.3 | Confirmar o destino do botão. Hoje é a agenda geral, <https://www.homio.com.br/agendar-demo>; o site da Homio tem etiquetas de agenda (demo, parceiros, granito, construtora) e nenhuma é da Stones: para separar os pedidos desta página, falta criar a etiqueta | decisão | P | livre |
| 1.5 | Pôr a landing no site da Homio. O ramo `pagina-homio-stones` está em dia com esta página desde 18/12, conferido (no `opera`, fica em `Nova pasta\sitenovo-oficial`). Falta: (a) decidir de que lugar do site vem a chamada; (b) decidir qual landing fica, porque um ramo do site já tem outra versão no mesmo endereço, `/stones`; (c) abrir o pull request quando a página estiver aprovada | decisão | M | 1.16, 1.20, 2.1 |
| 1.11 | Confirmar a origem e a licença da foto de pedra, que veio da página de granito do site da Homio. Ela está nas chapas em 3D do topo e nos desenhos da Plataforma, dos Diferenciais e dos Resultados | decisão | P | livre |
| 1.12 | Aprovar a seção Plataforma (15/12): o texto dividido em abertura, quatro frentes e fecho; os títulos e rótulos novos (o roteiro original não tinha); a frase da reserva, escrita de novo porque estava truncada; e a frase do catálogo único na frente 01 (17/12), que é adaptação nossa da frase do case | texto | P | livre |
| 1.13 | Trocar os desenhos da Plataforma por imagens reais, se houver: prints do painel e do CRM, foto da equipe ou do pátio. Os desenhos de hoje não trazem dado real; os horários dos fusos (Brasil 09:00, EUA 07:00, Europa 13:00) são só um exemplo | texto e site | M | 1.12 |
| 1.14 | Aprovar a seção Resultados em carrossel (15/12): os quinze desenhos, refeitos em 18/12 como telas do produto em miniatura, com rótulos de exemplo escritos por nós (nomes de pedra, códigos como B-4812, preços como US$ 86, horas, "+ 120 clientes": [decisão](decisoes/desenhos-das-fichas.md)); a borda em volta de cada ficha, pedida em 18/12 (cartão branco, linha cinza com roxo e azul nos cantos, roxa com o mouse em cima); a velocidade do carrossel (uma ficha a cada 11 s: ver se dá para ler; desde 17/12 ele para com o mouse em cima e tem setas); e se os quatro números antigos (1h, 24h, 2 idiomas, 0) que saíram devem voltar em algum lugar (estão no commit 692b0bb) | texto | P | livre |
| 1.16 | Pôr o número do WhatsApp da Homio no link "Gostaria de tirar uma dúvida" (`index.html`, seção `#agendar`, no comentário "FALTA O NÚMERO"). O site da Homio não publica nenhum (procurado de novo em 17/12). Hoje o link abre o WhatsApp com a mensagem pronta, mas sem destinatário. Aprovar também a mensagem: "Olá! Vim pela página da Homio Stones e gostaria de tirar uma dúvida." | texto e site | P | o usuário mandar |
| 1.17 | Decidir se ficam no cartão de agendar os três passos ("O seu ERP na mesa", "Uma oferta de exemplo", "Escopo e prazo por escrito"). Não estão na folha de 16/12; ficaram porque o pedido era trocar só alguns textos. A linha dos 45 minutos saiu em 18/12, a pedido; no mesmo dia, também a pedido, o botão de agendar cresceu e a dúvida pelo WhatsApp foi para o canto de baixo, à direita do cartão ([decisão](decisoes/desenhos-das-fichas.md)) | decisão | P | livre |
| 1.18 | Aprovar o cabeçalho das dúvidas (16/12): o texto "Principais Dúvidas", em Montserrat 800, grande e sem desenho (o ponto de interrogação saiu a pedido). Escolher também o modelo: o 1 (título em cima, perguntas de margem a margem, que está no ar) ou o de duas colunas (tirar `duvidas--centro` do `index.html`) | texto e site | P | livre |
| 1.19 | Decidir o plano de redesenho dos tópicos (16/12, [decisoes/plano-redesign-topicos.md](decisoes/plano-redesign-topicos.md)): o usuário acha os textos "muito IA". Sobraram quatro decisões da seção 6 do plano (a de cortar os rótulos perdeu o motivo com a saída do índice): nas frentes da Plataforma, nome do módulo como título; em Resultados, nome da ferramenta como título e o ganho no pé; o fecho da Plataforma; e mandar sugestões de redação à Juliane. Nada foi aplicado | decisão e texto | M | livre |
| 1.20 | Aprovar a versão em inglês da landing (`scripts/site-novo/textos.cjs`). A tradução é nossa. Desde 18/12 inclui os rótulos dos desenhos das fichas, que ficam em `scripts/desenhos/fichas.cjs` | texto | P | livre |
| 1.21 | Avisar quem cuida do site da Homio de três defeitos que já estavam lá (lista no fim do [LEIA-ME](site-novo/LEIA-ME.md) do pacote). O texto do aviso está pronto com o usuário; falta mandar | decisão | P | o usuário mandar |
| 1.22 | Depoimento do Eduardo (17/12): ter a autorização para publicar a fala e trazer sobrenome, empresa e foto (a foto entra no lugar da letra E). Aprovar as três respostas de "A solução", que são nossas | decisão e texto | P | o usuário mandar |
| 1.23 | Aprovar os Diferenciais (17/12). Duas palavras estavam cobertas na foto do roteiro e foram deduzidas: "Gestão de reservas" e "Divulgação automatizada de materiais". E ter como provar três afirmações: "único sistema do mercado", "melhor preço do mercado" e "mais de 40 ferramentas" | texto | P | livre |

## Fase 2. Cliente citado

| # | Tarefa | Onde | Tam. | Depende de |
|---|---|---|---|---|
| 2.1 | Decidir a linha de prova do topo, que ainda cita a Stonera pelo nome ("No ar hoje na Stonera, com mais de 4 mil chapas à venda"): pedir a autorização ou tirar o nome. É o único lugar da página que cita um cliente | decisão | P | livre |
| 2.2 | Trazer resultado de venda aprovado. Com a saída do case (17/12), a página não mostra mais nenhum resultado de cliente | cliente | M | livre |
| 2.3 | Trazer um depoimento de cliente, de até 20 palavras, com nome e cargo, se ele autorizar (o do Eduardo é de parceiro) | cliente | P | 2.1 |
| 2.5 | Decidir o destino da página avulsa quando a do site da Homio for ao ar: continuar fora da busca, levar para `homio.com.br/stones` ou desligar. Duas páginas iguais na busca atrapalham uma à outra ([decisão](decisoes/vercel.md)) | decisão | P | 1.5 |

## Opcional

| # | Tarefa | Onde | Tam. | Depende de |
|---|---|---|---|---|
| 3.8 | Rodar as gêmeas de PowerShell 7 (`conferir.ps1`, `casos.ps1`, `varrer.ps1` e `varrer-firefox.ps1`) num computador que tenha o programa, ou apagá-las. As versões em Node cobrem tudo e são as que se usam; as de PowerShell só tiveram a sintaxe conferida desde 15/12 | operação | P | PowerShell 7 |

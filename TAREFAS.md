# Tarefas da Homio Stones

Lista de execução. Cada item é uma tarefa que uma pessoa começa e termina, não
um assunto. Quando uma tarefa fecha, ela sai daqui e entra na seção 4 do
[ENTREGA.md](ENTREGA.md).

**Onde mora**: `site` é código desta pasta, `texto` é redação, `decisão` é
conversa com o time, `Stonera` depende do cliente, `conferência` é olhar no
navegador, `git` é versionar, `operação` é máquina ou conta.

**Tamanho** mede complexidade: P até 2 horas, M meio dia, G um dia ou mais.

**Depende de** trava o início. "livre" significa que pode começar hoje.

Última atualização: 10/12/2026.

---

## Fase 0. Conferir e guardar o que já existe

**Em andamento desde 10/12/2026.** O roteiro do ENTREGA.md (seção 5) virou uma
conferência automática, `pwsh scripts/conferir/conferir.ps1`, que rodou no
Chrome deste computador (mesmo motor do Opera): 28 de 29 itens passaram, nos
dois temas. Ficou um ponto: ao arrastar a janela, a leitura saiu até 12 px do
lugar no meio do caminho e voltou a 0 px no fim. O limite é 6 px, e na rodada
anterior o mesmo teste deu 0 px o tempo todo; com "reduzir movimento", 0 px.

| # | Tarefa | Onde | Tam. | Depende de |
|---|---|---|---|---|
| 0.1 | Rodar a conferência automática de novo e ver se o desvio de 12 px ao redimensionar se repete. Se repetir, achar a largura em que acontece e corrigir em `interface/adaptacao.js` | conferência | P | livre |
| 0.2 | Olhar a página no Opera do outro computador, pelo Live Server, nos dois temas: a sensação do movimento das peças e da pedra | conferência | P | livre |
| 0.3 | Ajustar o balanço das peças e da pedra, se o olhar no Opera pedir (`interface/pecas.js` e `interface/cena.js`) | site | P | 0.2 |

## Fase 1. Decisões com o time

Nenhuma exige código. Todas travam a publicação.

| # | Tarefa | Onde | Tam. | Depende de |
|---|---|---|---|---|
| 1.1 | Aprovar o texto curto de 09/12, os títulos e as linhas de cada seção | texto | P | livre |
| 1.2 | Confirmar as duas funções que o texto cita e ainda são suposição: orçamento com material e medidas, e acompanhamento até a instalação | decisão | P | livre |
| 1.3 | Definir com o Eduardo o destino e o texto do botão final. Hoje vai para a home da Homio; a página de rocha ornamental do site usa "Agendar demonstração" | decisão | P | livre |
| 1.4 | Decidir a barra de abas dentro do site da Homio: manter, tirar ou fixar logo abaixo do cabeçalho de lá (se as duas forem fixas, se sobrepõem) | decisão | P | livre |
| 1.5 | Decidir como a página entra no site da Homio, que é React + Vite, enquanto esta é HTML puro | decisão | M | 1.4 |

## Fase 2. Dados da Stonera

| # | Tarefa | Onde | Tam. | Depende de |
|---|---|---|---|---|
| 2.1 | Pedir autorização para citar a Stonera pelo nome | Stonera | P | livre |
| 2.2 | Trazer os três números reais do case (hoje 87%, +32% e 15 min, inventados) | Stonera | M | livre |
| 2.3 | Trazer o depoimento, de até 20 palavras, com nome e cargo | Stonera | P | 2.1 |
| 2.4 | Trocar números e depoimento no `index.html`. Os desenhos acompanham sozinhos | site | P | 2.2, 2.3 |

## Fase 3. Opcionais

| # | Tarefa | Onde | Tam. | Depende de |
|---|---|---|---|---|
| 3.1 | Usar a Young Serif também nos títulos das seções (hoje só no título principal) | site | P | 1.1 |
| 3.2 | Trazer para `scripts/` os testes com Puppeteer de 08/12, se ainda existirem no outro computador (`C:\Users\opera\AppData\Local\Temp\claude\s\467055346064\scratchpad\pp`) | operação | P | livre |

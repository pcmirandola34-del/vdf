# A landing dentro do site da Homio

**16/12/2026.** O usuário pediu para copiar a estrutura de cima do site da Homio,
porque a landing vai morar dentro dele, e para deixar o código pronto para entrar
no site oficial. O destino do nosso menu ficou a critério nosso. O repositório do
site foi só lido: nada foi enviado para lá.

## Um menu só, o da Homio (17/12/2026)

**Pedido do usuário:** "tirar esse menu e deixar so o site e o menu original da
homio". Em 16/12 o nosso menu tinha virado um índice da página, uma barra menor
com as quatro seções, logo abaixo do menu da Homio. Ele saiu inteiro, aqui e no
ramo do site.

- **Saíram** a barra, o arquivo que a acendia (`interface/navegacao.js`), as cores
  dela e a troca de cor sobre cada bloco.
- **Ficou o caminho.** "Agendar demonstração" está no menu da Homio, no topo e no
  celular; "Ver resultados" está no topo; o botão do canto volta ao começo.
- **Os endereços continuam valendo:** `/stones#plataforma`, `#resultados` e os outros
  levam à seção. Servem para uma chamada do site ou um link de e-mail.
- **O pé do topo ficou mais curto**, porque metade da barra ficava ali.
- **Não pôr outro menu na landing.** A conferência acusa: item "Só o menu da Homio".

Para ver como era: commit `4cfabf1`.

## O menu da Homio daqui é só uma prévia

A pasta `cabecalho-homio/` tem uma réplica, para ver a página como ela vai ficar.
Ela não vai no pacote: no site quem aparece é o menu de verdade.

## Um gerador, e não duas versões à mão

O site é feito em React e a nossa página é HTML puro. Manter as duas à mão daria
diferença entre elas em poucos dias. O `scripts/site-novo/gerar.cjs` lê a nossa
página e escreve a pasta `site-novo/arquivos/`. O original continua sendo o
`index.html`.

## Como a landing não atrapalha o site

| Escolha | Por quê |
|---|---|
| Todo o estilo começa com `.homio-stones` | Nenhuma outra página muda |
| O estilo vai dentro da própria página | Só quem abre a landing baixa, e ela já chega pronta, sem piscar |
| Medidas em px, e não em rem | O site usa letra base de 14 px; em rem, tudo encolheria |
| O movimento liga ao entrar e desliga ao sair | No site se troca de página sem recarregar |
| O brilho do fundo corre num trilho da altura da landing | Solto, ele passava por cima do rodapé |

O endereço é `/stones`, o mesmo da outra versão da landing que existe num ramo do
site. Só uma das duas pode ficar (TAREFAS 1.5).

## O ramo no site (17/12/2026)

O usuário pediu um ramo dele no repositório do site, com a nossa página rodando lá
dentro. É o `pagina-homio-stones`, no padrão de nome da casa (`pagina-granito`,
`pagina-construtora`).

- **Entrou a página convertida, e não uma cópia deste repositório.** Dois projetos
  na mesma pasta não rodariam juntos, e a landing ficaria sem o menu e o rodapé do
  site.
- **Ficaram só aqui** os documentos, as ferramentas e a prévia do menu.
- **Pouca coisa muda no que já existia.** O primeiro commit tinha 26 arquivos. Fora
  os da página, só o `App.tsx` (duas linhas) e o `scripts/rotas.js` (a entrada da
  página).
- **Trava de envio.** A pasta do site neste computador só envia esse ramo: uma
  trava local (`.git/hooks/pre-push`) barra a `main`, que vai ao ar, e os ramos
  dos colegas.
- **O usuário trabalha no ramo, e nada dele se apaga.** O que muda aqui vai para lá
  pelo instalador. Se um arquivo da landing tiver sido editado no ramo, o
  instalador para e diz qual, e aí a mudança entra à mão. Ele sabe disso pelo
  `site-novo/instalados.json`, que guarda a marca de cada versão que saiu daqui.
- **Na tarde do mesmo dia** a página mudou aqui: saíram o índice e o case, e entraram
  seções novas ([decisão](pagina-sem-case.md)). Com o ok do usuário, a versão nova foi
  instalada, provada e enviada ao ramo, que ainda não tinha edição própria.
- **Em 18/12** o cartão de agendar e os desenhos das fichas mudaram aqui
  ([decisão](desenhos-das-fichas.md)) e, a pedido, foram ao ramo pelo mesmo caminho:
  instalador, prova e envio. Mudaram quatro arquivos, todos da landing, e o ramo
  seguia sem edição própria.
- **Só o ramo subiu.** A `main` do site não foi tocada e nenhum pull request foi
  aberto.

## Como conferir

`node scripts/site-novo/gerar.cjs --conferir` diz se o pacote está em dia com a
página. `node scripts/site-novo/provar.cjs <pasta do site>` abre o site com a
landing e compara com a nossa página.

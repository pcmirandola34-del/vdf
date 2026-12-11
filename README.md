# Homio Stones

Landing page do produto da Homio para marmorarias. Ela entra dentro do site da
Homio (homio.com.br), não é um site separado: aqui fica só o conteúdo do
produto, numa página única.

HTML, CSS e JavaScript puros, sem biblioteca e sem etapa de build.

## Abrir

- Pelo Live Server do VS Code ("Go Live"): abre em http://127.0.0.1:5500.
- Ou direto do disco: abrir o `index.html` no navegador.

## Onde está cada coisa

| Pasta ou arquivo | O que tem |
|---|---|
| `index.html` | a página: seções, textos e a ordem dos scripts |
| `css/style.css` | layout e componentes |
| `tema/` | tema claro e escuro: cores, seletor e troca em círculo |
| `interface/` | sistema de interface: rolagem, navegação, entradas, física, moldura dos Benefícios, adaptação à janela e fundo de partículas |
| `assets/marca/` | as imagens da Homio e da Stonera no tamanho de uso: símbolo, selo e ícones da aba ([decisão](decisoes/marca-homio-stonera.md)) |
| `assets/fontes/` | a Young Serif, que só o PDF do resumo do dia usa |
| `scripts/` | ferramentas: conferência automática, varredura de defeitos, sondas em Node, fotos da página, contagem de palavras, redução das imagens da marca, o que vai para a Vercel e o PDF do resumo do dia |
| `vercel.json` e `.vercelignore` | a página na Vercel: fora da busca por enquanto, e só ela sobe ([decisão](decisoes/vercel.md)) |
| `decisoes/` | as decisões do projeto, uma por arquivo, com data e motivo |
| `resumos/` | o resumo de cada dia de trabalho, em PDF |
| `referencias/` | material de referência, como o vídeo de feedback gravado no OBS |

## Para continuar

- [ENTREGA.md](ENTREGA.md): o que existe, as regras, como testar e as armadilhas.
- [TAREFAS.md](TAREFAS.md): o que falta, em ordem.

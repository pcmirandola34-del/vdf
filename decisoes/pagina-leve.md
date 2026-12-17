# Página leve, com a mesma arte (16/12/2026)

**Pedido do usuário:** o carrossel de Resultados "está gerando clones infinitos" e
pesa; a ficha deve sumir no degradê e voltar ao ciclo, sem quebrar a arte do site.
E procurar outros defeitos que pesam e derrubam o FPS.

**O que havia:** não eram infinitos, eram quinze cópias fixas, o dobro de fichas e
de desenhos o tempo todo. Mas o peso maior estava em outro lugar: com a página
parada nas Dúvidas, onde nada se mexe, ela era refeita uns 60 vezes por segundo.

## O que pesava e o que foi feito

| Defeito | Correção | A arte |
|---|---|---|
| Quinze cópias das fichas | São quinze fichas. A que sai pela esquerda vai para o fim da fila e volta pela direita. Os desenhos se montam quando a ficha entra | A mesma; agora também há ficha no degradê da esquerda logo no começo |
| O JavaScript movia a fileira quadro a quadro, e o navegador remontava as camadas da página 60 vezes por segundo | Na velocidade constante, o movimento é entregue à placa de vídeo. O JavaScript só assume para acelerar, frear, arrastar, roda e setas | A mesma |
| 9 das 11 animações sem fim rodavam fora da tela | Param quando o bloco sai da tela e continuam de onde estavam (`interface/descanso.js`) | A mesma |
| Os pontos verdes ("Disponível agora", "Ativo") animavam uma sombra, que se repinta a cada quadro | A onda é um segundo ponto, que cresce e some | A mesma |
| As sete chapas do topo usavam vinte filtros de brilho, refeitos a cada quadro com a pilha flutuando | Uma camada de preto transparente, que dá a mesma cor | A mesma (até 3 de 255 de diferença) |
| O brilho do fundo refazia a tela inteira, com o embaçado do cabeçalho, 60 vezes por segundo | Respira em uns dez passos por segundo, de um ou dois pixels | Não se percebe |
| A rolagem reescrevia variáveis a cada quadro mesmo sem mudança visível | Só escreve quando muda | A mesma |

## O resultado

Computador `opera` (placa GT 730), Chrome, 1920 px, página aberta sem ninguém mexer:

| Seção | Página refeita por segundo | Tela redesenhada por segundo |
|---|---|---|
| Topo | 59 para 59, com um terço do trabalho (82 para 31 ms) | 59 para 59 (a pilha flutua) |
| Resultados | 58 para 0 | 58 para 58 (o carrossel anda) |
| Case e Dúvidas | 58 a 60 para 0 | 58 a 60 para 16 |
| Agendar | 60 para 0 | 60 para 22 |

Para medir de novo: `node scripts/sonda/peso.cjs`. Para provar que a arte não
mudou: `node scripts/sonda/comparar-arte.cjs`.

## O que ficou de fora, de propósito

- **O embaçado do cabeçalho** é o item mais caro que sobrou para a placa de vídeo,
  mas é desenho aprovado ([cabeçalho embaçado](cabecalho-embacado.md)).
- **O degradê das pontas do carrossel** também custa, e é ele que faz a ficha sumir.

## O marcador de FPS

Houve um marcador de quadros por segundo na página, ligado pelo Ctrl+A, para
acompanhar isso. Era temporário e saiu em 17/12/2026: enquanto estava lá, o Ctrl+A não
selecionava a página, e qualquer visitante podia abri-lo. Para ver os quadros, o
Chrome tem um pronto: F12, Ctrl+Shift+P, "Show frames per second (FPS) meter". Para
medir por seção, `node scripts/sonda/peso.cjs`. O arquivo está no commit `3d89b11`
(`temporario/fps.js`).

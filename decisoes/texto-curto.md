# Texto curto: título de até 6 palavras (09/12/2026)

**Ajustada em 14 e 15/12/2026** pela [landing nova](landing-homio-stones.md).

- Continuam valendo: título curto, nada de travessão, desenho no lugar de frase e
  só promessa que o produto cumpre.
- Texto que o usuário manda pronto (os roteiros) entra inteiro, mesmo passando de
  9 palavras. O comprido vira blocos: um parágrafo, uma ideia.
- A tabela do fim é da página antiga. Para contar a de hoje:
  `node scripts/texto/texto-da-pagina.cjs`.

**Decidido em 09/12/2026.** O time já tinha apontado em 08/12 que ninguém vai
ler tudo. Em 09/12 o usuário achou o site com texto demais e pediu tópicos
resumidos e focados no tema, sem perder o sentido. Saiu um projeto de arte,
publicado em https://claude.ai/artifact/7dm2bjpsWJh5puqmXQWr6J (página privada:
abre para quem tiver acesso).

---

## A regra

- Título de até 6 palavras, que diz a ideia inteira.
- No máximo uma linha de apoio, de até 9 palavras. Nada de parágrafo.
- Desenho no lugar de frase: ícone, peça, trilho, anel, barra.
- Sem travessão: vírgula ou ponto no lugar. É a regra de texto do site da
  Homio (`../sitenovo/i18n/granito.ts`).
- Só promessa que o produto cumpre. O site da Homio só publica número medido em
  cliente e só cita cliente pelo nome com autorização.

## O resultado

Palavras visíveis por seção, do commit de 08/12 (`671bcb0`) para 09/12:

| Seção | Antes | Agora |
|---|---|---|
| Hero | 10 | 19 |
| Desafio | 155 | 42 |
| Solução | 124 | 43 |
| Case | 75 | 36 |
| Benefícios | 126 | 57 |
| Chamada final | 29 | 10 |
| **Total** | **519** | **207** |

O hero foi a única seção que cresceu: ganhou uma linha que diz o que é o
produto sem precisar rolar. O maior bloco de texto caiu de 39 para 9 palavras.

Para contar de novo: `pwsh scripts/contar-palavras.ps1 -Antes 671bcb0`.

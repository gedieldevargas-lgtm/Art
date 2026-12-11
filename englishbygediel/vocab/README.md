# Banco de palavras dos jogos

- `banco-a1.js` … `banco-c1.js`: mais de 5.000 palavras e expressões, por nível (A1 a C1) e por tema. Formato: `inglês=português`, separadas por `|`, um tema por linha. Para acrescentar palavras, é só escrever na linha do tema (ou criar uma linha nova com `add('Tema','...')`).
- `aulas.js`: vocabulário de cada aula, tirado dos livros em `livro/aulas`. É gerado: depois de criar ou mudar uma aula, rode `node vocab/gerar-aulas.mjs` de dentro de `englishbygediel`.
- `motor.js`: lembra o que cada aluno já sabe e escolhe as próximas palavras. Usado em `jogos.html` (Flashcards e os outros jogos) e na área de membros (os flashcards do livro da aula também contam).

## Como as palavras são escolhidas
1. O que está na hora de revisar (errou, ou já faz tempo que viu).
2. Palavras das aulas que o aluno já assistiu.
3. Palavras novas do nível dele.

"Já sei" faz a palavra voltar só depois de 16 dias, depois 35, depois 90. "Ainda não" traz de volta na mesma rodada. "Já domino" tira a palavra de vez.

## Sincronização
- A área de membros grava `jogos:ctx` no aparelho (nível do aluno e aulas assistidas) e os jogos leem dali.
- O progresso das palavras fica no aparelho e, com login, na tabela `mi_vocab` (rode `supabase/RODAR-11-VOCAB.sql` uma vez). Sem a tabela, fica só no aparelho.

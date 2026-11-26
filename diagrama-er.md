ALUNO
------
id_aluno (PK)
nome
matricula (UNIQUE)

        1        N
ALUNO -------- EMPRESTIMO -------- LIVRO
                  N       1

EMPRESTIMO
-----------
id_emprestimo (PK)
data_emprestimo
data_devolucao
id_aluno (FK)
id_livro (FK)

LIVRO
------
id_livro (PK)
titulo
autor
disponivel
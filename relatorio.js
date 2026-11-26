const livros = require("./data/livros");

const disponiveis = livros
    .filter(livro => livro.disponivel)
    .map(livro => livro.titulo);

console.log("Livros disponíveis:");
console.log(disponiveis);

const emprestados = livros.filter(
    livro => livro.disponivel === false
).length;

console.log("\nTotal de livros emprestados:");
console.log(emprestados);
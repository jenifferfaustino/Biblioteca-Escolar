const livros = [
    {
        id: 1,
        titulo: "Jogos Vorazes",
        autor: "Suzanne Collins",
        disponivel: true
    },
    {
        id: 2,
        titulo: "O Pequeno Príncipe",
        autor: "Antoine de Saint-Exupéry",
        disponivel: false
    },
    {
        id: 3,
        titulo: "Tono de Vidro",
        autor: "Sarah J. Maas",
        disponivel: true
    },
    {
        id: 4,
        titulo: "Percy Jackson",
        autor: "Rick Riordan",
        disponivel: false
    },
    {
        id: 5,
        titulo: "Vidas Secas",
        autor: "Graciliano Ramos",
        disponivel: true
    }
];
const listaLivros = document.getElementById("listaLivros");
const btnDisponiveis = document.getElementById("btnDisponiveis");
const formLivro = document.getElementById("formLivro");

function renderizarLivros(lista) {

    listaLivros.innerHTML = "";

    lista.forEach(livro => {

        const li = document.createElement("li");

        li.textContent =
            `${livro.titulo} - ${livro.autor}`;

        if (livro.disponivel === false) {
            li.classList.add("indisponivel");
        }

        listaLivros.appendChild(li);
    });
}

renderizarLivros(livros);

btnDisponiveis.addEventListener("click", () => {

    const disponiveis = livros.filter(
        livro => livro.disponivel === true
    );

    renderizarLivros(disponiveis);
});

formLivro.addEventListener("submit", (evento) => {

    evento.preventDefault();

    const titulo =
        document.getElementById("titulo").value;

    const autor =
        document.getElementById("autor").value;

    if (titulo === "" || autor === "") {
        alert("Preencha todos os campos.");
        return;
    }

    const novoLivro = {
        id: livros.length + 1,
        titulo,
        autor,
        disponivel: true
    };

    livros.push(novoLivro);

    renderizarLivros(livros);

    formLivro.reset();
});
const livros = [
    {
        id: 1,
        nome: 'O Jardim das histórias',
        categoria: 'Fantasia',
        preco: 39.90,
        capa: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f',
        descricao: 'Uma aventura fantástica por um jardim misterioso, onde cada caminho esconde uma história e cada descoberta transforma a jornada do protagonista.'
    },
    {
        id: 2,
        nome: 'Segredo da Imaginação',
        categoria: 'Aventura',
        preco: 45.90,
        capa: 'https://images.unsplash.com/photo-15122820790803-83ca734da794',
        descricao: 'Uma jornada cheia de descobertas, desafios e lugares extraordinários que mostram como a imaginação pode abrir portas para novos mundos.'
    },
    {
        id: 3,
        nome: 'O Caminho das Palavras',
        categoria: 'Literatura',
        preco: 32.90,
        capa: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc',
        descricao: 'Uma história sobre conhecimento, sentimentos e a maneira como as palavras podem transformar a vida de quem aprende a ouvi-las.'
    }
];

const parametros = new URLSearchParams(window.location.search);

const idLivro = Number(parametros.get('id'));

const livroSelecionado = livros.find((livro) => {
   return livro.id === idLivro;
});

const capaElemento = document.querySelector('#capa');

const categoriaElemento = document.querySelector('#categoria');

const tituloElemeto = document.querySelector('#titulo');

const descricaoElemento = document.querySelector('#descricao');

const precoElemento = document.querySelector('#preco');

const botaoComprar = document.querySelector('#comprar-detalhes');

const mensagemElemento = document.querySelector('#mensagem');

if (livroSelecionado) {
    capaElemento.src = livroSelecionado.capa;

    capaElemento.alt = `Capa de ${livroSelecionado.nome}`;

    categoriaElemento.textContent = livroSelecionado.categoria;

    tituloElemeto.textContent = livroSelecionado.nome;

    descricaoElemento.textContent = livroSelecionado.descricao;

    precoElemento.textContent = `R$ ${livroSelecionado.preco.toFixed(2)}`;

    botaoComprar.addEventListener('click', adicionarAoCarrinho);
} else {
    document.querySelector('main').innerHTML = 
    '<h2>Livro não encontrado.</h2><a href="index.html">Voltar à livraria</a>';
}

function adicionarAoCarrinho() {
    let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

    const livroExistente = carrinho.find((livro) => {
        return livro.nome === livroSelecionado.nome;
    });

    if (livroExistente) {
        livroExistente.quantidade++;
    } else {
        carrinho.push({
            nome: livroSelecionado.nome,
            preco: livroSelecionado.preco,
            quantidade: 1
        });
    }

    localStorage.setItem('carrinho', JSON.stringify(carrinho));

    mensagemElemento.textContent =
    'Livro adicionado ao carrinho com sucesso!';
}
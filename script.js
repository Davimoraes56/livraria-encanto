const botoesComprar = document.querySelectorAll('.comprar');

const quantidadeElemento = document.querySelector('#quantidade');

const totalElemento = document.querySelector('#total');

let carrinho = [];

botoesComprar.forEach((botao) => {
    botao.addEventListener('click', () => {
        const nome = botao.dataset.nome;

        const preco = Number(botao.dataset.preco);

        const livro = {
            nome: nome,
            preco: preco
        };

        carrinho.push(livro);

        atualizarCarrinho();
    });
});

function atualizarCarrinho() {
    const quatidade = carrinho.length;

    const total = carrinho.reduce((soma, livro) => {
        return soma + livro.preco;
    }, 0);

    quantidadeElemento.textContent = quatidade;

    totalElemento.textContent = total.toFixed(2);
}

const botoesComprar = document.querySelectorAll('.comprar');

const quantidadeElemento = document.querySelector('#quantidade');

const totalElemento = document.querySelector('#total');

const itensCarrinhoElemento = document.querySelector('#itens-carrinho');

let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

botoesComprar.forEach((botao) => {
  botao.addEventListener('click', () => {
    const nome = botao.dataset.nome;

    const preco = Number(botao.dataset.preco);

    const livroExistente = carrinho.find((livro) => {
      return livro.nome === nome;
    });

    if (livroExistente) {
      livroExistente.quantidade++;
    } else {
      const livro = {
        nome: nome,
        preco: preco,
        quantidade: 1
      };

      carrinho.push(livro);
    }

    atualizarCarrinho();
  });
});

function aumentarQuantidade(nome) {
  const livro = carrinho.find((item) => {
    return item.nome === nome;
  });

  if (livro) {
    livro.quantidade++;
  }

  atualizarCarrinho();
}

function diminuirQuantidade(nome) {
  const livro = carrinho.find((item) => {
    return item.nome === nome;
  });

  if (livro && livro.quantidade > 1) {
    livro.quantidade--;
  }

  atualizarCarrinho();
}

function removerLivro(nome) {
  carrinho = carrinho.filter((livro) => {
    return livro.nome !== nome;
  });

  atualizarCarrinho();
}

function atualizarCarrinho() {
  itensCarrinhoElemento.innerHTML = '';

  if (carrinho.length === 0) {
    itensCarrinhoElemento.innerHTML =
      '<p>Seu carrinho está vazio.</p>';
  }

  carrinho.forEach((livro) => {
    const subtotal = livro.preco * livro.quantidade;

    const item = document.createElement('div');

    item.classList.add('item-carrinho');

    item.innerHTML = `
      <div class="info-item">
        <h3>${livro.nome}</h3>

        <p>Preço: R$ ${livro.preco.toFixed(2)}</p>

        <p>Subtotal: R$ ${subtotal.toFixed(2)}</p>
      </div>

      <div class="controles-item">
        <button onclick="diminuirQuantidade('${livro.nome}')">
          -
        </button>

        <span>${livro.quantidade}</span>

        <button onclick="aumentarQuantidade('${livro.nome}')">
          +
        </button>

        <button
          class="remover-item"
          onclick="removerLivro('${livro.nome}')"
        >
          Remover
        </button>
      </div>
    `;

    itensCarrinhoElemento.appendChild(item);
  });

  const quantidade = carrinho.reduce((soma, livro) => {
    return soma + livro.quantidade;
  }, 0);

  const total = carrinho.reduce((soma, livro) => {
    return soma + livro.preco * livro.quantidade;
  }, 0);

  quantidadeElemento.textContent = quantidade;

  totalElemento.textContent = total.toFixed(2);

  localStorage.setItem('carrinho', JSON.stringify(carrinho));
}

atualizarCarrinho();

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

const campoBusca = document.querySelector('#busca-livros');

const filtroCategoria = document.querySelector(
    '#filtro-categoria'
);

const livros = document.querySelectorAll('.livro');

const mensagemCatalogo = document.querySelector(
 '#mensagem-catalogo'
);

function normalizarTexto(texto) {
    return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g,'');
}

function filtrarLivros() {
    const busca = normalizarTexto(campoBusca.value);

    const categoriaSelecionada = filtroCategoria.value;

    let quantidadeEncontrada = 0;

    livros.forEach(function (livro) {
        const titulo = normalizarTexto(
            livro.dataset.titulo
        );

        const categoria = livro.dataset.categoria;

        const correspondeBusca = titulo.includes(busca);

        const correspondeCategoria = 
        categoriaSelecionada === 'todos' || 
        categoria === categoriaSelecionada;

        const mostrar = 
        correspondeBusca && correspondeCategoria;

        livro.hidden = !mostrar;

        if  (mostrar) {
            quantidadeEncontrada++;
        }
    });

    mensagemCatalogo.hidden = quantidadeEncontrada > 0;
}

campoBusca.addEventListener('input', filtrarLivros);

filtroCategoria.addEventListener(
    'change',
    filtrarLivros
);

const catalogoLivros = document.querySelector(
    '#catalogo-livros'
);

const selectorOrdenacao = document.querySelector(
    '#ordenacao-livros'
);

const listaLivros = Array.from(livros);

function ordenarLivros() {
    const tipoOrdenacao = selectorOrdenacao.value;

    const livrosOrdenados = [...listaLivros];

    if (tipoOrdenacao === 'nome') {
        livrosOrdenados.sort(function (a, b) {
            const nomeA = a.dataset.titulo;
            const nomeB = b.dataset.titulo;

            return nomeA.localeCompare(nomeB);
        });
    }

    if (tipoOrdenacao === 'menor-preco') {
        livrosOrdenados.sort(function (a, b) {
            const precoA = Number(a.dataset.preco);
            const precoB = Number(b.dataset.preco);

            return precoA - precoB;
        });
    }

    if (tipoOrdenacao === 'maior-preco') {
        livrosOrdenados.sort(function (a, b) {
            const precoA = Number(a.dataset.preco);
            const precoB = Number(b.dataset.preco);

            return precoB  - precoA;
        });
    }

    if (tipoOrdenacao === 'original') {
        livrosOrdenados.sort(function (a, b) {
            return listaLivros.indexOf(a) -
             listaLivros.indexOf(b);
        });
    }

    livrosOrdenados.forEach(function (livro) {
        catalogoLivros.appendChild(livro);
    });

    filtrarLivros();
}

selectorOrdenacao.addEventListener(
    'change',
    ordenarLivros
);
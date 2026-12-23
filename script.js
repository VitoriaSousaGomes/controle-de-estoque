const formulario = document.querySelector("form");
const inputNome = document.querySelector("#nome");
const selectCategoria = document.querySelector("#categoria");
const inputQuantidade = document.querySelector("#quantidade-inicial");
const inputPreco = document.querySelector("#preco-unitario");
const inputEstoqueMinimo = document.querySelector("#estoque-minimo");
const listaItens = document.querySelector("#lista-itens");
const mensagemVazia = document.querySelector(".lista-itens p");
const tabelaProdutos = document.querySelector(".lista-itens table");
const inputBusca = document.querySelector("#busca");
const filtroCategoria = document.querySelector("#filtro-categoria");
const totalProdutos = document.querySelector("#total-produtos");
const totalUnidades = document.querySelector("#total-unidades");
const valorTotal = document.querySelector("#valor-total");
const totalEstoqueBaixo = document.querySelector("#total-estoque-baixo");
const formEntrada = document.querySelector(".entrada-estoque");
const produtoEntrada = document.querySelector("#produto");
const quantidadeEntrada = document.querySelector("#quantidade");
const formSaida = document.querySelector(".saida-estoque")
const produtoSaida = document.querySelector("#saida-produto");
const quantidadeSaida = document.querySelector("#saida-quantidade");

let produtos = JSON.parse(localStorage.getItem("produtos")) || [];
let produtosFiltrados = [];
let idEmEdicao = null;

const categoria = {
        alimentacao: "Alimentação",
        limpeza: "Limpeza",
        higiene: "Higiene",
        escritorio: "Escritório",
        outros: "Outros"
    }


formulario.addEventListener("submit", function(event) {
    event.preventDefault();
    
    if (idEmEdicao === null) {
        let novoProduto = {
        id: Date.now(),
        nome: inputNome.value,
        categoria: selectCategoria.value,
        quantidade: Number(inputQuantidade.value),
        precoUnitario: Number(inputPreco.value),
        estoqueMinimo: Number(inputEstoqueMinimo.value)
    }
        produtos.push(novoProduto);
    }else {
        let produtoEditado = produtos.find(function(produto) {
            return produto.id === idEmEdicao;
        })

        produtoEditado.nome = inputNome.value;
        produtoEditado.categoria = selectCategoria.value;
        produtoEditado.quantidade = Number(inputQuantidade.value);
        produtoEditado.precoUnitario = Number(inputPreco.value);
        produtoEditado.estoqueMinimo = Number(inputEstoqueMinimo.value);
    }

    salvarProdutos();
    idEmEdicao = null;
    atualizarSelectProdutos();
    renderizarProdutos(produtos);
    atualizarIndicadores();
    formulario.reset();
})

const formatarMoeda = Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
})


function renderizarProdutos(lista) {

    listaItens.textContent = "";

    if(lista.length === 0) {
        mensagemVazia.hidden = false;
        tabelaProdutos.hidden = true;
    } else {
        mensagemVazia.hidden = true;
        tabelaProdutos.hidden = false;
    }

    lista.forEach(produto => {
        let linha = document.createElement("tr");

        let celulaNome = document.createElement("td");
        celulaNome.textContent = produto.nome;
        linha.appendChild(celulaNome);

        let celulaCategoria= document.createElement("td");
        celulaCategoria.textContent = categoria[produto.categoria];
        linha.appendChild(celulaCategoria);

        let celulaQuantidade = document.createElement("td");
        celulaQuantidade.textContent = produto.quantidade;
        linha.appendChild(celulaQuantidade);

        let celulaPreco = document.createElement("td");
        celulaPreco.textContent = formatarMoeda.format(produto.precoUnitario);
        linha.appendChild(celulaPreco);

        let botoesAcao = document.createElement("td");
        let botaoEditar = document.createElement("button");
        botaoEditar.classList.add("btn-editar");
        botaoEditar.textContent = "Editar";
        let botaoExcluir = document.createElement("button");
        botaoExcluir.classList.add("btn-excluir");
        botaoExcluir.textContent = "Excluir";
        botoesAcao.appendChild(botaoEditar);
        botoesAcao.appendChild(botaoExcluir);

        botaoEditar.dataset.id = produto.id
        botaoExcluir.dataset.id = produto.id

        botaoEditar.addEventListener("click", function() {
            let idProduto = Number(botaoEditar.dataset.id);

            let produtoEncontrado = produtos.find(function(produto) {
                return produto.id === idProduto; 
            })

            inputNome.value = produtoEncontrado.nome;
            selectCategoria.value = produtoEncontrado.categoria;
            inputQuantidade.value = produtoEncontrado.quantidade;
            inputPreco.value = produtoEncontrado.precoUnitario;
            inputEstoqueMinimo.value = produtoEncontrado.estoqueMinimo;

            idEmEdicao = idProduto;
        })

        botaoExcluir.addEventListener("click", function() {
            let idProduto = Number(botaoExcluir.dataset.id);

            produtos = produtos.filter(function(produto) {
                return produto.id != idProduto; 
            }) 

            salvarProdutos();
            renderizarProdutos(produtos);
            atualizarIndicadores();
            atualizarSelectProdutos();
        })

        linha.appendChild(botoesAcao);
        listaItens.appendChild(linha);
    });
};

inputBusca.addEventListener("input", function(){
    aplicarFiltros();
});

filtroCategoria.addEventListener("change", function() {
    aplicarFiltros();
});

function aplicarFiltros() {
    let textoBusca = inputBusca.value.toLowerCase();
    let categoriaSelecionada = filtroCategoria.value;

    produtosFiltrados = produtos.filter(function(produto) {
        return produto.nome.toLowerCase().includes(textoBusca) && (produto.categoria === categoriaSelecionada || categoriaSelecionada === "");
    }) 
    renderizarProdutos(produtosFiltrados);
}

function atualizarIndicadores() {
    let somaUnidades = 0;
    let somaValorEstoque = 0;
    let somaEstoqueBaixo = 0;

    totalProdutos.textContent = produtos.length;

    produtos.forEach(function(produto) {
        somaUnidades += produto.quantidade;
        somaValorEstoque += produto.quantidade * produto.precoUnitario;

        if(produto.quantidade <= produto.estoqueMinimo) {
            somaEstoqueBaixo += 1;
        }
    })

    totalUnidades.textContent = somaUnidades;
    valorTotal.textContent = formatarMoeda.format(somaValorEstoque);
    totalEstoqueBaixo.textContent = somaEstoqueBaixo;
}

function atualizarSelectProdutos() {
    
    while(produtoEntrada.options.length > 1) {
        produtoEntrada.options.remove(produtoEntrada.options.length - 1);
    };

    while(produtoSaida.options.length > 1) {
        produtoSaida.options.remove(produtoSaida.options.length - 1);
    };

    produtos.forEach(function(produto) {
        let opcao = document.createElement("option");
        opcao.value = produto.id;
        opcao.textContent = produto.nome;

        let opcaoSaida = document.createElement("option");
        opcaoSaida.value = produto.id;
        opcaoSaida.textContent = produto.nome;

        produtoEntrada.appendChild(opcao);
        produtoSaida.appendChild(opcaoSaida);
    })
};

formEntrada.addEventListener("submit", function(event) {
    event.preventDefault();

    let valorProdutoEntrada = produtoEntrada.value;
    let qtdEntrada = Number(quantidadeEntrada.value);

    if(qtdEntrada <= 0) {
        return;
    }

    let produtoSelecionado = produtos.find(function(produto) {
            return produto.id === Number(valorProdutoEntrada);
    })

    produtoSelecionado.quantidade += qtdEntrada;

    salvarProdutos();
    renderizarProdutos(produtos);
    atualizarIndicadores();
    formEntrada.reset();
});


formSaida.addEventListener("submit", function(event) {
    event.preventDefault();

    let valorProdutoSaida = produtoSaida.value;
    let qtdSaida = Number(quantidadeSaida.value);

    let produtoSelecionado = produtos.find(function(produto) {
        return produto.id === Number(valorProdutoSaida);
    })

    if(qtdSaida > produtoSelecionado.quantidade) {
        return;
    }

    if(qtdSaida <= 0) {
        return;
    }

    produtoSelecionado.quantidade -= qtdSaida;

    salvarProdutos();
    renderizarProdutos(produtos);
    atualizarIndicadores();
    formSaida.reset();
})


function salvarProdutos() {
    localStorage.setItem("produtos", JSON.stringify(produtos));
}

renderizarProdutos(produtos);
atualizarIndicadores();
atualizarSelectProdutos();



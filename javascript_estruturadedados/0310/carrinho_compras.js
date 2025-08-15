class CarrinhoCompras {
    constructor() {
        this.carrinho = {};
        this.indice = 0;
    }

    adicionarProduto(produto, preco) {
        this.carrinho[this.indice] = { produto, preco };
        this.indice++;
    }

    removerProduto() {
        if (this.indice > 0) {
            delete this.carrinho[this.indice - 1];
            this.indice--;
        }
    }

    totalItens() {
        let total = 0;
        for (let i in this.carrinho) {
            total++;
        }
        return total;
    }

    valorTotal() {
        let total = 0;
        for (let i in this.carrinho) {
            total += this.carrinho[i].preco;
        }
        return total;
    }

    limparCarrinho() {
        this.carrinho = {};
        this.indice = 0;
    }
}

// Exemplo de uso
const carrinho = new CarrinhoCompras();
carrinho.adicionarProduto('Produto 1', 10.0);
carrinho.adicionarProduto('Produto 2', 20.0);
console.log('Total de itens:', carrinho.totalItens()); // Total de itens: 2
console.log('Valor total:', carrinho.valorTotal()); // Valor total: 30.0
carrinho.removerProduto();
console.log('Total de itens após remover:', carrinho.totalItens()); // Total de itens após remover: 1
console.log('Valor total após remover:', carrinho.valorTotal()); // Valor total após remover: 10.0
carrinho.limparCarrinho();
console.log('Total de itens após limpar:', carrinho.totalItens()); // Total de itens após limpar: 0
console.log('Valor total após limpar:', carrinho.valorTotal()); // Valor total após limpar: 0.0
carrinho.adicionarProduto('Produto 3', 15.0);
carrinho.adicionarProduto('Produto 4', 25.0);
console.log('Total de itens após adicionar mais produtos:', carrinho.totalItens()); // Total de itens após adicionar mais produtos: 2
console.log('Valor total após adicionar mais produtos:', carrinho.valorTotal()); // Valor total após adicionar mais produtos: 40.0
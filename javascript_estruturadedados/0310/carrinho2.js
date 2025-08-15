// Definição do carrinho
const carrinho = {
    produtos: {}, // Objeto para armazenar os produtos
    contador: 0, // Contador para rastrear o número de produtos

    // Método para adicionar produto
    adicionarProduto: function(produto, preco) {
        // Adiciona o produto ao carrinho
        this.produtos[this.contador] = { nome: produto, preco: preco };
        this.contador++; // Incrementa o contador
    },

    // Método para remover produto
    removerProduto: function() {
        if (this.contador > 0) {
            this.contador--; // Decrementa o contador
            delete this.produtos[this.contador]; // Remove o último produto
        }
    },

    // Método para exibir total de itens
    totalItens: function() {
        console.log(`Total de itens no carrinho: ${this.contador}`);
        return this.contador;
    },

    // Método para calcular valor total
    valorTotal: function() {
        let total = 0;
        for (let i = 0; i < this.contador; i++) {
            total += this.produtos[i].preco;
        }
        console.log(`Valor total do carrinho: R$ ${total.toFixed(2)}`);
        return total;
    },

    // Método para limpar carrinho
    limparCarrinho: function() {
        this.produtos = {}; // Esvazia o objeto de produtos
        this.contador = 0; // Reseta o contador
        console.log("Carrinho limpo!");
    },

    // Método para exibir o carrinho
    exibirCarrinho: function() {
        console.log("Carrinho de Compras:");
        for (let i = 0; i < this.contador; i++) {
            console.log(`${this.produtos[i].nome}: R$ ${this.produtos[i].preco.toFixed(2)}`);
        }
        this.totalItens();
        this.valorTotal();
    }
};

// Exemplo de uso
carrinho.adicionarProduto("Maçã", 1.50);
carrinho.adicionarProduto("Banana", 0.75);
carrinho.adicionarProduto("Laranja", 2.00);

carrinho.exibirCarrinho();

carrinho.removerProduto();
carrinho.exibirCarrinho();

carrinho.limparCarrinho();
carrinho.exibirCarrinho();

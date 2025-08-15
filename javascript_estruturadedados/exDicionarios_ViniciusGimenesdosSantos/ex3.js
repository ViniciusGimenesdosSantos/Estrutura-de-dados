//objeto para armazenar os produtos
const produtos = {
    101: { nome: "Teclado", preco: 45.0 },
    102: { nome: "Mouse", preco: 75.0 },
    103: { nome: "Monitor", preco: 1200.0 },
    104: { nome: "Cadeira Gamer", preco: 499.99 },
    105: { nome: "Headset", preco: 49.0 }
};

//itera pelos produtos e exibe aqueles com preço acima de R$ 50
console.log("Produtos com preço acima de R$ 50:");
for (const codigo in produtos) {
    const produto = produtos[codigo];
    if (produto.preco > 50) {
        console.log(`Código: ${codigo}, Nome: ${produto.nome}, Preço: R$ ${produto.preco.toFixed(2)}`);
    }
}
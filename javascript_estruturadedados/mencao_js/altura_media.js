var jogadores = parseInt(prompt("Informe o número de jogadores: "));

var soma_alturas = 0;

for(let i=0; i < num_jogadores; i++) {
    var altura = parseFloat(
        prompt("Informe a altura do jogador" + i + ":"));
    
    soma_alturas = soma_alturas + altura;
}

media = soma_alturas / jogadores;
console.log("A média das alturas é: " + media);



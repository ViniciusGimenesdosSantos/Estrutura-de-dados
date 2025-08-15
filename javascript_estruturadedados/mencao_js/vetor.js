let nomes = []; //vetor em javascript

for(let i=0; i < 5; i++) {

    nomes[i] = prompt("Digite o nome da posição " + i);
}

//acessando posições de um vetor
console.log("O nome da posição 0 é " + nomes[0]);
console.log("O nome da posição 1 é " + nomes[1]);
console.log("O nome da posição 2 é " + nomes[2]);
console.log("O nome da posição 3 é " + nomes[3]);
console.log("O nome da posição 4 é " + nomes[4]);
console.log("O nome da posição 5 é " + nomes[5]);

for(let i=0; i < 4; i++) {

    console.log("O nome da posição " + i + " " + nomes[i]);
}
//avançado
nomes.forEach(nome_da_vez => console.log(nome_da_vez) );
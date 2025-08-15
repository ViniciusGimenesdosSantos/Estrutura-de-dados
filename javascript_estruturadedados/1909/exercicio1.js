function somadosPares(array) {
    let soma = 0;

    //percorre o array
    array.forEach(num => {
        //verifica se o número é par
        if (num % 2 ===0) {
            soma += num;
        }
    });

    return soma;
}

//exemplo de uso
let numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9];
console.log(somadosPares(numeros)); 
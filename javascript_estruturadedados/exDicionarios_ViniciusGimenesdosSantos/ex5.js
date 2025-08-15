function contarPalavras(frase) {
    const palavras = frase.toLowerCase().split(/\s+/); //converte para minúsculas e divide por espaços
    const contador = new Map(); //cria um Map para armazenar as contagens

    for (const palavra of palavras) {
        contador.set(palavra, (contador.get(palavra) || 0) + 1);
    }

    return contador; //retornar o Map
}

//exemplo de uso
const frase = "Este é um exemplo. Este exemplo é apenas um teste.";
const resultado = contarPalavras(frase);

//exibe o resultado
console.log("Contagem de palavras:");
for (const [palavra, quantidade] of resultado) {
    console.log(`${palavra}: ${quantidade}`);
}
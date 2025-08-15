function limparValoresNulos(dicionario) {
    for (const chave in dicionario) {
        //verifica se o valor é null ou undefined
        if (dicionario[chave] === null || dicionario[chave] === undefined) {
            delete dicionario[chave]; //remove a chave
        }
    }
    return dicionario; 
}

const exemplo = {
    a: 1,
    b: null,
    c: "texto",
    d: undefined,
    e: 42
};

console.log("Antes:", exemplo);
const resultado = limparValoresNulos(exemplo);
console.log("Depois:", resultado);
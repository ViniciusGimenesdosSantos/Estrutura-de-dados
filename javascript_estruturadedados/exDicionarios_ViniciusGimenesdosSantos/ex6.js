function contarLetras(string) {
    const contador = new Map(); 

    for (const letra of string) {
        contador.set(letra, (contador.get(letra) || 0) + 1);
    }

    return contador; 
}

const texto = "AaBbCcAa";
const resultado = contarLetras(texto);

console.log("Frequência de letras:");
for (const [letra, quantidade] of resultado) {
    console.log(`${letra}: ${quantidade}`);
}
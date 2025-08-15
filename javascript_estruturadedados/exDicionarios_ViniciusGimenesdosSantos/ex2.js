function contarCaracteres(texto) {
    texto = texto.replace(/\s+/g, ""); //remove espaços
    const mapa = new Map(); // Cria um Map

    for (const char of texto) {
        //incrementa a contagem ou inicializar
        mapa.set(char, (mapa.get(char) || 0) + 1);
    }

    //exibe os resultados com for...of
    for (const [char, quantidade] of mapa) {
        console.log(`${char}: ${quantidade}`);
    }

    return mapa; //retorna o Map caso seja necessário
}

// Teste da função
contarCaracteres("exemplo de string");
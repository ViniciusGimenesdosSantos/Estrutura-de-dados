//função para converter um objeto para Map
function objectParaMap(obj) {
    return new Map(Object.entries(obj)); //convertendo o objeto para uma lista de pares [chave, valor] e criando um Map
}

//função para converter um Map para objeto
function mapParaObject(mapa) {
    let obj = {};
    for (const [chave, valor] of mapa) {
        obj[chave] = valor; //adiciona cada par chave-valor ao objeto
    }
    return obj;
}

const objeto = {
    nome: "João",
    idade: 25,
    cidade: "São Paulo"
};

//converte objeto para Map
const mapa = objectParaMap(objeto);
console.log("Objeto convertido para Map:", mapa);

//converte Map de volta para objeto
const objetoConvertidoDeVolta = mapParaObject(mapa);
console.log("Map convertido de volta para Objeto:", objetoConvertidoDeVolta);
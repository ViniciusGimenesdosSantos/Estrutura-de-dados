class meuArray{

    constructor()
    {
        this.itens = {};//usamos um objeto para armazenar os itens do array
        this.tamanho = 0;//mantemos o controle do tamanho do array    
    }

    //adiciona um elemento ao final do array
    adicionar(elemento)
    {
        this.itens[this.tamanho] = elemento;//insere o elemento na posição atual do tamanho
        this.tamanho++;//incrementa o tamanho
    }

    //remove o ultimo elemento do array
    remover()
    {
        if (this.tamanho === 0){
            return undefined;//se o array estiver vazio, não há o que remover
        }

        const ultimoItem = this.itens[this.tamanho - 1];//armazena o ultimo item
        delete this.itens[this.tamanho - 1];//remove o ultimo item do array
        this.tamanho--;//decrementa o tamanho

        return ultimoItem;//retorna o item removido
    }

    //acessa o elemento em um indice especifico
    obterElemento(indice)
    {
        if(indice < 0 || indice >= this.tamanho) {
            return undefined;//se o indice estiver fora de alcance, retorna undefined
        }
        return this.itens[indice];//retorna o item no indice solicitado
    }

    //retorna o tamanho do array
    tamanhoArray()
    {
        return this.tamanho;//retorna o valor do tamanho atual do array
    }

    //remove todos os elementos do array
    limpar()
    {
        this.itens = {};//limpa objeto
        this.tamanho = 0;//reinicializa o tamanho
    }
}

let minha_variavel = new meuArray();

minha_variavel.adicionar(10);
minha_variavel.adicionar(20);
minha_variavel.adicionar(30);

console.log(minha_variavel.obterElemento(1));//saida 20
console.log(minha_variavel.tamanhoArray());//saida 3

console.log(minha_variavel.remover());//saida 30
console.log(minha_variavel.tamanhoArray());//saida2
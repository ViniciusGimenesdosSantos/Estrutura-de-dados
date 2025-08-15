//classe node para representar um nó na árvore binária
class Node {
    constructor(value) {
        this.value = value;//valor do nó
        this.left = null;//referência para o filho da esquerda
        this.right = null;//referência para o filho da direita
    }
}
    //classe BinaryTree para representar a árvore binária
class BinaryTree {
    constructor() {
        this.root = null;//inicialmente, a árvore está vazia, então a raiz é nula
    }

    //método para inserir um valor na árvore
    insert(value) {
        const newNode = new Node(value);//cria um novo nó
        if (this.root === null) {
            //se a árvore estiver vazia, então o novo nó será a raiz da árvore
            this.root = newNode;
        } else {
            //caso contrário, insere o nó na posição correta
            this._insertNode(this.root, newNode);
        }
    }

    //método auxiliar para encontrar a posição correta para inserir o nó
    _insertNode(node, newNode) {
        if (newNode.value < node.value) {
            //se o valor do novo nó for menor que o valor do nó atual, vá oara a subárvore esquerda
            if (node.left === null) {
                //se a posição estiver vazia, insira o novo nó aqui
                node.left = newNode;
            } else {
                //caso contrário, chama o método recursivamente na subárvore esquerda
                this._insertNode(node.left, newNode);
            }
        }else {
            //se o valor do novo nó for maior ou igual ao valor do nó atual, vá para a subárvore direita
            if (node.right === null) {
                //se a posição estiver vazia, insira o novo nó aqui
                node.right = newNode;
            } else {
                //caso contrário, chama o método recursivamente na subárvore direita
                this._insertNode(node.right, newNode);
            }
        }
    }

    //percurso em-ordem: visita a subárvore esquerda, o nó atual e a subárvore direita
    inOrder(node = this.root) {
        if (node !== null) {
            this.inOrder(node.left);//visita a subárvore esquerda
            console.log(node.value);//visita o nó atual
            this.inOrder(node.right);//visita a subárvore direita
        }
    }

    //percurso pré-ordem: visita o nó atual, a subárvore esquerda e a subárvore direita
    preOrder(node = this.root) {
        if (node !== null) {
            console.log(node.value);//visita o nó atual
            this.preOrder(node.left);//visita a subárvore esquerda
            this.preOrder(node.right);//visita a subárvore direita
        }
    }

    //percurso pós-ordem: visita a subárvore esquerda, a subárvore direita e o nó atual
    postOrder(node = this.root) {
        if (node !== null) {
            this.postOrder(node.left);//visita a subárvore esquerda
            this.postOrder(node.right);//visita a subárvore direita
            console.log(node.value);//visita o nó atual
        }
    }

    //método para buscar um elemento na árvore
    search(value) {
        return this._searchNode(this.root, value);
    }

    //método auxiliar para buscar um elemento na árvore
    _searchNode(node, value) {
        if (node === null) {
            //se o nó atual é null, o valor não está na árvore
            return false;
        }
        if (value === node.value) {
            //se o valor é encontrado, retorne true
            return true;
        }else if (value < node.value) {
            //se o valor é menor que o valor do nó atual, vá para a subárvore esquerda
            return this._searchNode(node.left, value);
    } else {
        //se o valor é maior que o valor do nó atual, vá para a subárvore direita
        return this._searchNode(node.right, value);
    }
  }

  //método auxiliar para remover um nó recursivamente
  _removeNode(node, value) {
    if (node === null) {
        return null;//se o nó é null, não há nada para remover
    }

    if (value < node.value) {
        //se o valor a ser removido é menor, continua na subárvore equerda
        node.left = this._removeNode(node.left, value);
        return node;
    }else if (value > node.value) {
        //se o valor a ser removido é maior, continua na subárvore direita
        node.right = this._removeNode(node.right, value);
        return node;
  }else {
    //se o valor é igual ao nó atual, este é o nó a ser removido
    //caso1: nó sem filhos (nó folha)
    if (node.left === null && node.right === null) {
        node = null;//remove o nó ao definir como null
        return node;
    }

    //caso2: nó com apenas um filho
    if (node.left === null) {
        node = node.right;
        return node;
  }else if (node.right === null) {
    node = node.left;
    return node;
  }

    //caso3: nó com dois filhos
    //encontra o nó com o menor valor na subárvore direita
    const aux = this._findMinNode(node.right);
    node.value = aux.value;//substitui o valor do nó atual pelo valor mínimo encontrado
    node.right = this._removeNode(node.right, aux.value);//remove o nó duplicado da subárvore direita
    return node;
 }
}
}

//exemplo de uso da árvore binária
const tree = new BinaryTree();
tree.insert(15);
tree.insert(10);
tree.insert(20);
tree.insert(8);
tree.insert(12);
tree.insert(18);
tree.insert(25);

console.log('Percurso em-ordem');
tree.inOrder();

console.log('buscar valor 18: ');
console.log(tree.search(18) ? 'Valor encontrado' : 'Valor não encontrado');

console.log('remover valor 10: ');
tree.remove(10);
tree.inOrder();

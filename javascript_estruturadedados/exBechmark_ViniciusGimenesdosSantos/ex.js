// Gerador de números aleatórios
function gerarNumerosAleatorios(quantidade, max = 100000) {
    return Array.from({ length: quantidade }, () => Math.floor(Math.random() * max));
}

// Função para medir tempo de execução
function medirTempo(tarefa, descricao) {
    console.time(descricao);
    tarefa();
    console.timeEnd(descricao);
}

// Estruturas de Dados
class Queue {
    constructor() {
        this.items = [];
    }
    enqueue(element) {
        this.items.push(element);
    }
    dequeue() {
        return this.items.shift();
    }
}

class Stack {
    constructor() {
        this.items = [];
    }
    push(element) {
        this.items.push(element);
    }
    pop() {
        return this.items.pop();
    }
}

class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
        this.prev = null; // Para lista duplamente encadeada
    }
}

class LinkedList {
    constructor() {
        this.head = null;
    }
    append(value) {
        const newNode = new Node(value);
        if (!this.head) {
            this.head = newNode;
        } else {
            let current = this.head;
            while (current.next) {
                current = current.next;
            }
            current.next = newNode;
        }
    }
    remove(value) {
        if (!this.head) return;
        if (this.head.value === value) {
            this.head = this.head.next;
            return;
        }
        let current = this.head;
        while (current.next && current.next.value !== value) {
            current = current.next;
        }
        if (current.next) {
            current.next = current.next.next;
        }
    }
}

class DoublyLinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
    }
    append(value) {
        const newNode = new Node(value);
        if (!this.head) {
            this.head = newNode;
            this.tail = newNode;
        } else {
            this.tail.next = newNode;
            newNode.prev = this.tail;
            this.tail = newNode;
        }
    }
    remove(value) {
        if (!this.head) return;
        if (this.head.value === value) {
            this.head = this.head.next;
            if (this.head) this.head.prev = null;
            return;
        }
        let current = this.head;
        while (current && current.value !== value) {
            current = current.next;
        }
        if (current) {
            if (current.next) current.next.prev = current.prev;
            if (current.prev) current.prev.next = current.next;
        }
    }
}

// Implementação básica para árvore binária e grafo 
class BinaryTree {
    constructor() {
        this.root = null;
    }
    insert(value) {
        const newNode = new Node(value);
        if (!this.root) {
            this.root = newNode;
        } else {
            this._insertNode(this.root, newNode);
        }
    }
    _insertNode(node, newNode) {
        if (newNode.value < node.value) {
            if (!node.left) {
                node.left = newNode;
            } else {
                this._insertNode(node.left, newNode);
            }
        } else {
            if (!node.right) {
                node.right = newNode;
            } else {
                this._insertNode(node.right, newNode);
            }
        }
    }
}

class Graph {
    constructor() {
        this.adjacencia = {};
    }
    adicionarVertice(vertice) {
        if (!this.adjacencia[vertice]) {
            this.adjacencia[vertice] = [];
        }
    }
    adicionarAresta(vertice1, vertice2) {
        if (!this.adjacencia[vertice1]) {
            this.adicionarVertice(vertice1);
        }
        if (!this.adjacencia[vertice2]) {
            this.adicionarVertice(vertice2);
        }
        this.adjacencia[vertice1].push(vertice2);
        this.adjacencia[vertice2].push(vertice1);
    }
}

// Função principal de benchmark
function benchmark() {
    const elementos = gerarNumerosAleatorios(10000);

    // Array
    const array = [];
    medirTempo(() => {
        elementos.forEach(el => array.push(el));
    }, "Inserção no Array");

    medirTempo(() => {
        array.forEach(el => el);
    }, "Listagem no Array");

    medirTempo(() => {
        while (array.length) array.pop();
    }, "Remoção no Array");

    // Pilha
    const stack = new Stack();
    medirTempo(() => {
        elementos.forEach(el => stack.push(el));
    }, "Inserção na Pilha");

    medirTempo(() => {
        while (stack.items.length) stack.pop();
    }, "Remoção na Pilha");

    // Fila
    const queue = new Queue();
    medirTempo(() => {
        elementos.forEach(el => queue.enqueue(el));
    }, "Inserção na Fila");

    medirTempo(() => {
        while (queue.items.length) queue.dequeue();
    }, "Remoção na Fila");

    // Lista Encadeada
    const linkedList = new LinkedList();
    medirTempo(() => {
        elementos.forEach(el => linkedList.append(el));
    }, "Inserção na Lista Encadeada");

    // Lista Duplamente Encadeada
    const doublyLinkedList = new DoublyLinkedList();
    medirTempo(() => {
        elementos.forEach(el => doublyLinkedList.append(el));
    }, "Inserção na Lista Duplamente Encadeada");

    // Árvore Binária
    const binaryTree = new BinaryTree();
    medirTempo(() => {
        elementos.forEach(el => binaryTree.insert(el));
    }, "Inserção na Árvore Binária");

    // Grafo
    const graph = new Graph();
    medirTempo(() => {
        elementos.forEach(el => graph.adicionarVertice(el));
    }, "Inserção nos Vértices do Grafo");
}

// Executar Benchmark
benchmark();

/*Inserção no Array: 0.296ms
Listagem no Array: 0.204ms
Remoção no Array: 0.26ms
Inserção na Pilha: 0.341ms
Remoção na Pilha: 0.396ms
Inserção na Fila: 0.591ms
Remoção na Fila: 2.076ms
Inserção na Lista Encadeada: 142.363ms
Inserção na Lista Duplamente Encadeada: 1.327ms
Inserção na Árvore Binária: 3.981ms
Inserção nos Vértices do Grafo: 3.615ms*/
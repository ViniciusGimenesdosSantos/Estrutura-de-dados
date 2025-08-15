class Node {
    constructor(value) {
        this.value = value;
        this.next = null;// proximo nó
        this.prev = null;//nó anterior
    }
}

class DoublyLinkedList {
    constructor() {
        this.head = null;//primeiro nó (cabeça)
        this.tail=null;//ultimo nó (cauda)
        this.length = 0;//tamanho da lista
    }

    //adiciona um novo nó no final da lista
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
        this.length++;
    }

    //adiciona um novo nó no inicio da lista
    prepend(value) {
        const newNode = new Node(value);
        if (!this.head) {
            this.head = newNode;
            this.tail = newNode;
        } else {
            this.head.prev = newNode;
            newNode.next = this.head;
            this.head = newNode;
        }
        this.length++;
    }

    //remove o nó do final da lista
    removeLast(){
        if(!this.head) return null;

        const removedNode = this.tail;
        if (this.head === this.tail) {
            this.head = null;
            this.tail = null;
        } else {
            this.tail=this.tail.prev;
            this.tail.next=null;
    }

    this.length--;
    return removedNode.value
}

//remove o nó do inicio da lista
removeFirst(){
    if(!this.head) return null;

    const removedNode = this.head;
    if (this.head === this.tail) {
        this.head = null;
        this.tail = null;
    } else {
        this.head=this.head.next;
        this.head.prev=null;
    }

    this.length--;
    return removedNode.value
}

//percorre a lista do inicio ao fim
traverse(){
    let current = this.head;
    while(current){
        console.log(current.value);
        current=current.next;
    }
}

//percure a lista do fim ao inicio
traversereverse(){
    let current = this.tail;
    while(current){
        console.log(current.value);
        current=current.prev;
    }
}
}

const list = new DoublyLinkedList();
list.append(10);
list.append(20);
list.append(30);

console.log("percorrendo do inicio ao fim:")
list.traverse();

list.prepend(5);

console.log("percorrendo do inicio ao fim após adição no início:");
list.traverse();

list.removeLast();
console.log("percorrendo do inicio ao fim após remoção do final:");
list.traverse();

list.removeFirst();
console.log("percorrendo do inicio ao fim após remoção do início:");
list.traverse();

console.log("percorrendo do fim ao inicio:");
list.traversereverse();
class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

class LinkedList {
    constructor() {
        this.head = null;
    }

    insertAtBeginning(value) {
        let newNode = new Node(value);
        newNode.next = this.head;
        this.head = newNode;
    }

    insertAtEnd(value) {
        let newNode = new Node(value);
        let currentNode = this.head;
        while(currentNode.next !== null){
            currentNode = currentNode.next;
        }
        currentNode.next = newNode;
    }

    removeByValue(value) {
        if (this.head === null) {
            return;
        }

        //se o nó a ser removido é o primeiro
        if (this.head.value === value) {
            this.head = this.head.next;
            return;
        }

        let current = this.head;
        while (current.next !==null && current.next.value !== value) {
            current = current.next;
        }

        if (current.next !== null) {
            current.next = current.next.next;
        }
     }

     find(value) {
         let current = this.head;
         while (current !== null) {
             if (current.value === value) {
                 return current;
             }
             current = current.next;
         }
         return null; //retorna null se o valor não for encontrado
     }

     printList() {
            let current = this.head;
            let list = '';
            while (current !== null) {
                list += current.value + ' -> ';
                current = current.next;
     }
     console.log(list + 'null');
    }

    buscarList(value) {
        let current = this.head;
        while (current !== null) {
            if (current.value === value) {
                console.log("true");
                return true;
            }
            current = current.next;
        }
        console.log("false")
        return false;
    }
}

let list = new LinkedList();

    //inserindo no início
    list.insertAtBeginning(3);
    list.insertAtBeginning(2);
    list.insertAtBeginning(1);

    //inserindo no final
    list.insertAtEnd(4);
    list.insertAtEnd(5);
    list.insertAtEnd(6);
    list.printList(); //1 -> 2 -> 3 -> 4 -> 5 -> 6 -> null

    list.removeByValue(3);
    list.printList(); //1 -> 2 -> 4-> 5 -> 6 -> null
    list.buscarList(4); //true
    list.buscarList(7); //false
    
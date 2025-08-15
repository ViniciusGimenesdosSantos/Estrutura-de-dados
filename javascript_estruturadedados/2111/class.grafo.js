class Grafo {
    constructor() {
        // Estrutura para armazenar os vértices e suas conexões
        this.adjacencia = {};
    }

    adicionarVertice(vertice) {
        // Adiciona um vértice ao grafo
        if (!this.adjacencia[vertice]) {
            this.adjacencia[vertice] = [];
        }
    }

    adicionarAresta(vertice1, vertice2, peso = 1) {
        // Adiciona uma aresta ponderada entre dois vértices
        if (!this.adjacencia[vertice1]) {
            this.adicionarVertice(vertice1);
        }
        if (!this.adjacencia[vertice2]) {
            this.adicionarVertice(vertice2);
        }
        this.adjacencia[vertice1].push({ vertice: vertice2, peso });
        this.adjacencia[vertice2].push({ vertice: vertice1, peso });
    }

    removerAresta(vertice1, vertice2) {
        this.adjacencia[vertice1] = this.adjacencia[vertice1].filter(v => v.vertice !== vertice2);
        this.adjacencia[vertice2] = this.adjacencia[vertice2].filter(v => v.vertice !== vertice1);
    }

    removerVertice(vertice) {
        while (this.adjacencia[vertice] && this.adjacencia[vertice].length > 0) {
            const verticeAdjacente = this.adjacencia[vertice].pop().vertice;
            this.removerAresta(vertice, verticeAdjacente);
        }
        delete this.adjacencia[vertice];
    }

    imprimirGrafo() {
        for (let vertice in this.adjacencia) {
            const arestas = this.adjacencia[vertice]
                .map(v => `${v.vertice}(${v.peso})`)
                .join(', ');
            console.log(`${vertice}: ${arestas}`);
        }
    }

    // Implementação da Busca em Largura (BFS)
    bfs(inicio) {
        const visitados = new Set();
        const fila = [inicio];
        const ordem = [];

        while (fila.length > 0) {
            const vertice = fila.shift();
            if (!visitados.has(vertice)) {
                visitados.add(vertice);
                ordem.push(vertice);
                for (let vizinho of this.adjacencia[vertice]) {
                    if (!visitados.has(vizinho.vertice)) {
                        fila.push(vizinho.vertice);
                    }
                }
            }
        }
        return ordem;
    }

    // Implementação do menor caminho
    menorCaminho(origem, destino) {
        const distancias = {};
        const visitados = new Set();
        const anteriores = {};
        const fila = [];

        // Inicialização das distâncias
        for (let vertice in this.adjacencia) {
            distancias[vertice] = Infinity;
            anteriores[vertice] = null;
        }
        distancias[origem] = 0;
        fila.push({ vertice: origem, distancia: 0 });

        while (fila.length > 0) {
            // Pega o vértice com menor distância
            fila.sort((a, b) => a.distancia - b.distancia);
            const { vertice } = fila.shift();

            if (visitados.has(vertice)) continue;
            visitados.add(vertice);

            for (let vizinho of this.adjacencia[vertice]) {
                const novaDistancia = distancias[vertice] + vizinho.peso;

                if (novaDistancia < distancias[vizinho.vertice]) {
                    distancias[vizinho.vertice] = novaDistancia;
                    anteriores[vizinho.vertice] = vertice;
                    fila.push({ vertice: vizinho.vertice, distancia: novaDistancia });
                }
            }
        }

        // Reconstrução do caminho
        const caminho = [];
        let atual = destino;

        while (atual) {
            caminho.unshift(atual);
            atual = anteriores[atual];
        }

        return { caminho, distancia: distancias[destino] };
    }
}

// Exemplo de uso
const grafo = new Grafo();
grafo.adicionarVertice('A');
grafo.adicionarAresta('A', 'B');
grafo.adicionarAresta('A', 'C');
grafo.adicionarAresta('B', 'D');
grafo.imprimirGrafo();

// Ex1
console.log('Exemplo 1');
const grafo2 = new Grafo();
grafo2.adicionarVertice('1');
grafo2.adicionarVertice('2');
grafo2.adicionarVertice('3');
grafo2.adicionarVertice('4');
grafo2.adicionarAresta('1', '2');
grafo2.adicionarAresta('1', '3');
grafo2.adicionarAresta('2', '4');
grafo2.imprimirGrafo();
grafo2.removerVertice('2');
console.log('Após remover o vértice "2":');
grafo2.imprimirGrafo();

// Ex2 BFS e menor caminho com pesos
const grafo3 = new Grafo();
grafo3.adicionarAresta('A', 'B', 4);
grafo3.adicionarAresta('A', 'C', 2);
grafo3.adicionarAresta('B', 'C', 5);
grafo3.adicionarAresta('B', 'D', 10);
grafo3.adicionarAresta('C', 'D', 3);
grafo3.adicionarAresta('D', 'E', 1);

console.log("Grafo Ponderado:");
grafo3.imprimirGrafo();

console.log("Busca em largura (BFS) a partir de 'A':");
console.log(grafo3.bfs('A'));

console.log("Menor caminho de 'A' para 'E':");
const { caminho, distancia } = grafo3.menorCaminho('A', 'E');
console.log(`Caminho: ${caminho.join(' -> ')}`);
console.log(`Distância total: ${distancia}`);

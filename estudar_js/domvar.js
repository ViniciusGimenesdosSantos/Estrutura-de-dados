// Exercício: Manipulação do DOM e uso de variáveis
// Objetivo: Criar um botão que, ao ser clicado, altera o texto de um parágrafo.

// Passo 1: Selecionar os elementos do DOM
const button = document.createElement('button');
const paragraph = document.createElement('p');

// Passo 2: Definir o texto inicial dos elementos
button.textContent = 'Clique aqui';
paragraph.textContent = 'Texto original';

// Passo 3: Adicionar os elementos ao corpo do documento
document.body.appendChild(button);
document.body.appendChild(paragraph);

// Passo 4: Criar uma função que altera o texto do parágrafo
function changeText() {
    paragraph.textContent = 'Texto alterado!';
}

// Passo 5: Adicionar um evento de clique ao botão que chama a função changeText
button.addEventListener('click', changeText);
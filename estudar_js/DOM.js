// Seleciona um elemento pelo ID e altera seu conteúdo
document.getElementById('example').innerText = 'Texto alterado pelo JavaScript';

// Cria um novo elemento <p> e adiciona ao corpo do documento
const newParagraph = document.createElement('p');
newParagraph.innerText = 'Este é um novo parágrafo criado e adicionado ao DOM.';
document.body.appendChild(newParagraph);

// Adiciona um evento de clique a um botão
document.getElementById('myButton').addEventListener('click', function() {
    alert('Botão clicado!');
});

// Modifica o estilo de um elemento
document.getElementById('example').style.color = 'blue';

// Seleciona todos os elementos <li> e altera seu texto
const listItems = document.querySelectorAll('li');
listItems.forEach((item, index) => {
    item.innerText = `Item ${index + 1} modificado`;
});

// Remove um elemento do DOM
const elementToRemove = document.getElementById('removeMe');
if (elementToRemove) {
    elementToRemove.parentNode.removeChild(elementToRemove);
}

// Adiciona uma nova classe a um elemento
document.getElementById('example').classList.add('newClass');

// Alterna uma classe em um elemento ao clicar em um botão
document.getElementById('toggleButton').addEventListener('click', function() {
    document.getElementById('example').classList.toggle('toggledClass');
});
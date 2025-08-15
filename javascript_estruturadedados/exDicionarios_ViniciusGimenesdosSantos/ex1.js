//armazenar alunos
let alunos = {
    101: "João Silva",
    102: "Maria Oliveira",
    103: "Carlos Pereira"
};

//itera pelas chaves (números de matrícula) e exibe os nomes
console.log("Lista de alunos:");
for (let matricula in alunos) {
    console.log(`Matrícula: ${matricula}, Nome: ${alunos[matricula]}`);
}
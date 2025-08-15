console.log("Vamos calcular sua menção");

var nota_um = parseFloat(prompt("Digite a primeira nota: "))
var nota_dois = parseFloat(prompt("Digite a segunda nota: "))

media = (nota_um + nota_dois) / 2;

console.log("Sua média é: " + media);

if (media >= 8.5) {
    console.log("Sua menção é A");
} else {

    if (media >= 7.5 && media < 8.5) {
        console.log("Sua menção é B");
    } else {

        if (media >= 6 && media < 7.5) {
            console.log("Sua menção é C");
        }
    }
}
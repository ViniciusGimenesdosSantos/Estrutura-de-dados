//função somar
function somar() {
    let val1 = document.getElementById("v1").value;
    let val2 = document.getElementById("v2").value;
    let soma = parseInt(val1) + parseInt(val2);
    document.getElementById("resultado").innerText = soma;
    console.log("soma = " + val1 + "+" + val2);
    console.log("soma = " + soma);
    
}

//função subtrair
function subtrair() {
    let val1 = document.getElementById("v1").value;
    let val2 = document.getElementById("v2").value;
    let subtrair = parseInt(val1) - parseInt(val2);
    document.getElementById("resultado").innerText = subtrair;
    console.log("subtrair = " + val1 + "-" + val2);
    console.log("subtrair = " + subtrair);

}

//função multiplicar
function multiplicar() {
    let val1 = document.getElementById("v1").value;
    let val2 = document.getElementById("v2").value;
    let multiplicar = parseInt(val1) * parseInt(val2);
    document.getElementById("resultado").innerText = multiplicar;
    console.log("multiplicar = " + val1 + "*" + val2);
    console.log("multiplicar = " + multiplicar);
    
}

//função dividir
function dividir() {
    let val1 = parseInt(document.getElementById("v1").value);
    let val2 = parseInt(document.getElementById("v2").value);
    let dividir = 0;
    if (val2 == 0) {
        alert ("divisão por zero não é possível");
        document.getElementById("v2").value = "";
        document.getElementById("v2").focus;
    } else {
        dividir = val1 / val2;
        document.getElementById("resultado").innerText = dividir;
    }
    console.log("dividir = " + val1 + "/" + val2);
    console.log("dividir = " + dividir);
  
}
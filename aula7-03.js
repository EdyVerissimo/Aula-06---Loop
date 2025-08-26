const digite = require("readline-sync")

let  somaTotalPositivos = 0;

do {
    let numero = digite.questionInt("digite um numero ? (o numero 0 interrompe)");

    if (numero > 0) {
        somaTotalPositivos += numero;
    }
    else if (numero == 0) {
        break;
    }
} while (true);
console.log("A soma total do numeros positivos é: " +somaTotalPositivos);

const digite  = require("readline-sync")
let totalPares = 0, totalImpares =0


for (let contador = 1; contador <=10 ; contador++) {
    let numero = digite.questionInt("Digite o numero "+ contador +": ")
if (numero % 2 === 0) {

    totalPares++

}
else {
    totalImpares++

    }
}
console.log("Total de numeros pares : " + totalPares)
console.log("total de numeros imapares : " + totalImpares)

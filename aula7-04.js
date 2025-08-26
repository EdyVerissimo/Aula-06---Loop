const digite = require("readline-sync")

let array = [1,2,3,4,5,6,7,8,9,10]

let numero = digite.questionInt("Digite o número que deseja encontrar: ")

let encontrado = false

for (let i = 0; i < array.length; i++) {
    if (array[i] === numero) {
        console.log("O número " + numero + " está localizado na posição: " + i)
        encontrado = true
        break
    }
}

if (!encontrado) {
    console.log("O número " + numero + " não foi encontrado!")
}
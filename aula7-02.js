const digite = require("readline-sync")
let totalMenores21 = 0, totalMaiores50 = 0


while (true) {
    let idade = digite.questionInt("Digite a idade: (numero negativo interrompe");
    if (idade < 0) {
        break;
    } 
    else if (idade < 21) {
        totalMenores21++;
    } 
    else if (idade > 50) {
        totalMaiores50++;
    }
}
console.log("Total de pessoas com menos de 21 anos: " + totalMenores21);
console.log("Total de pessoas com mais de 50 anos: " + totalMaiores50); 
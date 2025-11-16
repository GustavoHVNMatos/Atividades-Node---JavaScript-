let lerValor = require('readline-sync');
let valor = Number(lerValor.question('Digite um valor: '));

if (valor > 0) {
    console.log('O valor é positivo');
} else if (valor < 0) {
    console.log('O valor é negativo');
} else {
    console.log('O valor é zero');
}
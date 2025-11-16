let lerValor = require('readline-sync');
let temperatura = Number(lerValor.question('Digite a temperatura e Celsius: '));

let fahrenheit = (temperatura * 1.8) + 32;
console.log('A temperatura em Fahrenheit é: ' + fahrenheit);
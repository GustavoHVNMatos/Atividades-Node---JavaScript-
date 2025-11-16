let lerValor = require('readline-sync');
let base = Number(lerValor.question('Digite a base do retângulo: '));
let altura = Number(lerValor.question('Digite a altura do retângulo: '));

let area = base * altura;
console.log('A área do retângulo é: ' + area);
let perimetro = (base * 2) + (altura * 2);
console.log('O perímetro do retângulo é: ' + perimetro);
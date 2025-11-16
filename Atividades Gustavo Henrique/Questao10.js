let lerValor = require('readline-sync');
let segundos = Number(lerValor.question('Digite quantos segundos quer converter: '));

let minutos = segundos / 60;
console.log('O valor em minutos é: ' + minutos);

let horas = segundos / 3600;
console.log('O valor em horas é: ' + horas);
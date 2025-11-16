let lerValor = require('readline-sync');
let fatorial = Number(lerValor.question('Digite um valor: '));

let i = 1;
let fat = 1;
while (i <= fatorial) {
    fat = fat * i;
    i++;
}
console.log('O fatorial de ' + fatorial + ' é: ' + fat);
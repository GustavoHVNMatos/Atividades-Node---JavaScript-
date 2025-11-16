let lerValor = require('readline-sync');
let valor = Number(lerValor.question('Digite um valor: '));

let i = 1;
let soma = 0;
while (i <= valor){
    soma = soma + i;
    i++;
}
console.log('A soma dos números de 1 até ' + valor + ' é: ' + soma);
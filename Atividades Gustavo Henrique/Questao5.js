let lerValor = require('readline-sync');
let valor = Number(lerValor.question('Digite um valor: '));

console.log('Os números pares são: ');
let i = 0;
while (i <= valor){
    if (i % 2 == 0){
        console.log(i);
    }
    i++;
}
let lerValor = require('readline-sync');
let palavra = lerValor.question('Digite uma palavra: ');

let vogais = 0;
let i = 0;
while (i <= palavra.length) {
    if (palavra[i] == 'a' || palavra[i] == 'e' || palavra[i] == 'i' || palavra[i] == 'o' || palavra[i] == 'u') {
        vogais++;
    }
    i++;
}
console.log('A palavra ' + palavra + ' possui ' +  vogais + ' vogais');
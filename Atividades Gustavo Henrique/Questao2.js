let lerValor = require('readline-sync');
let nota = Number(lerValor.question('Digite primeira nota do aluno: '));
let nota2 = Number(lerValor.question('Digite segunda nota do aluno: '));
let nota3 = Number(lerValor.question('Digite terceira nota do aluno: '));

let media = ((Nota *2) + (Nota2 *3) + (Nota3 * 5)) / 10;
console.log('A média ponderada do aluno é: ' + media);
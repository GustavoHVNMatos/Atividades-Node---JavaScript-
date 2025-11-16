let lerValor = require('readline-sync');
let login = (lerValor.question('Digite seu usuario: '));
let senha = Number(lerValor.question('Digite sua senha: '));

if (login == 'admin' && senha == 1234) {
    console.log('Login efetuado com sucesso');
} else {
    console.log('usuario ou senha inválidos');
}
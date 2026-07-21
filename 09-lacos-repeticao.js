// 1 - Exemplo correto do For
for (let i = 0; i < 5; i++) {
    console.log("Contagem: " + i);
}

// 2 - Exemplo da Tabuada do 9 (Corrigido)
let numero = 9;

for (let i = 1; i <= 10; i++) {
    console.log(`${numero} x ${i} = ${numero * i}`);
}

// 3 - Desafio: Tabuada do 7 de 10 até 1
// Dica: Inicializamos em 10, a condição é i >= 1 e o operador é --
let tabuadaSete = 7;

for (let i = 10; i >= 1; i--) {
    console.log(`${tabuadaSete} x ${i} = ${tabuadaSete * i}`);
}

// 4 - Exemplo do While (Corrigido)
let contador = 0;
while (contador < 5) {
    console.log("While executando: " + contador);
    contador++; // Importante: sempre atualizar a variável para não criar loop infinito
}

do {
    // código a ser executado
} while (condição)


// 1 - criando a variável de controle
let numero = 1

do {
    console.log(numero)

    // 2 - atualizando a variavel de controle
    numero++
} while (numero <= 10) // (o trecho final da condição está cortado como "numero )")

// exemplo com menu de opções
let opcao

do{
    console.log("1 - Ver saldo")
    console.log("2 - Sair")

    opcao = 2
} while(opcao !== 2)
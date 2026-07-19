
// uma função é um bloco de código reutilizável
// executa uma tarefa especifica
// funções são chamadas/invocadas 

/*

function nomeDaFuncao(){
  // código da função  
}

*/

function multiplicar(a, b){
    // Verifica se os valores foram informados
    if (a === undefined){
        document.body.innerHTML = "Por favor, digite o valor do número A"
        return // Corrigido de 'ret' para 'return'
    }

    if(b === undefined){
        document.body.innerHTML = "Por favor, digite o valor do número B"
        return
    }

    // Validação de tipo
    if(typeof a !== "number"){
        document.body.innerHTML = "O valor de A precisa ser um número"
        return
    }
    
    if(typeof b !== "number"){
        document.body.innerHTML = "O valor de B precisa ser um número"
        return
    }

    // Validação de NaN
    if(Number.isNaN(a)){
        document.body.innerHTML = "Número inválido"
        return
    }

    if(Number.isNaN(b)){ // Corrigido de 'a' para 'b'
        document.body.innerHTML = "Número inválido"
        return
    }

    // Usando crases (template literals) para interpolar variáveis
    document.body.innerHTML = `O resultado da multiplicação entre ${a} e ${b} é igual a ${a * b}`
}
     
// multiplicar(a = 5, b = 2) // 5 * 2 = 10
// multiplicar (5, 2) // 5* 2 =10
//multiplicar("Olá", "João")// 5 * 2 = 10
// multiplicar(a = 8, b = 7)// 5 * 2 = 10// 
// //Declarações e variáveis
// //var, let e const

// var nome = "Fiap";
// console.log(nome);

// var nome = "Teste";
// console.log(nome);

// if (true) {
//     let apelido = "Fiapinho";
//     console.log(apelido);
// }
 
// const taxaJuros = 0.05;
// console.log(taxaJuros);
// // taxaJuros = 1.5

// var exemplo = "ola-dev-var";
// console.log(typeof exemplo);
// let exemplo1 = "ola-dev-let"
// console.log(exemplo1);

// const exemplo2 = "ola-dev-const";
// console.log(exemplo2);

// let exemplo3 = 10;
// console.log(typeof exemplo3);

// let exemplo4 = true;
// console.log(typeof exemplo4);

// let exemplo5 = {nome1: "teste"};
// console.log(typeof exemplo5);

// let exemplo6 = ["Java", "C#", "PHP"];
// console.log(exemplo6);

// //valor undefined

// let exemplo7;
// console.log(exemplo7);

// //valor vazio 
// let exemplo8 = null;
// console.log(exemplo8);

// // OPERADORES ARITMÉTICOS   

// const valor1 = 10;
// const valor2 = 20;

// console.log(valor1 + valor2);
// console.log(valor1 - valor2);
// console.log(valor1 * valor2);
// console.log(valor1 / valor2);

// // OPERADORES LÓGICOS
// // == comparação
// // === valor e tipo(estritamente igual)
// // && = E
// // || = OU

// console.log(valor1 < valor2);
// console.log(valor1 > 10 && valor2  < 10);
// console.log(valor2 <  100 || valor1 > 10);
// console.log(valor1 == valor2);
// console.log(valor2 === valor1);

// // exercício 1

// const p = 150; 

// const v = 0.10;

// const precoFinal = p - p * v;
// console.log("O preço final com desconto é", precoFinal)

// // exercício 2 

// const a = 20;
// const b = 10;
// console.log("O resultado é: ", a == 20 && b >= 10);

// // exercício 3
// const login = true;
// const token = true;
// if(login == true && token == true){
//     console.log("Transação realizada")
// }



//Estrutura Condicional

//if 

if(true){
    console.log("verdadeiro")
}

let nome = "fiap";

if (nome == "fiap"){
    console.log("Nome Correto")
}

// if/else

if(nome == "f                                   iap"){
    console.log("Usuário correto")
}else{
    console.log("Usuário incorreto")
}

// if encadeado/ aninhado

let idade = 17;

if(idade <= 13){
    console.log("É uma criança")
}else if (idade > 13 && idade < 18){
    console.log("É um adolescente")
}else if (idade > 18 && idade < 60){
    console.log("É um adulto")
}else{
    console.log("É um idoso")
}

//switch case

let pratos = "salada"

switch(pratos){
    case "macarrão":
        console.log("a melhor massa")
        break;
    case "salada":
        console.log("salada saudável")
        break;
    case "lasanha":
        console.log("melhor prato")
        break;
    default:
        console.log("nenhuma das opções")
}

// ternario
let valor = 100;
let resultado = valor == 100 ? "Valor certo" : "Valor errado"
console.log(resultado)

let usuario = "dev";
let logado = usuario == "fiap" ? "usuário logado" : "Usuário inválido"
console.log(logado)

// estrutura de repetição
// o laço de repetição é utilizado quando
// sabemos quantas vezes o código vai ser executado

for( let i = 1; i <= 5; i++ ){
    console.log("valor", i);
}

const linguagens = ["Java", "Python", "C#", "php"];

for( let i = 0; i < linguagens.length; i++){
    console.log("Linguagem", i, ":", linguagens[i])
}

const tecnologias = ["JS", "HTML", "CSS"]

for( let tec of tecnologias){
    console.log("Estudando:", tec)
}

//for com objeto
const carros = {marca: "Volkswagen", modelo: "Fusca", ano: 1980};

for( let dados in carros){
    console.log(dados, ":", carros[dados])
}

//while - usamos quando não sabemos a quantidade de vezes

let numero = 1;

while (numero <= 10){
    console.log("contagem", numero)
    numero++;
}
//declarando um variável indefinida
let num;
//enquanto numero nao for 0 ele continua rodando
while (num !== "0"){
    num = prompt("Digite um número ou 0 para sair")
    console.log("Você digitou", num)
}
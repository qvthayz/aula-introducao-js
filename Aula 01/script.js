/* const nome = "thay hay day";
const idade = 88;
const profissao = "grt de progama hihi";


if (nome === "thay hay day") {
    console.log("voce tem totoal acesso ao sistema");

} else {
    console.log("quem é voce? -_-")
} */

/* const nome = prompt("cual eres tu nombre?");
const idade = Number(prompt("y tu idad?"));

if (nome === "thay hay day" || idade >= 18) {
    console.log("tu tienes totale acesso ao sistema");
    if (nome === "thay hay day" && idade >= 16) {
        console.log("bien venidos thay e mayores de 16 anos")
        console.log("bem venida thay tienes acesso ;)")
    } else {
        console.log("bem venidos mayores de 18")
        console.log("no eres thay or tienes 16 anos")
    }
} else {

    console.log("what your name?");

} */

/* const nota = Number(prompt("qual foi a sua nota? "));

if (nota >= 7) {
    console.log("Aprovado");
} else
if (nota >= 5) {
    console.log("Recuperação");
} else {
    console.log("reprovado");
} */

//atv 1:
/* let numero = prompt("Verificação de numero impar/par:  ");
n = Number(numero);
console.log(numero, n)

if (numero % 2 === 0) {
    alert("Este numero é par ");

} else {
    alert("este numero é impar");

} */ //atv 2

/* const username = "thay hay";
const password = "raio";

let userUsuario = prompt("digite seu usario: ");
let senha = prompt("digite sua senha: ");
if (userUsuario === username && senha === password) {
    alert("bem vinda thay hay");
} else {
    alert("espaço proibido!! -_-")
} */


/* for (let i = 0; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}


let indice = 0;
while (indice <= 20) {
    if (indice % 2 === 0) {

        console.log(i)
    }
} */

/* let num_tabuada = 5;
let indice_tabuada = 0;

while (indice_tabuada <= 10) {
    let resultado = num_tabuada * indice_tabuada;
    console.log(`${num_tabuada} * ${indice_tabuada} = ${resultado}`);
    indice_tabuada++;
} */

// function

// function ola(msg) {
//     console.log(msg)
// }

// // ola("Mensagem vinda a turma de dev do cetam ")

// function apresentacao(nome) {
//     console.log(
//         `Olá, meu nome é ${nome}`
//     )

// }

// ola("mMensagem vinda a turma de dev do cetam ")
// apresentacao("thay")

// ==========================================================
// Aula 05 — Revisão de repetição + introdução a funções
// Como usar:
// - Abra o index.html no navegador
// - Abra o Console (F12) para ver os logs
// ==========================================================

// ==========================================================
// PARTE 01 — Revisão: Estruturas de repetição
// ==========================================================

// Exemplo 01: for (mostrar pares de 0 a 20)
// for (let index = 0; index <= 20; index++) {
//   if (index % 2 === 0) {
//     console.log(index);
//   }
// }

// Exemplo 02: while (mostrar pares de 0 a 20)
// let indice = 0;
// while (indice <= 20) {
//   if (indice % 2 === 0) {
//     console.log(indice);
//   }
//   indice++
// }

// Exemplo 03: tabuada com do...while
// let num_tabuada = parseInt(prompt("Qual tabuada deseja mostrar?"));
// let indice_tabuada = 0;
// do {
//   let resultado = num_tabuada * indice_tabuada;
//   console.log(`${num_tabuada} * ${indice_tabuada} = ${resultado}`)
//   indice_tabuada++;
// } while (indice_tabuada <= 10)

// Exemplo 04: tabuada com for (corrigido)
// let num_tabuada = parseInt(prompt("Qual tabuada deseja mostrar?"));
// for (let indice_tabuada = 0; indice_tabuada <= 10; indice_tabuada++) {
//   let resultado = num_tabuada * indice_tabuada;
//   console.log(`${num_tabuada} * ${indice_tabuada} = ${resultado}`)
// }

// Exemplo 05: tabuada com while
//let num_tabuada = parseInt(prompt("Qual tabuada deseja mostrar?"));
// let indice_tabuada = 0;
// while (indice_tabuada <= 10) {
//   let resultado = num_tabuada * indice_tabuada;
//   console.log(`${num_tabuada} * ${indice_tabuada} = ${resultado}`)
//   indice_tabuada++;
// }

// ==========================================================
// PARTE 02 — Funções (function e arrow function)
// ==========================================================

// function ola(msg) {
//   console.log(msg)
// }

// function apresentacao(nome) {
//   console.log(`Olá meu nome é ${nome}`)
// }

// function calcular(num1, num2) {
//   const resultado = num1 + num2;
//   console.log(resultado)
// }

// function multiplicar(a, b) {
//   console.log(a * b)
// }

// function dividir(a, b) {
//   if (typeof (a) !== "number" || typeof (b) !== "number") {
//     console.error("O argumento passado não é um número!!")
//     return;
//   }
//   if (b === 0) {
//     console.error("Não é possivel dividir por zero!!!!")
//     return null;
//   }
//   console.log(a / b)
// }

// function calcularMedia(aluno, n1, n2, n3) {
//   if (typeof (n1) !== "number" || typeof (n2) !== "number" || typeof (n3) !== "number") {
//     console.error("Não é um número!!")
//     return;
//   }

//   const resultado = (n1 + n2 + n3) / 3;
//   console.log(`Ò aluno ${aluno} teve um desempenho de:`)
//   console.log(`(${n1} + ${n2} + ${n3}) / 3 = ${resultado.toFixed(2)}`)}



// ==========================================================
// CHAMADAS (execução)
// ==========================================================

// ola("Mensagem vinda da turma de desenvolvimento do CETAM!")
// apresentacao("Gabriel")
// calcular(5, 10)
// dividir(10, 2)

// calcularMedia("Carlos", 7, 5, 9)
// calcularMedia("Gabriel", 12, 20, 10)
// calcularMedia("Souza", 2, 3, 9)
// calcularMedia("Lucas", 1, 1, 4)
// calcularMedia("Adalmir", 6, 3, 4)

// // arrow-function
// const tabuada = (numero = 5, start = 0, end = 10) => {
//   if (typeof (numero) !== "number") {
//     console.error("Não é um número!!!")
//     return;
//   }

//   for (let index = start; index <= end; index++) {
//     const resultado = numero * index;
//     console.log(`${numero} * ${index} = ${resultado}`)
//   }
// }

// tabuada(7, 0, 10)

// Runner.prototype.gameOver = () => {}



// function calcularMedia(n1, n2, n3) {

//     const media = (n1 + n2 + n3) / 3;

//     if (media >= 0 && media < 5) {
//         return "reprovado"
//     } else if (media >= 5 && media < 7) {
//         return "recuperação"
//     } else if (media >= 7 && media <= 10) {
//         return "aprovado"
//     }
// }

// calcularMedia(4, 5, 9);

// const media1 = calcularMedia(10, 9, 9)
// const media2 = calcularMedia(7, 9, 4)
// const media3 = calcularMedia(10, 9, 9)
// const media4 = calcularMedia(10, 9, 9)
// const media5 = calcularMedia(10, 9, 9)
// const media6 = calcularMedia(10, 9, 9)
// const media7 = calcularMedia(9, 9, 10)

// console.log(alunoPassou(media1))

// const aluno2Passou = alunoPassou(media2)
// console.log(aluno2Passou)

// alunoPassou(media1)
// alunoPassou(media4)
// alunoPassou(media5)
// alunoPassou(media6)
// alunoPassou(media7)


// tipo Da Triangulo: a, b, c
//sosceles", "escaleno", "equilátero
// "equilátera": se os três lado são iguais
// "isosceles" se lados são iguais
// "escaleno": se os três lados são diferentes

// function tipoTriangulo(a, b, c) {

//     if(a === b && a === c){
//         return "equilatero"
//     }else if( a === b || c === b || a === c  ){
//         return"isoceles"
//     } else if (a !== b && b !== c && c !== b ) {
//         return"escaleno"
//     }
// }

// let tipo = tipoTriangulo(9, 58, 5)
// console.log(tipo)


// function ehTriangulo (A, B, C){
//     if(A + B >= C || A + C >= B || B + C >=A )
//         return true
// }


// let carros = [ "civic", "porshe", "hilux", " gol", "fiat uno", "celta", "kwid" ]
// let nome = [ "thay", "bea", "ju", "nil"]

// // Guardando o item de indice 0 na variavel item
// let item = carros[0]

// // Opção 1 de iteração
// for (let indice = 0; indice < 6; indice++) {
//   // Opção 1 de renderização
//   const elemento = carros[indice];
//   console.log(elemento)
//   // Opção 2 de renderização
//   console.log(carros[indice])
// }

// // Opção 2 de iteração
// for (let indice = 0; indice < carros.length; indice++) {
//   const elemento = carros[indice];
//   console.log(elemento)
// }

// // Alterar o valor da posição de indice 4
// carros[4] = "ALTERADO!!!"

// console.log(carros)


// let alunos = ["thay", "juior", "marcus", "vinicius"]
// let medias = [8, 9, 3, 10]

// for (let indice = 0; indice < 4; indice++) {

// }

// function aprovadoOuReprovado(nome, media) {
//     if (media >= 0) {
//         console.log(`O aluno ${nome} com média ${media} foi aprovado `)

//     } else {
//         console.log(`Ò aluno ${media} com média ${mdia} foi reprovado:`)
//     }
// }

// 

// let numeros = [2, 2, 6, 3, 4, 8, 6, 9, 12];
// let buscar  = (prompt( "pesquise um número: "))
// let carros = ["civic", "corola", "hilux", "ferrari", "aviao", "palio"]

// let valorImparEncontrado = numeros.find(valor => valor === buscar) 
// let carroEnocntrado = carros.find(valor= > valor === buscar)
// //     if (valor % 2 !== 0) {
// //         return true
// //     }
// // });

// console.log("valor encontrado: ", valorImparEncontrado)
// if (valorImparEncontrado) {
//     console.log(`valor encontrado foi ${valorImparEncontrado}`)
// }else (
//     console.error("nao encontrado1 404 --")
// )
// let carros = [null, null, null, null]

// carros.forEach(() => {
//     let entrada prompt(`Digite um numero p a posição: ${index}`);
//     carros[index] = entrada
// });

// console.log(carros)


// for (let indice = 0; ind < numeros.length; indice++) {
//     let valor_atual = numeros[indice]

//     if (valor_atual % 2 === 0) {
//         numeros[indice] = valor_atual * 2
//     } else {
//         console.log(`"o numero ${valor_atual} é impar"`)
//     }
// }
// console.log(numeros)

// let frutas = ["banana", "manga", "laranja", "uva", "melao", "morango"]
// let saida = prompt("qual fruta vc quer remover? ")

// let remocao_frutas = frutas.filter((valor, indice) => {
//     if (valor !== saida) {
//         return true;
//     }
// });

// console.log(remocao_frutas)

//let frutas_ident = [" Fazenda 1 - banana", " Fazenda 2  - manga", " Fazenda 1 - laranja", " Fazenda 2  - uva", " Fazenda 1 - melao", " Fazenda 2 - morango",]

// frutas_identi = frutas.map((valor, indice) => {
//     if (indice % 2 === 0) {
//         return `Fazenda 1 - ${valor}`
//     } else {
//         return `fazenda 2 - ${valor}`
//     }
// });

// console.log(frutas_identi)


// let novas_frutas = frutas.map((valor, indice) => {
//     return `${indice + 1} - ${valor}`
// })

// console.log(novas_frutas)

// frutas.forEach((valor, indice) => {
//     console.log(valor, indice);

// }
// );
//Retorno booleano fia
// let frutas_filtrados = frutas.filter((valor, indice) => {
//     if (valor === "uva" || valor == "melao") {
//         return true;
//     }
// });
// console.log(frutas_filtrados);


// for (let index = 0; index < 100; index++) {
// console.log(index)
// break   
// }


//loop infinito com quebra -_-
//  const frutas= [];
// while (true) {
//     let entrada = prompt("informe o valor de uma fruta: ")

//     if(!entrada){
//         break;
//     }
//     frutas.push(entrada)

// }

// console.log(frutas)

// const pessoa = {
//     nome: "joana",
//     sobrenome: "vinhote",
//     idade: 22
// falar(){
//     console.log("Olá, me chamo Thay")
//     console.log(this.nome)
//}

// const pessoas = [
//     {
//         nome: "joao",
//         sobrenome: "aguiar",
//         idade: 45
//     },
//     {
//         nome: "joana",
//         sobrenome: "vila",
//         idade: 15
//     },
//     {
//         nome: "pilar",
//         sobrenome: "souza",
//         idade: 32
//     },
//     {
//         nome: "carlos",
//         sobrenome: "oram",
//         idade: 77
//     },
// ];

// let maiorIdade = 0;

// pessoas.forEach((pessoa) => {
//     if (pessoa.idade >= 18) {
//         maiorIdade++;
//     }
// });

// let pessoas_desatv = pessoas.map((pessoa) => {
//     if (pessoa.idade < 18) {
//         return {
//             nome: "inativo",
//             sobrenome: "desativado pelo gov ;)",
//             idade: 0
//         };
//     }
//     return pessoa;
// });

// const pessoa_finais = pessoas_desatv.filter((pessoa)=>{
//     if(pessoa.nome !== "inativo"){
//         return true
//     }
// }
// )

// console.log(pessoa_finais)

// console.log("Existem", maiorIdade, "maiores de idade");
// console.log(pessoas_desatv);

// function calcularIMC(peso, altura) {
//     let imc = peso / (altura * altura);
//     let classificacao = "";

//     if (imc < 18.5) {
//         classificacao = "Abaixo do peso";
//     } else if (imc >= 18.5 && imc <= 24.9) {
//         classificacao = "Peso normal";
//     } else if (imc >= 25 && imc <= 29.9) {
//         classificacao = "Sobrepeso";
//     } else {
//         classificacao = "Obesidade";
//     }

//     return {
//         imc: imc.toFixed(2),
//         classificacao: classificacao
//     };
// }

// // Exemplo de uso
// let resultado = calcularIMC(70, 1.75);

// console.log("IMC:", resultado.imc);
// console.log("Classificação:", resultado.classificacao);

// Criando array com 5 items e enumerando

// // Array original com itens de cozinha
// const itensCozinha = ["Panela", "Frigideira", "Colher", "Prato", "Copo"];

// // Nova lista
// const novaLista = [...itensCozinha];

// // Mostrar a lista enumerada
// novaLista.forEach((item, index) => {
//     console.log(`${index + 1} - ${item}`);
// });
//adc ou remove com push/pop
// // Array original com itens de cozinha
// const itensCozinha = ["Panela", "Frigideira", "Colher", "Prato", "Copo"];

// // Nova lista
// const novaLista = [...itensCozinha];

// // Remove o último item
// const itemRemovido = novaLista.pop();
// console.log("Item removido:", itemRemovido);

// // Adiciona um novo item no final
// novaLista.push("Garfo");

// // Mostrar a lista enumerada
// novaLista.forEach((item, index) => {
//     console.log(`${index + 1} - ${item}`);
// });

//Crie uma função que receba o nome de um aluno e suas 3 notas. 
// O programa deve calcular a média e mostrar: 
//- “Aprovado”, se a média for maior ou igual a 6
//- “Recuperação”, se a média for maior ou igual a 4 e menor que 6
//- “Reprovado”, se a média for menor que 4

// function calcularMedia(n1, n2, n3) {

//     const media = (n1 + n2 + n3) / 3;

//     if (media < 4) {
//         return console.log("reprovado")
//     } else if (media >= 4 && media < 6) {
//         return console.log("recuperação")
//     } else if (media >= 6 && media <= 10) {
//         return console.log("aprovado")
//     }
// }
// calcularMedia(3, 4, 5);


//OBJETOS

// const pessoa = {
//     nome: "thay",
//     sobrenome: "vinhote",
//     profissao: "analista"
//     cpf: "00022244455",
//     idade: 22,
//     vivo: true,
//     falar: function (
//         {
//             console.log(`ola meu nome é ${pessoa.nome}`)
// }
//     );
// amigos.log["joao", "maria"],
//     carro: [
//         {
//             modelo: "hilux",
//             ano: 2016,

//         }
//     ]


// }
// console.table(pessoa)


 

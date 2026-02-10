// let idade = 30;

// if (true) {
//     var idade = 30; // Está dando erro pois "idade" já foi declarada acima com "let"
//     console.log("Dentro do bloco:", idade); // ?
// }

// console.log("Fora do bloco:", idade); // ?

//A diferença é que "var" tem escopo de função ou global, enquanto "let" tem escopo de bloco. Portanto, ao usar "var" dentro do bloco if, estamos redeclarando a variável "idade" que já foi declarada com "let" no escopo global, o que causa um erro.
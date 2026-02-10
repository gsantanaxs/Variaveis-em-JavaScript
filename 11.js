var nome = "Ana";

function mostrarNome() {
    var nome = "Carlos";
    console.log(nome); // ?
}

mostrarNome();
console.log(nome); // ?
//O código irá imprimir "Carlos" e em seguida "Ana", pois a variável "nome" dentro da função tem escopo local e não afeta a variável global.

let nome = "Ana";

function mostrarNome() {
    let nome = "Carlos";
    console.log(nome); // ?
}

mostrarNome();
console.log(nome); // ?
//Sem mudanças no comportamento.
function testeEscopo() {
    var a = 10;
    if (true) {
        let b = 20;
        console.log(a); // ?
        console.log(b); // ?
    }
    console.log(a); // ?
    console.log(b); // ?
}
testeEscopo();

//O código irá imprimir 10, 20, 10 e um erro para a variável "b" na última linha, pois "b" foi declarada com "let" dentro do bloco if e não é acessível fora desse bloco.
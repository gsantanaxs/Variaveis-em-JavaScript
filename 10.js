let mensagem = "Olá, mundo!";

function exibirMensagem() {
    let mensagemLocal = "Esta é uma mensagem local.";
    console.log("Dentro da função: " + mensagem);
    console.log("Dentro da função: " + mensagemLocal);
}

exibirMensagem();
console.log("Fora da função: " + mensagem);
console.log("Fora da função: " + mensagemLocal);
// Isso resultará em um erro, pois mensagemLocal é uma variável local e não é acessível fora da função.    
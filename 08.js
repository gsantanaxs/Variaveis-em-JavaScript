// - var: Função, o que significa que é acessível em toda a função onde foi declarada. Pode ser redeclarada e reatribuída.
function exemploVar() {
    var x = 10;
    if (true) {
        var x = 20;
        console.log("Dentro do bloco if (var): " + x); // 20
    }
    console.log("Fora do bloco if (var): " + x); // 20
}

// - let: Bloco, o que significa que é acessível apenas dentro do bloco onde foi declarada. Pode ser reatribuída, mas não pode ser redeclarada no mesmo escopo.
function exemploLet() {
    let y = 10; 
    if (true) {
        let y = 20;
        console.log("Dentro do bloco if (let): " + y); // 20
    }
    console.log("Fora do bloco if (let): " + y); // 10
}

// - const: Bloco, assim como let, mas não pode ser reatribuída ou redeclarada. Deve ser inicializada no momento da declaração.  Aqui está um exemplo de código para demonstrar essa diferença:
function exemploConst() {
    const z = 10;
    if (true) {
        const z = 20;
        console.log("Dentro do bloco if (const): " + z); // 20
    }
    console.log("Fora do bloco if (const): " + z); // 10
}
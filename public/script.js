let nome = prompt("Digite seu nome:");

let renda = Number(prompt("Digite sua renda mensal:"));
while (isNaN(renda)) {
    renda = Number(prompt("Valor inválido. Digite sua renda mensal novamente:"));
}

let quantidade = Number(prompt("Quantas despesas deseja informar? (1 a 5)"));
while (isNaN(quantidade)) {
    quantidade = Number(prompt("Valor inválido. Digite novamente (1 a 5):"));
}

if (quantidade < 1) {
    quantidade = 1;
} else if (quantidade > 5) {
    quantidade = 5;
}

let totalDespesas = 0;

for (let i = 1; i <= quantidade; i++) {
    let despesa = Number(prompt("Digite o valor da despesa " + i + ":"));

    while (isNaN(despesa)) {
        despesa = Number(prompt("Valor inválido. Digite novamente a despesa " + i + ":"));
    }

    totalDespesas += despesa;
}

let sobra = renda - totalDespesas;
let mensagem = "";

if (totalDespesas > renda) {
    mensagem = "⚠️ Atenção: você gastou mais do que ganhou.";
} else {
    if (sobra >= renda * 0.3) {
        mensagem = "✅ Ótimo: boa margem de sobra.";
    } else {
        mensagem = "🙂 Ok: dá para melhorar a sobra.";
    }
}

let resultado = 
"Nome: " + nome + "\n" +
"Renda: R$ " + renda.toFixed(2) + "\n" +
"Despesas: R$ " + totalDespesas.toFixed(2) + "\n" +
"Sobra: R$ " + sobra.toFixed(2) + "\n" +
mensagem;

alert(resultado);
console.log(resultado);
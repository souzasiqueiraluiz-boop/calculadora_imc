function calcularIMC() {
    let peso = parseFloat(document.getElementById("peso").value);
    let altura = parseFloat(document.getElementById("altura").value);

    if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
        alert("Informe valores válidos!");
        return;
    }

    altura = altura / 100;

    let imc = peso / (altura * altura);
    let avaliacao = "";

    if (imc < 18.5) {
        avaliacao = "Abaixo do peso";
    } else if (imc < 25) {
        avaliacao = "Peso normal";
    } else if (imc < 30) {
        avaliacao = "Sobrepeso";
    } else if (imc < 35) {
        avaliacao = "Obesidade Grau I";
    } else if (imc < 40) {
        avaliacao = "Obesidade Grau II";
    } else {
        avaliacao = "Obesidade Grau III";
    }

    document.getElementById("imc").value = imc.toFixed(2);
    document.getElementById("avaliacao").value = avaliacao;
}

function limparCampos() {
    document.getElementById("peso").value = "";
    document.getElementById("altura").value = "";
    document.getElementById("imc").value = "";
    document.getElementById("avaliacao").value = "";
}
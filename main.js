function verificar() {

    let idade =
    Number(document.getElementById("idade").value);

    let time =
    document.getElementById("time").value;

    if (idade >= 18) {
        alert("Você é maior de idade");
    }
    else {
        alert("Você é menor de idade");
    }

    if (time == "Conrinthians") {
        alert("Você torce para o Corinthians");
    }

    if (time == "Corinthians" || time == "Flamengo") {
        alert("Você torce para Corinthians OU Flamengo");
    }

    if (idade >= 18 && time == "Corinthians") {
        alert("Você é maior de idade E Corinthians");
    }

}

let cuenta = 0;

function aumentar() {
    cuenta++;
    document.getElementById("numero").innerHTML = cuenta;
}

function decrementar() {
    cuenta--;
    document.getElementById("numero").innerHTML = cuenta;
}

function resetear() {
    cuenta = 0;
    document.getElementById("numero").innerHTML = cuenta;
}
/*let celsius = Number(prompt("me puedes decir a que temperatura estamos por favor (celsius)"));

let fahrenheit = (9/5*celsius)+32
let kelvin = celsius+273

console.log("Esto en fahrenheit son "+ fahrenheit);
console.log("Esto en kelvon son "+ kelvin);*/


function obtenerNumero() {
    let n1 = document.getElementById("num1").value;
    return Number(n1);
}

function Fahrenheit() {
    let a = obtenerNumero();

    if (isNaN(a)) {
        document.getElementById("resultado").textContent = "Ingresa un número válido";
        return;
    }

    let resultado = (9/5 * a) + 32;

    document.getElementById("resultado").textContent =
        "Fahrenheit: " + resultado.toFixed(2);
}

function Kelvin() {
    let a = obtenerNumero();

    if (isNaN(a)) {
        document.getElementById("resultado").textContent = "Ingresa un número válido";
        return;
    }

    let resultado = a + 273.15;

    document.getElementById("resultado").textContent =
        "Kelvin: " + resultado.toFixed(2);
}
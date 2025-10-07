
const operaciones = ["Suma", "Resta", "Multiplicación", "División"];

let repetir = true;

function bienvenida() {
    alert("¡Bienvenido al Simulador de Operaciones Matemáticas!");
    let nombre = prompt("¿Cómo te llamás?");
    console.log("Usuario:", nombre);
    alert("Hola " + nombre + " \nVamos a realizar algunas operaciones matemáticas.");
}


function mostrarOperaciones() {
    console.log("Operaciones disponibles:");
    operaciones.forEach((op, i) => console.log((i + 1) + ". " + op));
}


function realizarOperacion() {
    mostrarOperaciones();
    let opcion = prompt("Elegí la operación que querés realizar:\n1. Suma\n2. Resta\n3. Multiplicación\n4. División");

    if (opcion === "1") {
        sumarVariosNumeros(); 
    } else if (opcion === "2" || opcion === "3" || opcion === "4") {
        let num1 = parseFloat(prompt("Ingresá el primer número:"));
        let num2 = parseFloat(prompt("Ingresá el segundo número:"));

        if (isNaN(num1) || isNaN(num2)) {
            alert("Ingresaste un valor no válido. Intentalo de nuevo.");
            return;
        }

        let resultado;
        let operacionTexto;

        switch (opcion) {
            case "2":
                resultado = num1 - num2;
                operacionTexto = "Resta";
                break;
            case "3":
                resultado = num1 * num2;
                operacionTexto = "Multiplicación";
                break;
            case "4":
                if (num2 === 0) {
                    alert("No se puede dividir por cero.");
                    return;
                }
                resultado = num1 / num2;
                operacionTexto = "División";
                break;
        }

        alert("Resultado de la " + operacionTexto + ": " + resultado);
        console.log(`${operacionTexto} entre ${num1} y ${num2} = ${resultado}`);
    } else {
        alert("Opción no válida. Intentá nuevamente.");
    }
}


function sumarVariosNumeros() {
    let cantidad = parseInt(prompt("¿Cuántos números querés sumar?"));

    if (isNaN(cantidad) || cantidad <= 1) {
        alert("Debés ingresar un número mayor a 1.");
        return;
    }

    let numeros = [];
    let suma = 0;

    for (let i = 0; i < cantidad; i++) {
        let numero = parseFloat(prompt(`Ingresá el número ${i + 1}:`));
        if (isNaN(numero)) {
            alert("Eso no es un número válido. Se omitirá este valor.");
            continue;
        }
        numeros.push(numero);
        suma += numero;
    }

    alert("Los números ingresados fueron: " + numeros.join(", ") + 
          "\nLa suma total es: " + suma);

    console.log("Números sumados:", numeros);
    console.log("Resultado total:", suma);
}


function repetirSimulacion() {
    repetir = confirm("¿Querés realizar otra operación?");
}


bienvenida();

while (repetir) {
    realizarOperacion();
    repetirSimulacion();
}

alert("Gracias por usar el simulador. Hasta la próxima!");
console.log("Simulación finalizada.");

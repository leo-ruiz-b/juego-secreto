let numeroSecreto = 0
let intentos = 0; // Inicializa el contador de intentos
let listaNumerosSorteados = []; // Inicializa la lista de números sorteados
let numeroMaximo = 10; // Define el número máximo para el juego 


function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value);
    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento("p", `Acertaste el número en ${intentos} ${intentos === 1 ? "intento" : "intentos"}`); //Operador ternario para singular/plural
        document.getElementById("reiniciar").removeAttribute ("disabled"); // Habilita el botón "Nuevo juego"

    
        document.getElementById("valorUsuario").placeholder = "Juego terminado";
        document.getElementById("valorUsuario").disabled = true;
        document.querySelector(".container__boton").disabled = true; // Deshabilita el botón "Intentar"
        document.getElementById("reiniciar").disabled = false; // Habilita el botón "Nuevo juego"
    } else {
        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento("p", "El número secreto es menor");
        } else {
            asignarTextoElemento("p", "El número secreto es mayor");
        }
        intentos++; // la manera mas facil de sumar intentos
        limpiarcaja();
    }
    return;
}

let numeroSorteado= [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]; // Array de números del 1 al 10


function limpiarcaja() {
document.getElementById("valorUsuario").value = "";}

    function condicionesIniciales() {
        asignarTextoElemento("h1", "Juego del número secreto");
        asignarTextoElemento("p", "Indica un número del 1 al 10");
        numeroSecreto = generarNumeroSecreto();
        intentos = 1;
        document.getElementById("valorUsuario").placeholder = "Ingresa tu número"; // <-- Agrega esto
    }

function generarNumeroSecreto() {
    if (listaNumerosSorteados.length >= numeroMaximo) {
        asignarTextoElemento("p", "Se han sorteado todos los números posibles. Reinicia el juego.");
        return null; // Devuelve null para indicar que no hay más números disponibles
    }
    let numeroGenerado = Math.floor(Math.random() * 10) + 1;
    if (listaNumerosSorteados.includes(numeroGenerado)) {
        // Si el número ya fue sorteado, intenta de nuevo
        return generarNumeroSecreto();
    } else {
        listaNumerosSorteados.push(numeroGenerado);
        console.log("Número secreto generado:", numeroGenerado); // <-- Muestra el número generado
        console.log("Lista de números sorteados:", listaNumerosSorteados); // <-- Muestra la lista actualizada
        return numeroGenerado;
    }
}

function reiniciarjuego() {
    limpiarcaja(); // Limpia la caja de texto del input
    condicionesIniciales(); // Vuelve a establecer los textos y genera un nuevo número secreto

    // Habilita el input para que el usuario pueda ingresar un nuevo número
    document.getElementById("valorUsuario").disabled = false;

    // Habilita el botón "Intentar" para que el usuario pueda seguir jugando
    document.querySelector(".container__boton").disabled = false;

    // Deshabilita el botón "Nuevo juego" hasta que el usuario acierte el número secreto
    document.getElementById("reiniciar").disabled = true;

    // Si quieres que los números sorteados se borren en cada reinicio, descomenta la siguiente línea:
    // listaNumerosSorteados = [];

    // Si prefieres que los números sorteados se acumulen hasta que se usen todos, deja la línea comentada.
}
reiniciarjuego();


// Calcular promedio de notas
// Esta función recibe cuatro notas y devuelve "Aprobado" si el promedio es mayor o igual a 6, o "Reprobado" si es menor a 6.
// Utiliza el operador ternario para simplificar la lógica de retorno.


function calcularPromedio(nota1, nota2, nota3, nota4) {
    let promedio = (nota1 + nota2 + nota3 + nota4) / 4; // Calcula el promedio
    if (promedio >= 6) {
        return "Aprobado"; // Si el promedio es 6 o más
    } else {
        return "Reprobado"; // Si el promedio es menor a 6
    }
}

// Variables de ejemplo para probar la función de promedio
let nota1 = 7;
let nota2 = 6;
let nota3 = 3;
let nota4 = 5;
// Usar las variables y la función para evitar advertencias
console.log(`Promedio: ${calcularPromedio(nota1, nota2, nota3, nota4)}`);
function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}
// Usar
// Esta función recibe el peso y la altura y devuelve el IMC
function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}


//Crea una función que calcule el valor del factorial de un número pasado como parámetro.
function calcularFactorial(numero) { // Define la función que recibe un número como parámetro
    if (numero < 0) { // Verifica si el número es negativo
        return "No se puede calcular el factorial de un número negativo."; // Si es negativo, retorna un mensaje de error
    }
    let factorial = 1; // Inicializa la variable factorial en 1 (el factorial de 0 es 1)
    for (let i = 1; i <= numero; i++) { // Bucle que va desde 1 hasta el número dado (incluido)
        factorial *= i; // Multiplica el valor actual de factorial por i y lo guarda en factorial
    }
    return factorial; // Devuelve el resultado final del factorial
}
// Ejemplo de uso de la función calcularFactorial
let numero = 5; // Número para calcular el factorial   
console.log(`El factorial de ${numero} es: ${calcularFactorial(numero)}`); // Muestra el resultado en la consola
// Crea una función que calcule el valor del factorial de un número pasado como parámetro.
function calcularFactorial(numero) {
    if (numero < 0) {
        return "No se puede calcular el factorial de un número negativo.";
    }
    let factorial = 1;
    for (let i = 1; i <= numero; i++) {
        factorial *= i;
    }
    return factorial;
}

//Convertir valor en dolar a pesos argentinos
function convertirPesoADolar(peso) {
    const tipoDeCambio = 1200; // 1 USD = 1200 ARS (ajusta según el valor real)
    return peso / tipoDeCambio;
}

// Ejemplo usando prompt para pedir el valor en pesos al usuario
let pesos = Number(prompt("Ingresa la cantidad de pesos argentinos:"));
let dolares = convertirPesoADolar(pesos);
console.log(`$${pesos} pesos argentinos equivalen a $${dolares.toFixed(2)} dólares.`);

//Crea una función que muestre en pantalla la tabla de multiplicar de un número dado como parámetro.
function mostrarTablaMultiplicar(numero) { // Define a function that takes a number as input
    console.log(`Tabla de multiplicar del ${numero}:`); // Print a header showing which multiplication table is being displayed
    for (let i = 1; i <= 10; i++) { // Loop from 1 to 10 (inclusive) to generate the table
        // The formula used: numero * i
        // For each iteration, multiply 'numero' by the current value of 'i'
        console.log(`${numero} x ${i} = ${numero * i}`); // Print the multiplication in the format: "numero x i = result"
    }
}
let listaGenerica = []

let lenguajesDeProgramacion = [];
lenguajesDeProgramacion.push("Java", "Ruby", "GoLang", "Javascript", "C", "C++", "Kotlin", "Python");

function mostrarLenguajes() {
    console.log("Lenguajes de programación:");
    console.log(lenguajesDeProgramacion[0])
    console.log(lenguajesDeProgramacion[1])
    console.log(lenguajesDeProgramacion[2])
    console.log(lenguajesDeProgramacion[3])
    console.log(lenguajesDeProgramacion[4])
    console.log(lenguajesDeProgramacion[5])
    console.log(lenguajesDeProgramacion[6])
    console.log(lenguajesDeProgramacion[7])
    
    console.log("Cantidad de lenguajes de programación:");
    console.log(lenguajesDeProgramacion.length);

}
mostrarLenguajes();

//array inverso

function invertirOrdenLista() {
    console.log("Lenguajes de programación en orden inverso:"); // Mensaje inicial
    for (let i = lenguajesDeProgramacion.length - 1; i >= 0; i--) { // Empieza desde el último índice y va hasta 0
        console.log(lenguajesDeProgramacion[i]); // Muestra el elemento actual en la consola
    }
}

invertirOrdenLista(); // Llama a la función para mostrar los lenguajes en orden inverso

//FUNCION CALCULAR PROMEDIO
let listaNumeros = [10, 20, 30, 40, 50]; // Ejemplo de lista de números


function calcularPromedioLista(listaNumeros) {
    if (listaNumeros.length === 0) {
        return 0; // Retorna 0 si la lista está vacía
    }
    let suma = listaNumeros.reduce((acumulador, numero) => acumulador + numero, 0); // Suma todos los elementos
    return suma / listaNumeros.length; // Calcula el promedio
    

}
console.log(`El promedio de la lista es: ${calcularPromedioLista(listaNumeros)}`); // Muestra el promedio calculado en la consola

//MARCAR NUMERO MAYOR Y MENOR DEU NA LISTA

function numeroMayorYMenor(listaNumeros) {
    if (listaNumeros.length === 0) {
        return { mayor: null, menor: null }; // Retorna null si la lista está vacía
    }
    let mayor = Math.max(...listaNumeros); // Encuentra el número mayor usando el operador spread
    let menor = Math.min(...listaNumeros); // Encuentra el número menor usando el operador spread
    return { mayor, menor }; // Retorna un objeto con los valores mayor y menor
}

console.log(`El número mayor es: ${numeroMayorYMenor(listaNumeros).mayor}`); // Muestra el número mayor
console.log(`El número menor es: ${numeroMayorYMenor(listaNumeros).menor}`); // Muestra el número menor

//SUMA DE TODOS LOS ELEMENTOS DE UNA LISTA
function sumaListaNumeros(listaNumeros) {
    return listaNumeros.reduce((acumulador, numero) => acumulador + numero, 0); // Suma todos los elementos de la lista
}

console.log(`La suma de la lista es: ${sumaListaNumeros(listaNumeros)}`); // Muestra la suma en la consola


// 
function buscarPosicionElemento(lista, elemento) {
    // Usa indexOf para buscar la posición del elemento en la lista
    // Si el elemento no existe, indexOf devuelve -1
    return lista.indexOf(elemento);
}

// Ejemplo de uso:
let posicion = buscarPosicionElemento(listaNumeros, 30); // Busca el número 30 en la lista
console.log(`La posición del elemento es: ${posicion}`); // Muestra la posición (o -1 si no está)

//
function sumarListas(lista1, lista2) {
    // Crea una nueva lista para guardar los resultados
    let resultado = [];
    // Recorre ambas listas al mismo tiempo
    for (let i = 0; i < lista1.length; i++) {
        resultado.push(lista1[i] + lista2[i]); // Suma los elementos en la misma posición y los agrega a la nueva lista
    }
    return resultado; // Devuelve la nueva lista con las sumas
}

// Ejemplo de uso:
let listaA = [1, 2, 3, 4];
let listaB = [10, 20, 30, 40];
let suma = sumarListas(listaA, listaB);
console.log(suma); // [11, 22, 33, 44]
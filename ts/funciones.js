var numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 20];
function promedio(numeros) {
    var suma = 0;
    for (var i = 0; i < numeros.length; i++) {
        suma += numeros[i];
    }
    return suma / 10;
}
console.log(promedio(numeros));
"";
function verificarNumeroDeUsuario() {
    var entradaDelUsuario = prompt("Por favor, introduce un número:");
    if (entradaDelUsuario !== null && !isNaN(Number(entradaDelUsuario))) {
        console.log("La entrada \"".concat(entradaDelUsuario, "\" es un n\u00FAmero v\u00E1lido."));
    }
    else {
        console.log("La entrada \"".concat(entradaDelUsuario, "\" no es un n\u00FAmero v\u00E1lido."));
    }
}
verificarNumeroDeUsuario();

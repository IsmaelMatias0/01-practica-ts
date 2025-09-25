function duplicarvalores(numeros) {
    return numeros.map(function (num) { return num * 2; });
}
var arreglo = [1, 2, 3, 4, 5];
var resultado = duplicarvalores(arreglo);
console.log(resultado);

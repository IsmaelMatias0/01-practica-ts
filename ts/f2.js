var obtener = function (numeros) {
    return numeros.filter(function (num) { return num % 2 === 0; });
};
var a = [1, 2, 3, 4, 5, 6];
var pares = obtener(a);
console.log(pares);

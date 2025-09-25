var hayNegativo = function (numeros) {
    return numeros.some(function (num) { return num < 0; });
};
var arreglo1 = [5, 10, 20, -3, 7];
console.log(hayNegativo(arreglo1));

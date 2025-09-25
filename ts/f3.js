function sumararreglo(numeros) {
    return numeros.reduce(function (acumulador, num) { return acumulador + num; }, 0);
}
var arregl = [1, 2, 3, 4, 5];
var suma = sumararreglo(arregl);
console.log(suma);

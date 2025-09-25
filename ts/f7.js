function todosMayoresQue10(numeros) {
    return numeros.every(function (num) { return num > 10; });
}
var arreglo2 = [15, 20, 30, 40];
console.log(todosMayoresQue10(arreglo2));

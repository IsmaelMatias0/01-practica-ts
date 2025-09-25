var imprimirElementos = function (numeros) {
    numeros.forEach(function (num, indice) {
        console.log("\u00CDndice ".concat(indice, ": ").concat(num));
    });
};
var arrego = [100, 200, 300, 400];
imprimirElementos(arrego);

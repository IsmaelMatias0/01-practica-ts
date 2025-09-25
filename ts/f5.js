function encontrarMayorQue50(numeros) {
    for (var _i = 0, numeros_1 = numeros; _i < numeros_1.length; _i++) {
        var num = numeros_1[_i];
        if (num > 50) {
            return num;
        }
    }
    return undefined;
}

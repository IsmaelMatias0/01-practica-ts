const ultimaPosicion = <T>(arr: T[], elemento: T): number => arr.lastIndexOf(elemento);
let numeros000: number[] = [10, 20, 30, 20, 40, 20];
console.log(ultimaPosicion(numeros000, 20));
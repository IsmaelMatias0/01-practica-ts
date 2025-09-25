function encontrarPosicion<T>(arr: T[], elemento: T): number {
  return arr.indexOf(elemento);
}
let numeros00: number[] = [10, 20, 30, 40, 50];
console.log(encontrarPosicion(numeros00, 30));
console.log(encontrarPosicion(numeros00, 100)); 

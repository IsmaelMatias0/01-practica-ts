function todosMayoresQue10(numeros: number[]): boolean {
  return numeros.every((num) => num > 10);
}
const arreglo2: number[] = [15, 20, 30, 40];
console.log(todosMayoresQue10(arreglo2));

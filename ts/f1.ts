function duplicarvalores(numeros: number[]): number[] {
  return numeros.map((num) => num * 2);
}

const arreglo: number[] = [1, 2, 3, 4, 5];
const resultado: number[] = duplicarvalores(arreglo);
console.log(resultado);

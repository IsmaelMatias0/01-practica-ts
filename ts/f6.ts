const hayNegativo = (numeros: number[]): boolean => {
  return numeros.some((num) => num < 0);
};
const arreglo1: number[] = [5, 10, 20, -3, 7];
console.log(hayNegativo(arreglo1));


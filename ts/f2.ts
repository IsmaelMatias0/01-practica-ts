const obtener = (numeros: number[]): number[] => {
  return numeros.filter((num) => num % 2 === 0);
};

const a: number[] = [1, 2, 3, 4, 5, 6];
const pares: number[] = obtener(a);
console.log(pares);

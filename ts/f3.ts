function sumararreglo(numeros: number[]): number {
  return numeros.reduce((acumulador, num) => acumulador + num, 0);
}
const arregl: number[] = [1, 2, 3, 4, 5];
const suma: number = sumararreglo(arregl);
console.log(suma); 

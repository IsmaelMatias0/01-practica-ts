
function unirArrays<T>(arr1: T[], arr2: T[]): T[] {
  return arr1.concat(arr2);
}
let numeros10: number[] = [1, 2, 3];
let numeros20: number[] = [4, 5, 6];
console.log(unirArrays(numeros10, numeros20)); // [1, 2, 3, 4, 5, 6]

function duplicarYExpandir(arr: number[]): number[] {
  return arr.flatMap(num => [num, num * 2]);
}
let numeros03: number[] = [1, 2, 3, 4];
console.log(duplicarYExpandir(numeros03)); 

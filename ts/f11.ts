function primerosCinco<T>(arr: T[]): T[] {
  return arr.slice(0, 5);
}

let numeros1: number[] = [10, 20, 30, 40, 50, 60, 70];
console.log(primerosCinco(numeros1)); 
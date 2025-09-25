const eliminarTercero = <T>(arr: T[]): T[] => {
  arr.splice(2, 1); 
  return arr;
};

let numeros3: number[] = [10, 20, 30, 40, 50];
console.log(eliminarTercero(numeros3)); // [10, 20, 40, 50]

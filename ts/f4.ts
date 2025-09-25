const imprimirElementos = (numeros: number[]): void => {
  numeros.forEach((num, indice) => {
    console.log(`Indice ${indice}: ${num}`);
  });
};
const arrego: number[] = [100, 200, 300, 400];
imprimirElementos(arrego);


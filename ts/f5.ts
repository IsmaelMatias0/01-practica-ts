function encontrarMayorQue50(numeros: number[]): number | undefined {
  for (let num of numeros) {
    if (num > 50) {
      return num;
    }
  }
  return undefined;
}

const numeros: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9 ,20];
function promedio(numeros: number[]): number {
  let suma = 0;
  for (let i = 0; i < numeros.length; i++) {
    suma += numeros[i];
  }
  return suma / 10;
}
console.log(promedio(numeros));

function verificarNumero() {
    const numeros: number[] = [5, 10, 15, 20, 25];
    const entrada = prompt("Introduce un número:");
    if (entrada !== null) {
        const numero = parseInt(entrada);
        if (numeros.includes(numero)) {
            console.log(`El número ${numero} SÍ existe en la lista.`);
        } else {
            console.log(`El número ${numero} NO existe en la lista.`);
        }
    } else {
        console.log("No ingresaste ningún valor.");
    }
}
verificarNumero();


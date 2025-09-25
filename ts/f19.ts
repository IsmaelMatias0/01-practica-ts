function unirConGuiones(arr: string[]): string {
  return arr.join("-");
}
let palabras: string[] = ["hola", "mundo", "TypeScript"];
console.log(unirConGuiones(palabras));

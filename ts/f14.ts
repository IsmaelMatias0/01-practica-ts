const aplanarArray = <T>(arr: any[]): T[] => arr.flat(Infinity);
let numeros22 = [1, [2, 3], [4, [5, 6]], 7];
console.log(aplanarArray<number>(numeros22)); 


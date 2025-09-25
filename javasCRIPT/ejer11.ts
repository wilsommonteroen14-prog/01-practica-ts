function obtenerPrimerosCinco(elementos: any[]): any[] {
  return elementos.slice(0, 5);
}

const muchosElementos = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const primerosCinco = obtenerPrimerosCinco(muchosElementos);
console.log(primerosCinco); 
function ordenarStrings(textos: string[]): string[] {
  return [...textos].sort();
}

const nombres = ["ominik", "Joli", "Wilson", "Shiara"];
const nombresOrdenados = ordenarStrings(nombres);
console.log(nombresOrdenados); 
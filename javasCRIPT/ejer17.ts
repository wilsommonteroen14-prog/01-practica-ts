function encontrarPosicion(elementos: any[], elementoBuscado: any): number {
  return elementos.indexOf(elementoBuscado);
}


const herramientas = ["Martillo", "Clavos", "Sierra", "Destornillador"];
const posSierra = encontrarPosicion(herramientas, "Sierra");
console.log(posSierra); 
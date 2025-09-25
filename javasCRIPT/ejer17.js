function encontrarPosicion(elementos, elementoBuscado) {
    return elementos.indexOf(elementoBuscado);
}
var herramientas = ["Martillo", "Clavos", "Sierra", "Destornillador"];
var posSierra = encontrarPosicion(herramientas, "Sierra");
console.log(posSierra);

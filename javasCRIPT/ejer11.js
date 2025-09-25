function obtenerPrimerosCinco(elementos) {
    return elementos.slice(0, 5);
}
var muchosElementos = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
var primerosCinco = obtenerPrimerosCinco(muchosElementos);
console.log(primerosCinco);

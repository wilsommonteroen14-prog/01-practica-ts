var obtenerUltimaPosicion = function (elementos, valor) {
    return elementos.lastIndexOf(valor);
};
var repeticiones = ['a', 'b', 'c', 'a', 'd', 'a'];
var ultimaPosicionDeA = obtenerUltimaPosicion(repeticiones, 'a');
console.log(ultimaPosicionDeA);

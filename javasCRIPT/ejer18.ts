const obtenerUltimaPosicion = (elementos: any[], valor: any): number => {
  return elementos.lastIndexOf(valor);
};


const repeticiones = ['a', 'b', 'c', 'a', 'd', 'a'];
const ultimaPosicionDeA = obtenerUltimaPosicion(repeticiones, 'a');
console.log(ultimaPosicionDeA); 
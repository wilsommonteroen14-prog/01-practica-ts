 function todosMayoresQueDiez(numeros: number[]): boolean {
  return numeros.every(function(numero) {
    return numero > 10;
  });
}
const numerosParaVerificar = [11, 25, 32, 50];
console.log(todosMayoresQueDiez(numerosParaVerificar)); 

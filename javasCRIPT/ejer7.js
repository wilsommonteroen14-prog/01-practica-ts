function todosMayoresQueDiez(numeros) {
    return numeros.every(function (numero) {
        return numero > 10;
    });
}
var numerosParaVerificar = [11, 25, 32, 50];
console.log(todosMayoresQueDiez(numerosParaVerificar));

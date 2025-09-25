function sumarArray(array) {
    return array.reduce(function (acumulador, valor) {
        return acumulador + valor;
    }, 0);
}
var numeros = [1, 2, 3, 4, 5];
var sumaTotal = sumarArray(numeros);
console.log(sumaTotal);

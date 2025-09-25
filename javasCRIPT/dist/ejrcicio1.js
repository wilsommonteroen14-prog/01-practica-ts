var imprimirElementosConIndice = function (array) {
    array.forEach(function (elemento, indice) {
        console.log("\u00CDndice: " + indice + ", Elemento: " + elemento);
    });
};
var numeros = [10, 20, 30, 40, 50];
imprimirElementosConIndice(numeros);

var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var eliminarTercerElemento = function (arr) {
    var copiaArr = __spreadArray([], arr, true);
    copiaArr.splice(2, 1);
    return copiaArr;
};
var letras = ['A', 'B', 'C', 'D', 'E'];
var letrasModificadas = eliminarTercerElemento(letras);
console.log(letrasModificadas);

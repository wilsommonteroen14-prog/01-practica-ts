function unirConGuiones(elementos) {
    return elementos.join('-');
}
// Ejemplo de uso:
var palabras = ["Hola", "mundo", "desde", "TypeScript"];
var frase = unirConGuiones(palabras);
console.log(frase);

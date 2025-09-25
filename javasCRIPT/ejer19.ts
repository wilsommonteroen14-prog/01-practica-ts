function unirConGuiones(elementos: (string | number)[]): string {
  return elementos.join('-');
}

// Ejemplo de uso:
const palabras = ["Hola", "mundo", "desde", "TypeScript"];
const frase = unirConGuiones(palabras);
console.log(frase); 
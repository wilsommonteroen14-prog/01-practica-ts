const stringAArray = (texto: string): string[] => {
  return Array.from(texto);
};


const miString = "Hola";
const arrayDeCaracteres = stringAArray(miString);
console.log(arrayDeCaracteres); 
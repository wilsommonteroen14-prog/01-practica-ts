const eliminarTercerElemento = (arr: any[]): any[] => {
  const copiaArr = [...arr]; 
  copiaArr.splice(2, 1); 
  return copiaArr;
};


const letras = ['A', 'B', 'C', 'D', 'E'];
const letrasModificadas = eliminarTercerElemento(letras);
console.log(letrasModificadas); 
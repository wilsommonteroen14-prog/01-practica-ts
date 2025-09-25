const invertirArray = (arr: any[]): any[] => {
  return [...arr].reverse();
};

const miArray = [1, 2, 3, 4, 5];
const arrayInvertido = invertirArray(miArray);
console.log(arrayInvertido); 
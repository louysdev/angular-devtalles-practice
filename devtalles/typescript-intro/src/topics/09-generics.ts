// Recibe y devuelve el tipo de dato que se le pasa
function whatsMyType<T>(arg: T): T {
  return arg;
}

// Obligar que mande un tipo de dato
const amIString = whatsMyType<string>("Hola Mundo");
const amINumber = whatsMyType(12);
const amIArray = whatsMyType<number[]>([1, 2, 3, 4, 5, 6]);

console.log(amIString.split(" "));
console.log(amINumber.toString());
console.log(amIArray.join("-"));

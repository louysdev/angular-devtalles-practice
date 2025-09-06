// Example 1: Agregar una propiedad

// Se le pasara cualquier tipo de dato que tiene que tener algo, podra crearse un nuevo constructor que aceptara un nuevo indefinido de argumentos de cualquier tipo y que devolvera cualquier objeto.
function properties<T extends { new (...args: any[]): {} }>(
  constructor: T,
  _context: ClassDecoratorContext
) {
  return class extends constructor {
    test = "APROVADO";
  };
}

@properties
class MyClass {
  constructor() {}
}

const instance = new MyClass();
console.log((instance as any).test);

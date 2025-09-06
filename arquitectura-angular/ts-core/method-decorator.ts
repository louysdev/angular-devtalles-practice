// Example 2: Extender como funciona un metodo

type methodDecoratorStructure = (
  // Lo que va recibir
  method: Function,
  context: ClassMethodDecoratorContext
) => PropertyDescriptor | void;

function logMethod(method: Function, context: ClassMethodDecoratorContext) {
  return function (...args: any[]) {
    console.log(`Method ${String(context.name)} called with arguments ${args}`);
    // Va a llamar el metodo ejecutando esta funcion
    const result = method.apply(this, args);
    console.log(`Method ${String(context.name)} returned: ${result}`);
    return result;
  };
}

class Calculadora {
  @logMethod
  sum(a: number, b: number) {
    return a + b;
  }
}

const calc = new Calculadora()
calc.sum(1, 2)
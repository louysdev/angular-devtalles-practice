// Example 3: Extender un parametro

function registrarYModificarArgumentos(
  method: Function,
  context: ClassMethodDecoratorContext
) {  
  return function (...args: any[]) {
    const argsModified = args.map((arg) => {
      typeof arg === "string" ? arg.toLocaleUpperCase() : arg;
    });

    console.log(
      `Method ${String(context.name)} called with argumnets: ${argsModified}`
    );

    return method.apply(this, argsModified);
  }; 
}

class Saludar {
  @registrarYModificarArgumentos
  saludar(parametro: string) {
    console.log(`Hola ${parametro}`);
  }
}
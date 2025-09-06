function classDecorator<T extends {new (...args:any[]): {}}>(constructor: T) {
  return class extends constructor {
    newProperty = "Nueva Propiedad";
    hello = "Hola de nuevo";
  };
}

@classDecorator
// Es una manera de cambiar el comportamiento elegido manteniendo todo igual
@classDecorator
class SuperClass {
  public myProperty: string = "abc123";

  print() {
    console.log("Hola");
  }
}

console.log(SuperClass);

const myClass = new SuperClass();
console.log(myClass);

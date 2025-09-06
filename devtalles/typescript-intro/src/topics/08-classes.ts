class Person {
  // Forma larga
  // public name: String;
  // private address: String;

  // constructor(name: string, address: string) {
  //   this.name = name;
  //   this.address = address;
  // }

  // Forma corta - Inyección de dependencias
  constructor(
    public firstName: string,
    private lastName: string = "No address"
  ) {}
}

// Herencia
// export class Hero extends Person {
//   constructor(
//     public altEgo: string,
//     public age: number,
//     public realName: string
//   ) {
//     super(realName, "New York");
//   }
// }

// Composición
export class Hero {
  constructor(
    public altEgo: string,
    public age: number,
    public realName: string,
    public person: Person
  ) {
    // Composición pero sin depender de la clase
    // this.person = new Person(realName, "New York");
  }
}

const tony = new Person("Tony", "Stark");
const ironman = new Hero("Ironman", 45, "Tony Stark", tony);

// En JS aun asi tiene acceso
console.log(ironman);

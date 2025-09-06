function sum(a: number, b: number): number {
  return a + b;
}
const result = sum(5, 10);

// No son los mismo
const a: [number, number, number] = [1, 2, 3];
const b: number[] = [1, 2, 3];

// Esquema en la que funcionalidad no esta clara
interface User {
  name: string;
  getName: () => string;
  setName: (name: string) => void;
}

interface Alumno extends User {
  curso: string;
}

// Esquema de como crear algo, con funcionalidad
class UserClass {
  private name: string;

  constructor(name: string) {
    this.name = name;
  }

  getName() {
    return this.name;
  }

  setName(name: string) {
    this.name = name;
  }
}

const user: User = {
  name: "John Doe",
  getName: () => {
    return "Pepe";
  },
  setName: (name: string) => {},
};

const userClass = new UserClass("John Doe");

// Esquema de como crear algo con funcionalidades mas alla
type UserType = {
  name: string;
  getName: () => string;
  setName: (name: string) => void;
};

type CompleteUserType = User | Alumno; // | Uno o lo otro, & Ambos

const alumno: CompleteUserType = {
  name: "John Doe",
  getName: () => {
    return "Pepe";
  },
  setName: (name: string) => {},
  curso: "1º",
};

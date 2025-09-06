const skills: string[] = ["TS", "JS", "Angular", ".NET"];

interface Character {
  name: string;
  hp: number;
  skills: string[];
  homeTown?: string;
}

const person: Character = {
  name: "Laetus",
  hp: 100,
  skills: skills,
};

person.homeTown = "Santo Domingo";

console.table(person);

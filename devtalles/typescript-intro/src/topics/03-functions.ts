function addNumbers(a: number, b: number): number {
  return a + b;
}

const multiplyNumbers = (a: number, b: number): number => {
  return a * b;
};

function multiplyWithBase(
  firstNumber: number,
  secondNumber?: number,
  base: number = 2
): number {
  return firstNumber * base;
}

// const resultSum = addNumbers(3, 5);
// const resultMul = multiplyNumbers(3, 5);
// const resultBase = multiplyWithBase(5);

// console.log({ resultSum, resultMul, resultBase });

interface Character {
  name: string;
  hp: number;
  showHp: () => void;
}

const healCharacter = (character: Character, amount: number) => {
  character.hp += amount;
};

const character: Character = {
  name: "Warrior",
  hp: 25,
  showHp() {
    console.log(`HP: ${this.hp}`);
  },
};

healCharacter(character, 20);
character.showHp();
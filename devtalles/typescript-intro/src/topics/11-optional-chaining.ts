interface Passengers {
  name: String;
  children?: string[];
}

const passenger1: Passengers = {
  name: "Luis",
};

const passenger2: Passengers = {
  name: "Maria",
  children: ["Natalia", "Elizabeth"],
};

const returnChildrenNumber = (passenger: Passengers): number => {
  // Si viene úsala si no, manda la otra
  // const howManyChildren = passenger.children?.length || 0;

  if (!passenger.children) return 0;

  // Not null assertion operator - Nunca recibirá un nulo
  const howManyChildren = passenger.children!.length;

  console.log(passenger.name, howManyChildren);

  return howManyChildren;
};

returnChildrenNumber(passenger1);

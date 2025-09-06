import { Component, computed, signal } from '@angular/core';

interface Character {
  id: number;
  name: string;
  power: number;
}

@Component({
  templateUrl: './dragonball-page.component.html',
})
export class DragonBallPageComponent {
  name = signal('');
  power = signal(0);

  characters = signal<Character[]>([
    {
      id: 1,
      name: 'Goku',
      power: 10000,
    },
    // {
    //   id: 2,
    //   name: 'Vegeta',
    //   power: 8000,
    // },
    // {
    //   id: 3,
    //   name: 'Picoro',
    //   power: 5000,
    // },
    // {
    //   id: 4,
    //   name: 'Yamcha',
    //   power: 2000,
    // },
  ]);

  addCharacter() {
    if (!this.name() || !this.power() || this.power() <= 0) return;

    const newCharacter = {
      id: this.characters().length + 1,
      name: this.name(),
      power: this.power(),
    };

    // Actualizar el valor interno de la señal, NO
    // this.characters().push(newCharacter);

    // Actualizar el valor interno de la señal, SI
    this.characters.update((list) => {
      return [...list, newCharacter];
    });

    this.resetFields();
  }

  resetFields() {
    this.name.set('');
    this.power.set(0);
  }

  // powerClasses = computed(() => {
  //   return {
  //     'text-warning': true,
  //   }
  // });
}

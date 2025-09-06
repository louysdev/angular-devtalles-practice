import { effect, Injectable, signal } from '@angular/core';
import { Character } from '../interfaces/character.interface';

function loadFromLocalStorage(): Character[] {
  const characters = localStorage.getItem('characters');
  // Si no hay nada en el local storage, se retorna un arreglo vacio
  return characters ? JSON.parse(characters) : [];
}

// Lugar centralizado de informacion
// A nivel global de la aplicacion
// Se mantiene la informacion a pesar de que se cambie la pantalla
@Injectable({ providedIn: 'root' })
export class DragonBallService {
  characters = signal<Character[]>(loadFromLocalStorage());

  // Solamente tiene un cosa
  saveToLocalStorage = effect(() => {
    localStorage.setItem('characters', JSON.stringify(this.characters()));
  });

  addCharacter(newCharacter: Character): void {
    this.characters.update((list) => [...list, newCharacter]);
  }
}

// Session storage hasta que se cierre
// Local storage hasta que se borre la informacion

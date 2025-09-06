import { UpperCasePipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';

// Se necesitan importar las cosas
@Component({
  templateUrl: './hero-page.component.html',
  imports: [
    UpperCasePipe
  ]
})
export class HeroPageComponent {
  // Señales
  name = signal<string>('Ironman');
  age = signal<number>(45);

  // Señales computadas (solamente son de lectura)
  heroDescription = computed(() => {
    const description = `${this.name()} - ${this.age()}`;
    return description;
  })

  // Manera de capitalizar pero con señales computadas
  // Solo cambia si la señal cambia
  capitalizedName = computed(() => {
    return this.name().toUpperCase();
  })

  // Metodos
  changeHero(): void {
    this.name.set('Spiderman');
    this.age.set(22);
  }

  resetForm(): void {
    this.name.set('Ironman');
    this.age.set(45);
  }

  changeAge(): void {
    this.age.set(60);
  }
}

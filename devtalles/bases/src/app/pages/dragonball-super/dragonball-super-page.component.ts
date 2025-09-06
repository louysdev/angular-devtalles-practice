import { Component, inject } from '@angular/core';
import { CharacterListComponent } from '../../components/dragonball/character-list/character-list.component';
import { AddCharacterComponent } from '../../components/dragonball/add-character/add-character.component';
import { DragonBallService } from '../../services/dragonball.service';

@Component({
  templateUrl: './dragonball-super-page.component.html',
  selector: 'dragonball-super',
  imports: [CharacterListComponent, AddCharacterComponent],
})
export class DragonBallSuperPageComponent {
  // Inyeccion de dependencias, incluso en funciones
  public dragonBallService = inject(DragonBallService);

}

import { Component, input, computed } from '@angular/core';
import type { Character } from '../../../interfaces/character.interface';
@Component({
  selector: 'dragonball-character-list',
  templateUrl: './character-list.component.html',
})
export class CharacterListComponent { 
  characters = input.required<Character[]>();
  listName = input.required<string>();

  powerClasses = computed(() => {
    return {
        'text-danger': this.characters().some(character => character.power > 9000),
        'text-warning': this.characters().some(character => character.power > 8000 && character.power < 9000),
        'text-success': this.characters().some(character => character.power > 7000),
    }
})
}

import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
//import { NgClass } from "@angular/common";
import { Character } from "../../interfaces/character.interface";

@Component({
    templateUrl: './dragonball-page.html',
    changeDetection: ChangeDetectionStrategy.OnPush, 
    //imports: [NgClass]
})
export class DragonballPage {
    name = signal('');
    power = signal(0);
    id = 25;
    addCharacter = () => {
        if(!this.name() || !this.power() || this.power() < 0) return;
        const newCharacter: Character = {
            id: this.characters().length + 1,
            name: this.name(),
            power: this.power()
        }
        this.characters.update(current => [...current, newCharacter]);
        this.resetFields();
        
    }

    resetFields() {
        this.name.set('');
        this.power.set(0);
    }

    characters = signal<Character[]>([
        {
            id: 1,
            name: 'Goku',
            power: 9001
        },
    ]);

    powerClasses = computed(() => {
        return {
            'text-danger': this.characters().some(character => character.power > 9000),
            'text-warning': this.characters().some(character => character.power > 8000),
            'text-success': this.characters().some(character => character.power > 7000),
        }
    })
}
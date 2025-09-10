import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { NgClass } from "@angular/common";

interface Character {
    id: number;
    name: string;
    power: number;
}

@Component({
    templateUrl: './dragonball-page.html',
    changeDetection: ChangeDetectionStrategy.OnPush, 
    imports: [NgClass]
})
export class DragonballPage {
    name = signal('Goku');
    characters = signal<Character[]>([
        {
            id: 1,
            name: 'Goku',
            power: 9001
        },
        {
            id: 2,
            name: 'Vegeta',
            power: 8000
        },        
        {
            id: 3,
            name: 'Piccolo',
            power: 7800
        },
        
        {
            id: 4,
            name: 'Bulma',
            power: 9005
        },
        {
            id: 5,
            name: 'Krilin',
            power: 500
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
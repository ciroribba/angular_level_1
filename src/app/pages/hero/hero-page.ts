import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { UpperCasePipe } from "@angular/common";

@Component({
    templateUrl: './hero-page.html',
    changeDetection: ChangeDetectionStrategy.OnPush, 
    imports: [UpperCasePipe]
})
export class HeroPage {
    name = signal('Iroman');
    age = signal(45);
    // getHeroDescription = () => {
    //     return `${this.name()} - ${this.age()}`;
    // }
    // las señales computed son como las propiedades calculadas en Vue
    // se actualizan cuando sus dependencias cambian
    // se usan para calcular valores que dependen de otras señales
    // se usan para evitar recalcular valores que no han cambiado
    // se usan para mejorar el rendimiento
    // se usan para evitar recalcular valores que no han cambiado
    // son solo lectura
    getHeroDescription = computed(() => {
        const description = `${this.name()} - ${this.age()}`;
        return description;
    })
    // capitalizedName = computed(() => {
    //     return this.name().toUpperCase();
    // })
    changeHero = () => {
        this.name.set('Spiderman');
        this.age.set(22);
    }
    resetForm = () => {
        this.name.set('Iroman');
        this.age.set(45);
    }
    changeAge = () => {
        this.age.set(60);
    }
}

import { ChangeDetectionStrategy, Component, signal } from "@angular/core";

@Component({
    templateUrl: './counter-page.html',
    styleUrls: ['./counter-page.css'],
    changeDetection: ChangeDetectionStrategy.OnPush // onPush es una estrategia de detección de cambios que permite que el componente se actualice solo cuando sea necesario
    // Se evita que se use zone.js que es el que se encarga de detectar los cambios en el DOM y fuerza a usar signals para detectar cambios
    // ya que signals es más eficiente y no requiere el uso de zone.js
})
export class CounterPage {
    counter = signal(0);

    // constructor() {
    //     setInterval(() => {
    //         this.counter.update(current => current + 1);
    //         console.log('counter');
    //     }, 2000);
    // }

    increaseBy(value: number) {
        //this.counter.set(this.counter() + value);
        this.counter.update(current => current + value);
    }
    reset() {
        this.counter.set(0);
    }
}

// Método tradicional (sin signals) hoy se pierden beneficios de reactividad de angular con esta forma
// export class CounterPageComponent {
//     counter = 0; // Propiedad normal, no signal
    
//     increaseBy(value: number) {
//         this.counter += value; // Esto sí funcionaría
//     }
// }
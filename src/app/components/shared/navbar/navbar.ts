import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],// importamos el routerLink para poder usar el routerLink en el navbar | es una directiva que se usa para navegar a una ruta
  templateUrl: './navbar.html'
})
export class Navbar {

}

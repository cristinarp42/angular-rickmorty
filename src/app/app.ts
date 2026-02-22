import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PersonajesComponent } from "./shared/components/personajes/personajes.component";
import { HeaderComponent } from "./shared/components/header/header.component";


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PersonajesComponent, HeaderComponent],
  templateUrl: './app.html',
  styleUrls: []

})
export class App {
  protected readonly title = signal('pruebaAngular');
}

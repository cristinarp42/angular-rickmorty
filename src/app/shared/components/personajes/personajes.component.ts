import { Component, signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Personaje } from '../../../core/models/personaje.model';
import { PersonajesService } from '../../../core/services/personaje.service';

@Component({
  selector: 'app-personajes',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './personajes.component.html'
})
export class PersonajesComponent {

personajes = signal<Personaje[]>([]);

  //Angular crea una instancia del servicio. Con esto lo tendrías listo para usar en el componente. 
  constructor(private personajeService: PersonajesService) {}

  // ngOninit -> hook de Angular. Encargado de que el componente este completamente creado
  // y sus propiedades inicializadas para que se pueda ejecutar lo que hay dentro. 
   ngOnInit(): void {
    // .suscribe(resp => {...}) -> al usar Observables para manejar datos asíncronos,
    // te suscribes a los resultados “escucha la API y cuando me llegue algo, haz esto”. 
    this.personajeService.getPersonajes().subscribe(data => {
      // resp -> datos que llegan de la API
      // this.personajes = resp.results; -> guarda el resulado en personajes
      this.personajes.set(data.results.slice(0, 6));
    });
  }

}

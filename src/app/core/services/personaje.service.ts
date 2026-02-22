import { HttpClient } from '@angular/common/http'; //herramienta de angular para hacer peticiones HTTP
import { Injectable } from '@angular/core'; //crea una clase que pueda ser inyectable en otras
import { Observable } from 'rxjs'; //necesario para trabajar con asíncronías
import { Personaje } from '../models/personaje.model';

//aplicar la etiqueta inyectable en la clase
@Injectable({
    
  providedIn: 'root' //indicamos donde estará disponible el servicio
})


export class PersonajesService {

  private apiUrl = 'https://rickandmortyapi.com/api/character';

  //inyectar el servicio http 
  constructor(private http: HttpClient) {}

  //Observable -> indica que la función va a recibir un objeto que llegará en el futuro
  // <{ results: Personaje[] }>    -> indica que devuelve excactamente un array de tipo personajes
  getPersonajes(): Observable<{ results: Personaje[] }> { 
    
    // <{ results: Personaje[] }>  -> se espera de la api un array de personajes 
    return this.http.get<{ results: Personaje[] }>(this.apiUrl);
  }
}

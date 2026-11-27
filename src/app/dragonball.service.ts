import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface IPersonaje {
  id: number;
  name: string;
  ki: string;
  maxKi: string;
  race: string;
  gender: string;
  description: string;
  image: string;
  affiliation: string;
}

@Injectable({
  providedIn: 'root'
})
export class DragonballService {
  private http = inject(HttpClient);
  private url = 'https://web.dragonball-api.com/api/characters';

  getPersonajes(limit: number = 1000): Observable<any> {
    return this.http.get(`${this.url}?limit=${limit}`);
  }

  getPersonajeDetalle(id: number): Observable<any> {
    return this.http.get(`${this.url}/${id}`);
  }
}
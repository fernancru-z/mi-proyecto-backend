// src/app/services/usuario.service.ts

import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs'; 

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {

  private http = inject(HttpClient); 
  private apiUrl = 'https://jsonplaceholder.typicode.com/users'; // URL de la API de prueba

  getUsuarios(): Observable<any> {
    return this.http.get(this.apiUrl);
  }
}
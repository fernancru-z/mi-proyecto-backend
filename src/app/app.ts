import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { UsuarioService } from './services/usuario.service'; 

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule], 
  template: `
  <main>
    <h1>Usuarios del Backend (Prueba de API)</h1>
    <ul *ngIf="usuarios.length > 0">
      <li *ngFor="let user of usuarios">
        <strong>{{ user.name }}</strong> - {{ user.email }}
      </li>
    </ul>
    <p *ngIf="usuarios.length === 0">Cargando datos...</p>
  </main>
`,
  styleUrl: './app.css'
})
export class AppComponent implements OnInit {
  usuarios: any[] = []; 
  private usuarioService = inject(UsuarioService);

  ngOnInit(): void {
    this.cargarUsuarios();
  }

  cargarUsuarios(): void {
    this.usuarioService.getUsuarios().subscribe({
      next: (data: any) => { 
        this.usuarios = data;
      },
      error: (err: any) => { 
        console.error('Error al cargar datos:', err);
      }
    });
  }
}
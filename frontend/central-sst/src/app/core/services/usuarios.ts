import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface UsuarioAutenticado {
  id: number;
  nome: string;
  email: string;
  perfil: 'Administrador' | 'ProfissionalSST' | 'Trabalhador';
  organizacao_id: number;
  setor_id: number | null;
}

@Injectable({
  providedIn: 'root'
})
export class Usuarios {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:5000/usuarios';

  obterUsuarioAtual(): Observable<UsuarioAutenticado> {
    return this.http.get<UsuarioAutenticado>(
      `${this.apiUrl}/me`
    );
  }
}
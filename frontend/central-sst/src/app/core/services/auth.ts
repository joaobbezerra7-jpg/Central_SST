
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

interface DadosLogin {
  email: string;
  senha: string;
}

interface RespostaLogin {
  token: string;
  usuario: {
    id: number;
    nome: string;
    perfil: 'Administrador' | 'ProfissionalSST' | 'Trabalhador';
    organizacao_id: number;
  };
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:5000';

  entrar(dados: DadosLogin): Observable<RespostaLogin> {
    return this.http.post<RespostaLogin>(
      `${this.apiUrl}/auth/login`,
      dados
    ).pipe(
      tap(resposta => {
        sessionStorage.setItem('token', resposta.token);
        sessionStorage.setItem(
          'usuario',
          JSON.stringify(resposta.usuario)
        );
      })
    );
  }

  obterToken(): string | null {
    return sessionStorage.getItem('token');
  }

  obterUsuario(): RespostaLogin['usuario'] | null {
    const usuario = sessionStorage.getItem('usuario');

    return usuario ? JSON.parse(usuario) : null;
  }

  sair(): void {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('usuario');
  }
}

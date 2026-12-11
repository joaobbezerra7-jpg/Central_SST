import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, switchMap, tap, catchError } from 'rxjs';

export type PerfilUsuario = 'Administrador' | 'ProfissionalSST' | 'Trabalhador';

export interface UsuarioLogado {
  id: number;
  nome: string;
  email?: string;
  perfil: PerfilUsuario;
  organizacao_id: number;
  organizacao_nome?: string;
  setor_id?: number | null;
  setor_nome?: string;
  descricao?: string;
}

interface DadosLogin {
  email: string;
  senha: string;
}

interface RespostaLogin {
  token: string;
  usuario: UsuarioLogado;
}

export interface PermissoesUsuario {
  perfil: PerfilUsuario;
  modulos: string[];
  acoes?: Record<string, string[]>;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);
  private apiUrl = '';

  entrar(dados: DadosLogin): Observable<RespostaLogin> {
    return this.http.post<RespostaLogin>(
      `${this.apiUrl}/auth/login`,
      dados
    ).pipe(
      tap(resposta => {
        sessionStorage.setItem('token', resposta.token);
        sessionStorage.setItem('usuario', JSON.stringify(resposta.usuario));
      }),
      switchMap(resposta =>
        this.carregarPermissoes(resposta.usuario.perfil).pipe(
          tap(perm => sessionStorage.setItem('permissoes', JSON.stringify(perm))),
          switchMap(() => of(resposta))
        )
      )
    );
  }

  carregarPermissoes(perfilFallback?: PerfilUsuario): Observable<PermissoesUsuario> {
    return this.http.get<PermissoesUsuario>(`${this.apiUrl}/usuarios/me/permissoes`).pipe(
      catchError(() => of(this.permissoesPadraoPorPerfil(perfilFallback || 'Trabalhador')))
    );
  }

  obterPermissoes(): PermissoesUsuario {
    const salvo = sessionStorage.getItem('permissoes');
    if (salvo) {
      return JSON.parse(salvo);
    }
    const usuario = this.obterUsuario();
    return this.permissoesPadraoPorPerfil(usuario?.perfil || 'Trabalhador');
  }

  possuiPermissaoModulo(modulo: string): boolean {
    const perm = this.obterPermissoes();
    if (perm.perfil === 'Administrador') return true;
    return perm.modulos.includes(modulo);
  }

  private permissoesPadraoPorPerfil(perfil: PerfilUsuario): PermissoesUsuario {
    if (perfil === 'Administrador') {
      return {
        perfil,
        modulos: ['organizacoes', 'setores', 'usuarios', 'chamados', 'inspecoes', 'checklists', 'nao-conformidades', 'riscos', 'medidas']
      };
    }
    if (perfil === 'ProfissionalSST') {
      return {
        perfil,
        modulos: ['chamados', 'inspecoes', 'checklists', 'nao-conformidades', 'ocorrencias', 'riscos', 'medidas']
      };
    }
    return {
      perfil,
      modulos: ['chamados']
    };
  }

  buscarMeuPerfil(): Observable<UsuarioLogado> {
    return this.http.get<UsuarioLogado>(`${this.apiUrl}/usuarios/me`).pipe(
      tap(usuario => {
        const atual = this.obterUsuario();
        sessionStorage.setItem('usuario', JSON.stringify({ ...atual, ...usuario }));
      })
    );
  }

  atualizarMeuPerfil(dados: {
    nome: string;
    email: string;
    descricao?: string;
    senha_atual?: string;
    nova_senha?: string;
  }): Observable<UsuarioLogado> {
    return this.http.put<UsuarioLogado>(`${this.apiUrl}/usuarios/me`, dados).pipe(
      tap(usuario => {
        const atual = this.obterUsuario();
        sessionStorage.setItem('usuario', JSON.stringify({ ...atual, ...usuario }));
      })
    );
  }

  obterToken(): string | null {
    return sessionStorage.getItem('token');
  }

  obterUsuario(): UsuarioLogado | null {
    const usuario = sessionStorage.getItem('usuario');
    return usuario ? JSON.parse(usuario) : null;
  }

  logout(): Observable<unknown> {
    return this.http.post(`${this.apiUrl}/auth/logout`, {}).pipe(
      catchError(() => of(null)),
      tap(() => this.sair())
    );
  }

  sair(): void {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('usuario');
    sessionStorage.removeItem('permissoes');
  }
}
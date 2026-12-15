import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PerfilUsuario } from './auth';

export type TipoOrganizacao = 'Principal' | 'Parceira';
export type TipoUsuario = 'Interno' | 'Externo';

export interface Organizacao {
  id: number;
  nome: string;
  tipo: TipoOrganizacao;
  cnpj: string;
  ativo: boolean;
  criado_em?: string;
}

export interface Setor {
  id: number;
  organizacao_id: number;
  organizacao_nome?: string;
  nome: string;
  ativo: boolean;
  criado_em?: string;
}

export interface UsuarioSistema {
  id: number;
  nome: string;
  email: string;
  organizacao_id: number;
  organizacao_nome?: string;
  setor_id?: number | null;
  setor_nome?: string;
  tipo: TipoUsuario;
  perfil: PerfilUsuario;
  ativo: boolean;
  descricao?: string | null;
  registro_profissional?: string | null;
  especialidade?: string | null;
  cargo?: string | null;
  data_admissao?: string | null;
  criado_em?: string;
}

@Injectable({
  providedIn: 'root'
})
export class TransversaisService {

  private http = inject(HttpClient);
  private readonly apiUrl = '';

  // ORGANIZAÇÕES
  listarOrganizacoes(filtros?: { tipo?: TipoOrganizacao | ''; ativo?: string }): Observable<Organizacao[]> {
    let params = new HttpParams();
    if (filtros?.tipo) params = params.set('tipo', filtros.tipo);
    if (filtros?.ativo !== undefined && filtros?.ativo !== '') params = params.set('ativo', filtros.ativo);
    return this.http.get<Organizacao[]>(`${this.apiUrl}/organizacoes`, { params });
  }

  criarOrganizacao(dados: Omit<Organizacao, 'id' | 'criado_em'>): Observable<Organizacao> {
    return this.http.post<Organizacao>(`${this.apiUrl}/organizacoes`, dados);
  }

  editarOrganizacao(id: number, dados: Partial<Organizacao>): Observable<Organizacao> {
    return this.http.put<Organizacao>(`${this.apiUrl}/organizacoes/${id}`, dados);
  }

  // SETORES
  listarSetores(filtros?: { organizacao_id?: number | string; ativo?: string }): Observable<Setor[]> {
    let params = new HttpParams();
    if (filtros?.organizacao_id) params = params.set('organizacao_id', String(filtros.organizacao_id));
    if (filtros?.ativo !== undefined && filtros?.ativo !== '') params = params.set('ativo', filtros.ativo);
    return this.http.get<Setor[]>(`${this.apiUrl}/setores`, { params });
  }

  criarSetor(dados: { organizacao_id: number; nome: string; ativo: boolean }): Observable<Setor> {
    return this.http.post<Setor>(`${this.apiUrl}/setores`, dados);
  }

  editarSetor(id: number, dados: Partial<Setor>): Observable<Setor> {
    return this.http.put<Setor>(`${this.apiUrl}/setores/${id}`, dados);
  }

  // USUÁRIOS
  listarUsuarios(filtros?: {
    organizacao_id?: number | string;
    perfil?: PerfilUsuario | '';
    ativo?: string;
  }): Observable<UsuarioSistema[]> {
    let params = new HttpParams();
    if (filtros?.organizacao_id) params = params.set('organizacao_id', String(filtros.organizacao_id));
    if (filtros?.perfil) params = params.set('perfil', filtros.perfil);
    if (filtros?.ativo !== undefined && filtros?.ativo !== '') params = params.set('ativo', filtros.ativo);
    return this.http.get<UsuarioSistema[]>(`${this.apiUrl}/usuarios`, { params });
  }

  criarUsuario(dados: Record<string, unknown>): Observable<UsuarioSistema> {
    return this.http.post<UsuarioSistema>(`${this.apiUrl}/usuarios`, dados);
  }

  editarUsuario(id: number, dados: Record<string, unknown>): Observable<UsuarioSistema> {
    return this.http.put<UsuarioSistema>(`${this.apiUrl}/usuarios/${id}`, dados);
  }
}
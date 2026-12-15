
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Classificação das respostas de cada item
export type ResultadoChecklist =
  | 'Conforme'
  | 'NaoConforme'
  | 'NaoAplicavel';

// Item individual do checklist
export interface ItemChecklist {
  id: number;
  descricao: string;
  obrigatorio: boolean;
  resultado?: ResultadoChecklist;
  observacao?: string;
}

// Modelo de checklist
export interface Checklist {
  id: number;
  organizacao_id?: number;
  titulo: string;
  descricao: string;
  categoria: string;
  versao: number;
  padrao_plataforma: boolean;
  ativo: boolean;
  itens: ItemChecklist[];
  data_criacao?: string;
}

// Dados para cadastrar um checklist
export interface CriarChecklist {
  titulo: string;
  descricao: string;
  categoria: string;
  itens: Omit<ItemChecklist, 'id' | 'resultado' | 'observacao'>[];
}

// Representa uma versão do histórico de um checklist
export interface VersaoChecklist {
  id: number;
  checklist_id: number;
  versao: number;
  titulo: string;
  descricao: string;
  categoria: string;
  itens: ItemChecklist[];
  data_criacao: string;
}

@Injectable({
  providedIn: 'root'
})
export class ChecklistsService {

  private http = inject(HttpClient);

  // Endpoint provisório, aguardando definição do backend.
  private apiUrl = '/checklists';

  listar(): Observable<Checklist[]> {
    return this.http.get<Checklist[]>(this.apiUrl);
  }

  buscarPorId(id: number): Observable<Checklist> {
    return this.http.get<Checklist>(`${this.apiUrl}/${id}`);
  }

  listarVersoes(id: number): Observable<VersaoChecklist[]> {
    return this.http.get<VersaoChecklist[]>(
      `${this.apiUrl}/${id}/versoes`
    );
  }

  criar(dados: CriarChecklist): Observable<Checklist> {
    return this.http.post<Checklist>(this.apiUrl, dados);
  }

  atualizar(
    id: number,
    dados: CriarChecklist
  ): Observable<Checklist> {
    return this.http.put<Checklist>(`${this.apiUrl}/${id}`, dados);
  }
}

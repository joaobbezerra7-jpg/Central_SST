
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Tipos de inspeção
export type TipoInspecao = 'Programada' | 'Extraordinaria';

// Situações da inspeção
export type SituacaoInspecao =
  | 'Pendente'
  | 'Agendada'
  | 'EmAndamento'
  | 'AguardandoValidacao'
  | 'Concluida'
  | 'Cancelada';

export type PeriodicidadeInspecao = 'Unica' | 'Semanal' | 'Quinzenal' | 'Mensal' | 'Trimestral' | 'Anual';

export interface ParticipacaoOrganizacao {
  organizacao_nome: string;
  responsavel_nome: string;
  atividades: string;
}

// Interface principal da inspeção
export interface Inspecao {
  id: number;
  organizacao_id: number;
  organizacao_nome?: string;
  unidade?: string;
  categoria?: string;
  titulo: string;
  descricao: string;
  tipo: TipoInspecao;
  local: string;
  responsavel_id: number;
  responsavel_nome?: string;
  inspetor_executor_id?: number;
  validador_id?: number;
  data_agendada: string;
  situacao: SituacaoInspecao;
  data_criacao?: string;
  checklist_id?: number;
  checklist_versao?: number;
  periodicidade?: PeriodicidadeInspecao;
  sugestao_periodicidade?: string;
  multiorganizacoes?: boolean;
  organizacao_coordenadora?: string;
  participantes?: ParticipacaoOrganizacao[];
  total_nao_conformidades?: number;
  critica?: boolean;
}

// Dados necessários para cadastrar uma inspeção
export interface CriarInspecao {
  titulo: string;
  descricao: string;
  tipo: TipoInspecao;
  local: string;
  responsavel_id: number;
  data_agendada: string;

  checklist_id?: number;
  checklist_versao?: number;
}

export interface AtualizarSituacaoInspecao {
  situacao: SituacaoInspecao;
  justificativa?: string;
}

@Injectable({
  providedIn: 'root'
})
export class InspecoesService {

  private http = inject(HttpClient);

  // Endpoint provisório: será ajustado conforme o contrato do backend.
  private apiUrl = '/inspecoes';

  listar(): Observable<Inspecao[]> {
    return this.http.get<Inspecao[]>(this.apiUrl);
  }

  buscarPorId(id: number): Observable<Inspecao> {
    return this.http.get<Inspecao>(`${this.apiUrl}/${id}`);
  }

  criar(dados: CriarInspecao): Observable<Inspecao> {
    return this.http.post<Inspecao>(this.apiUrl, dados);
  }

  atualizarSituacao(id: number, dados: AtualizarSituacaoInspecao): Observable<Inspecao> {
    return this.http.patch<Inspecao>(`${this.apiUrl}/${id}/situacao`, dados);
  }

  validar(id: number, observacao?: string): Observable<Inspecao> {
    return this.http.patch<Inspecao>(`${this.apiUrl}/${id}/validar`, { observacao });
  }
}

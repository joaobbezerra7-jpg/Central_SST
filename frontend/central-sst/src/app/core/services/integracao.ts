import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Chamado } from './chamados';
import { MedidaControle } from './medidas-controle';

export type SituacaoOcorrencia =
  | 'Comunicada'
  | 'EmInvestigacao'
  | 'Encerrada'
  | 'Reaberta';

export interface Ocorrencia {
  id: number;
  chamado_id?: number | null;
  organizacao_id: number;
  setor_id: number;
  setor_nome?: string;
  trabalhador_id?: number | null;
  trabalhador_nome?: string;
  profissional_sst_id?: number | null;
  profissional_sst_nome?: string;
  origem_tipo?: 'Chamado' | 'Manual';
  tipo: string;
  gravidade_real: string;
  gravidade_potencial: string;
  descricao: string;
  evidencia?: string | null;
  situacao_atual: SituacaoOcorrencia;
  investigacao?: string | null;
  causa_raiz?: string | null;
  risco_id?: number | null;
  criado_em?: string;
  atualizado_em?: string;
}

export interface RelacaoIAIntegracao {
  tipo: 'chamado_ocorrencia' | 'ocorrencia_risco';
  origem_id: number;
  destino_id: number;
}

export interface RespostaRelacoesIA {
  relacoes: RelacaoIAIntegracao[];
  padroes: string[];
  observacoes: string[];
}

export const ROTULOS_SITUACAO_OCORRENCIA: Record<SituacaoOcorrencia, string> = {
  Comunicada: 'Comunicada',
  EmInvestigacao: 'Em investigação',
  Encerrada: 'Encerrada',
  Reaberta: 'Reaberta'
};

@Injectable({
  providedIn: 'root'
})
export class IntegracaoService {

  private http = inject(HttpClient);
  private readonly apiUrl = '';

  // OCORRÊNCIAS (2.1 / 2.2)
  listarOcorrencias(filtros?: {
    situacao_atual?: SituacaoOcorrencia | '';
    chamado_id?: number | string;
  }): Observable<{ itens: Ocorrencia[]; total: number }> {
    let params = new HttpParams();
    if (filtros?.situacao_atual) {
      params = params.set('situacao_atual', filtros.situacao_atual);
    }
    if (filtros?.chamado_id) {
      params = params.set('chamado_id', String(filtros.chamado_id));
    }
    return this.http.get<{ itens: Ocorrencia[]; total: number }>(
      `${this.apiUrl}/ocorrencias`,
      { params }
    );
  }

  buscarOcorrenciaPorId(id: number): Observable<Ocorrencia> {
    return this.http.get<Ocorrencia>(`${this.apiUrl}/ocorrencias/${id}`);
  }

  registrarInvestigacao(
    id: number,
    dados: {
      investigacao: string;
      causa_raiz: string;
      encerrar?: boolean;
    }
  ): Observable<Ocorrencia> {
    return this.http.patch<Ocorrencia>(
      `${this.apiUrl}/ocorrencias/${id}/investigacao`,
      dados
    );
  }

  reabrirOcorrencia(id: number, justificativa: string): Observable<Ocorrencia> {
    return this.http.patch<Ocorrencia>(
      `${this.apiUrl}/ocorrencias/${id}/reabrir`,
      { justificativa }
    );
  }

  // CONSULTAS DINÂMICAS DE NOTIFICAÇÕES
  listarChamadosAbertos(): Observable<Chamado[]> {
    return this.http.get<Chamado[]>(`${this.apiUrl}/notificacoes/chamados-abertos`);
  }

  listarPrazosProximos(): Observable<MedidaControle[]> {
    return this.http.get<MedidaControle[]>(`${this.apiUrl}/notificacoes/prazos-proximos`);
  }

  listarPrazosVencidos(): Observable<MedidaControle[]> {
    return this.http.get<MedidaControle[]>(`${this.apiUrl}/notificacoes/prazos-vencidos`);
  }

  // IA INTEGRADA (GRAZIELLE)
  analisarRelacoesIntegracao(dados: {
    chamados?: unknown[];
    ocorrencias?: unknown[];
    riscos?: unknown[];
  }): Observable<RespostaRelacoesIA> {
    return this.http.post<RespostaRelacoesIA>(
      `${this.apiUrl}/ia/integracao/relacoes`,
      dados
    );
  }

  gerarRelatorioIntegracao(dados: {
    chamados?: unknown[];
    ocorrencias?: unknown[];
    riscos?: unknown[];
    medidas?: unknown[];
  }): Observable<{ relatorio: string }> {
    return this.http.post<{ relatorio: string }>(
      `${this.apiUrl}/ia/integracao/relatorio`,
      dados
    );
  }
}
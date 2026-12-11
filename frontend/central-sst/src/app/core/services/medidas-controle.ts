import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { NivelRisco } from './riscos';

export type HierarquiaControle =
  | 'Eliminacao'
  | 'Substituicao'
  | 'Engenharia'
  | 'Administrativa'
  | 'EPI';

export type SituacaoMedidaControle =
  | 'Pendente'
  | 'EmAndamento'
  | 'Concluida'
  | 'Verificada'
  | 'Cancelada';

export type ResultadoVerificacaoEficacia =
  | 'Adequada'
  | 'ParcialmenteAdequada'
  | 'Inadequada';

export interface MedidaControle {
  id: number;
  risco_id: number;
  descricao: string;
  hierarquia: HierarquiaControle;
  responsavel_id: number;
  responsavel_nome?: string;
  prazo: string;
  prioridade: NivelRisco;
  situacao: SituacaoMedidaControle;
  obrigatoria?: boolean;
  evidencia?: string | null;
  resultado_verificacao?: ResultadoVerificacaoEficacia | null;
  justificativa_verificacao?: string | null;
  data_verificacao?: string | null;
  criado_em?: string;
  atualizado_em?: string;
}

export interface FiltrosMedidasControle {
  situacao?: SituacaoMedidaControle | '';
  responsavel_id?: number | string;
}

export interface CriarMedidaControle {
  descricao: string;
  hierarquia: HierarquiaControle;
  responsavel_id: number;
  prazo: string;
  prioridade: NivelRisco;
  evidencia?: string;
}

export interface EditarMedidaControle {
  descricao: string;
  hierarquia: HierarquiaControle;
  responsavel_id: number;
  prazo: string;
  prioridade: NivelRisco;
  situacao: SituacaoMedidaControle;
  evidencia?: string;
}

export const ROTULOS_HIERARQUIA_CONTROLE: Record<HierarquiaControle, string> = {
  Eliminacao: '1. Eliminação',
  Substituicao: '2. Substituição',
  Engenharia: '3. Engenharia',
  Administrativa: '4. Administrativa',
  EPI: '5. EPI'
};

export const ROTULOS_SITUACAO_MEDIDA: Record<SituacaoMedidaControle, string> = {
  Pendente: 'Pendente',
  EmAndamento: 'Em andamento',
  Concluida: 'Concluída',
  Verificada: 'Verificada',
  Cancelada: 'Cancelada'
};

export const ROTULOS_RESULTADO_EFICACIA: Record<ResultadoVerificacaoEficacia, string> = {
  Adequada: 'Adequada',
  ParcialmenteAdequada: 'Parcialmente adequada',
  Inadequada: 'Inadequada'
};

@Injectable({
  providedIn: 'root'
})
export class MedidasControleService {

  private http = inject(HttpClient);
  private readonly baseUrl = '/riscos';

  listar(riscoId: number, filtros?: FiltrosMedidasControle): Observable<{ itens: MedidaControle[]; total: number }> {
    let params = new HttpParams();

    if (filtros?.situacao) {
      params = params.set('situacao', filtros.situacao);
    }
    if (filtros?.responsavel_id) {
      params = params.set('responsavel_id', String(filtros.responsavel_id));
    }

    return this.http.get<{ itens: MedidaControle[]; total: number }>(
      `${this.baseUrl}/${riscoId}/medidas`,
      { params }
    );
  }

  criar(riscoId: number, dados: CriarMedidaControle): Observable<{ medida: MedidaControle }> {
    return this.http.post<{ medida: MedidaControle }>(
      `${this.baseUrl}/${riscoId}/medidas`,
      dados
    );
  }

  editar(riscoId: number, medidaId: number, dados: EditarMedidaControle): Observable<{ medida: MedidaControle }> {
    return this.http.put<{ medida: MedidaControle }>(
      `${this.baseUrl}/${riscoId}/medidas/${medidaId}`,
      dados
    );
  }

  verificarEficacia(
    riscoId: number,
    medidaId: number,
    dados: {
      resultado_verificacao: ResultadoVerificacaoEficacia;
      justificativa_verificacao: string;
    }
  ): Observable<{ medida: MedidaControle }> {
    return this.http.patch<{ medida: MedidaControle }>(
      `${this.baseUrl}/${riscoId}/medidas/${medidaId}/verificar`,
      dados
    );
  }

  cancelar(
    riscoId: number,
    medidaId: number,
    justificativa: string
  ): Observable<{ medida: MedidaControle }> {
    return this.http.patch<{ medida: MedidaControle }>(
      `${this.baseUrl}/${riscoId}/medidas/${medidaId}/cancelar`,
      { justificativa }
    );
  }
}
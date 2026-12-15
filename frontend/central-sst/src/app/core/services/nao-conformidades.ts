import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Gravidade do achado
export type GravidadeNaoConformidade =
  | 'Baixa'
  | 'Media'
  | 'Alta'
  | 'Critica';

// Tipo de tratamento do achado
export type TipoTratamento =
  | 'Observacao'
  | 'Encaminhamento';

// Situação do achado
export type SituacaoNaoConformidade =
  | 'Aberta'
  | 'EmTratamento'
  | 'AguardandoRetorno'
  | 'Resolvida'
  | 'Cancelada';

// Registro de uma não conformidade
export interface NaoConformidade {
  id: number;
  inspecao_id: number;
  item_checklist_id?: number;

  titulo: string;
  descricao: string;

  gravidade: GravidadeNaoConformidade;
  tipo_tratamento: TipoTratamento;
  situacao: SituacaoNaoConformidade;

  acao_recomendada?: string;
  observacao_retorno?: string;

  risco_id?: number;

  responsavel_id?: number;
  responsavel_nome?: string;

  data_criacao?: string;
  data_atualizacao?: string;
}

// Dados para registrar um achado
export interface CriarNaoConformidade {
  inspecao_id: number;
  item_checklist_id?: number;

  titulo: string;
  descricao: string;

  gravidade: GravidadeNaoConformidade;
  tipo_tratamento: TipoTratamento;

  acao_recomendada?: string;
  risco_id?: number;
}

// Dados para atualizar tratamento e retorno
export interface AtualizarTratamentoNaoConformidade {
  tipo_tratamento: TipoTratamento;
  situacao: SituacaoNaoConformidade;
  responsavel_id?: number;
  observacao_retorno?: string;
}

@Injectable({
  providedIn: 'root'
})
export class NaoConformidadesService {

  private http = inject(HttpClient);

  // Endpoint provisório, aguardando definição do backend.
  private apiUrl = '/nao-conformidades';

  listar(): Observable<NaoConformidade[]> {
    return this.http.get<NaoConformidade[]>(this.apiUrl);
  }

  listarPorInspecao(
    inspecaoId: number
  ): Observable<NaoConformidade[]> {
    return this.http.get<NaoConformidade[]>(
      `${this.apiUrl}/inspecao/${inspecaoId}`
    );
  }

  buscarPorId(id: number): Observable<NaoConformidade> {
    return this.http.get<NaoConformidade>(
      `${this.apiUrl}/${id}`
    );
  }

  criar(
    dados: CriarNaoConformidade
  ): Observable<NaoConformidade> {
    return this.http.post<NaoConformidade>(
      this.apiUrl,
      dados
    );
  }

  atualizarTratamento(
    id: number,
    dados: AtualizarTratamentoNaoConformidade
  ): Observable<NaoConformidade> {
    return this.http.patch<NaoConformidade>(
      `${this.apiUrl}/${id}/tratamento`,
      dados
    );
  }
}

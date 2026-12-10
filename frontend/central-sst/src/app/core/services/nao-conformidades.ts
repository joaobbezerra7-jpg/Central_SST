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

// Situa├º├úo do achado
export type SituacaoNaoConformidade =
  | 'Aberta'
  | 'EmTratamento'
  | 'AguardandoRetorno'
  | 'Resolvida'
  | 'Cancelada';

// Registro de uma n├úo conformidade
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

@Injectable({
  providedIn: 'root'
})
export class NaoConformidadesService {

  private http = inject(HttpClient);

  // Endpoint provis├│rio, aguardando defini├º├úo do backend.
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
}

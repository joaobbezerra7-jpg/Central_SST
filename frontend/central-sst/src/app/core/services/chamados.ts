
import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

// Tipos de chamados
export type TipoChamado =
  | 'Momento'
  | 'Protocolo_Programado'
  | 'Protocolo_Nao_Programado';

// Níveis de urgência
export type UrgenciaChamado =
  | 'Baixa'
  | 'Media'
  | 'Alta'
  | 'Critica';

// Situações possíveis
export type SituacaoChamado =
  | 'Aberto'
  | 'EmAvaliacao'
  | 'AguardandoInspecao'
  | 'EmInspecao'
  | 'Resolvido'
  | 'ConvertidoEmOcorrencia'
  | 'Cancelado';

// Dados de um chamado
export interface Chamado {
  id: number;
  organizacao_id: number;
  setor_id: number;
  local: string;
  descricao: string;
  tipo: TipoChamado;
  urgencia: UrgenciaChamado;
  situacao_atual: SituacaoChamado;
  trabalhador_id: number;
  profissional_sst_id?: number | null;
  data_abertura: string;
  evidencia?: string | null;
  comentarios?: string | null;

  data_avaliacao?: string | null;
  data_resolucao?: string | null;
  decisao?: 'AnaliseRemota' | 'InspecaoFisica' | null;
  justificativa_avaliacao?: string | null;
  ocorrencia_id?: number | null;

  trabalhador_nome?: string;
}

// Dados para abrir um chamado
export interface NovoChamado {
  organizacao_id: number;
  setor_id: number;
  local: string;
  descricao: string;
  tipo: TipoChamado;
  urgencia: UrgenciaChamado;
  evidencia?: string;
}

// Filtros da listagem
export interface FiltrosChamados {
  situacao_atual?: SituacaoChamado;
  urgencia?: UrgenciaChamado;
  data_inicio?: string;
  data_fim?: string;
  pagina?: number;
  tamanho?: number;
}

// Resposta da listagem
export interface RespostaChamados {
  itens: Chamado[];
  total: number;
  pagina: number;
}

// Dados da ocorrência criada durante uma avaliação
export interface DadosOcorrencia {
  tipo: string;
  gravidade_real: string;
  gravidade_potencial: string;
  descricao: string;
}

// Dados da avaliação
export interface AvaliacaoChamado {
  decisao: 'AnaliseRemota' | 'InspecaoFisica';
  justificativa: string;
  data_inspecao_agendada?: string;
  criar_ocorrencia?: boolean;
  ocorrencia?: DadosOcorrencia;
}

// Dados para converter chamado em ocorrência
export interface NovaOcorrencia {
  tipo: string;
  gravidade_real: string;
  gravidade_potencial: string;
  descricao: string;
  evidencia?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ChamadosService {

  private http = inject(HttpClient);

  private readonly apiUrl = '/chamados';

  // Listar chamados
  listar(filtros?: FiltrosChamados): Observable<RespostaChamados> {

    let params = new HttpParams();

    if (filtros) {
      Object.entries(filtros).forEach(([chave, valor]) => {
        if (valor !== undefined && valor !== null && valor !== '') {
          params = params.set(chave, String(valor));
        }
      });
    }

    return this.http.get<RespostaChamados>(
      this.apiUrl,
      { params }
    );
  }

  // Buscar detalhes de um chamado
  buscarPorId(id: number): Observable<Chamado> {
    return this.http.get<Chamado>(
      `${this.apiUrl}/${id}`
    );
  }

  // Abrir um novo chamado
  criar(dados: NovoChamado): Observable<{
    id: number;
    situacao_atual: SituacaoChamado;
  }> {
    return this.http.post<{
      id: number;
      situacao_atual: SituacaoChamado;
    }>(this.apiUrl, dados);
  }

  // Avaliar um chamado
  avaliar(
    id: number,
    dados: AvaliacaoChamado
  ): Observable<{
    situacao_atual: SituacaoChamado;
    ocorrencia_id?: number;
  }> {
    return this.http.patch<{
      situacao_atual: SituacaoChamado;
      ocorrencia_id?: number;
    }>(
      `${this.apiUrl}/${id}/avaliar`,
      dados
    );
  }

  // Alterar a situação do chamado
  transicionar(
    id: number,
    dados: {
      de: SituacaoChamado;
      para: SituacaoChamado;
      justificativa?: string;
    }
  ): Observable<{
    situacao_atual: SituacaoChamado;
  }> {
    return this.http.patch<{
      situacao_atual: SituacaoChamado;
    }>(
      `${this.apiUrl}/${id}/transicao`,
      dados
    );
  }

  // Converter chamado em ocorrência
  converterEmOcorrencia(
    id: number,
    dados: NovaOcorrencia
  ): Observable<{
    ocorrencia_id: number;
  }> {
    return this.http.post<{
      ocorrencia_id: number;
    }>(
      `${this.apiUrl}/${id}/ocorrencia`,
      dados
    );
  }
}

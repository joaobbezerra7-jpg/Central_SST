import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export type OrigemRisco = 'Chamado' | 'Ocorrencia' | 'Manual';

export type SituacaoRisco =
  | 'EmIdentificacao'
  | 'EmAvaliacao'
  | 'Ativo'
  | 'EmTratamento'
  | 'Controlado'
  | 'ReavaliacaoNecessaria'
  | 'Inativado'
  | 'Encerrado';

export type NivelRisco = 'Baixa' | 'Media' | 'Alta' | 'Critica';

export interface Risco {
  id: number;
  origem_tipo: OrigemRisco;
  origem_id?: number | null;
  justificativa_origem?: string | null;
  organizacao_id: number;
  setor_id: number;
  setor_nome?: string;
  situacao_atual: SituacaoRisco;
  perigo: string;
  pessoas_expostas: string;
  consequencias: string;
  probabilidade: NivelRisco;
  severidade: NivelRisco;
  classificacao: NivelRisco;
  evidencia?: string | null;
  comentarios?: string | null;
  data_proxima_reavaliacao?: string | null;
  criado_por: number;
  criado_por_nome?: string;
  criado_em: string;
  atualizado_em?: string;
}

export interface MedidaControleResumo {
  id: number;
  descricao: string;
  responsavel_nome?: string;
  prazo: string;
  prioridade: NivelRisco;
  situacao: string;
  eficacia_verificada?: boolean;
}

export interface OcorrenciaOrigemResumo {
  id: number;
  tipo: string;
  gravidade_real?: string;
  gravidade_potencial?: string;
  descricao: string;
}

export interface DetalheRiscoResposta {
  risco: Risco;
  medidas: MedidaControleResumo[];
  ocorrencia?: OcorrenciaOrigemResumo | null;
}

export interface FiltrosRiscos {
  situacao_atual?: SituacaoRisco | '';
  classificacao?: NivelRisco | '';
  setor?: string;
  data_inicio?: string;
  data_fim?: string;
  pagina?: number;
  tamanho?: number;
}

export interface RespostaListaRiscos {
  itens: Risco[];
  total: number;
  pagina: number;
}

export interface CriarRiscoManual {
  perigo: string;
  pessoas_expostas: string;
  consequencias: string;
  probabilidade: NivelRisco;
  severidade: NivelRisco;
  classificacao: NivelRisco;
  justificativa_origem: string;
  evidencia?: string;
}

export interface CriarRiscoOcorrencia {
  ocorrencia_id: number;
  perigo: string;
  pessoas_expostas: string;
  consequencias: string;
  probabilidade: NivelRisco;
  severidade: NivelRisco;
  classificacao: NivelRisco;
  evidencia?: string;
}

export interface AtualizarAvaliacaoRisco {
  perigo: string;
  pessoas_expostas: string;
  consequencias: string;
  probabilidade: NivelRisco;
  severidade: NivelRisco;
  classificacao: NivelRisco;
  evidencia?: string;
  comentarios?: string;
  data_proxima_reavaliacao?: string | null;
}

export interface TransicaoPermitida {
  codigo: string;
  para: SituacaoRisco;
  rotulo: string;
  exclusivaAdmin?: boolean;
  alertaPreCondicao?: string;
}

export interface AnaliseIARisco {
  resumo: string;
  lacunas: string[];
  relacoes: string[];
  observacoes: string[];
}

export const ROTULOS_SITUACAO_RISCO: Record<SituacaoRisco, string> = {
  EmIdentificacao: 'Em identificação',
  EmAvaliacao: 'Em avaliação',
  Ativo: 'Ativo',
  EmTratamento: 'Em tratamento',
  Controlado: 'Controlado',
  ReavaliacaoNecessaria: 'Reavaliação necessária',
  Inativado: 'Inativado',
  Encerrado: 'Encerrado'
};

// Máquina de estados (ADR-0001 — 8 estados, 15 transições)
export const TRANSICOES_RISCO: Record<SituacaoRisco, TransicaoPermitida[]> = {
  EmIdentificacao: [
    { codigo: 'T1', para: 'EmAvaliacao', rotulo: 'Enviar para avaliação' },
    { codigo: 'T2', para: 'Inativado', rotulo: 'Inativar risco' }
  ],
  EmAvaliacao: [
    { codigo: 'T3', para: 'Ativo', rotulo: 'Confirmar avaliação (Ativar)' },
    { codigo: 'T4', para: 'Inativado', rotulo: 'Inativar risco' }
  ],
  Ativo: [
    { codigo: 'T5', para: 'EmTratamento', rotulo: 'Iniciar tratamento' },
    {
      codigo: 'T6',
      para: 'Controlado',
      rotulo: 'Marcar como controlado',
      alertaPreCondicao: 'Exige medidas obrigatórias concluídas, eficácia verificada e reavaliação programada.'
    },
    { codigo: 'T7', para: 'Inativado', rotulo: 'Inativar risco' }
  ],
  EmTratamento: [
    {
      codigo: 'T8',
      para: 'Controlado',
      rotulo: 'Concluir tratamento (Controlado)',
      alertaPreCondicao: 'Exige medidas obrigatórias concluídas, eficácia verificada e reavaliação programada.'
    },
    { codigo: 'T9', para: 'Ativo', rotulo: 'Retornar para Ativo' }
  ],
  Controlado: [
    { codigo: 'T10', para: 'ReavaliacaoNecessaria', rotulo: 'Solicitar reavaliação' },
    {
      codigo: 'T13',
      para: 'Encerrado',
      rotulo: 'Encerrar risco',
      alertaPreCondicao: 'Exige perigo eliminado ou atividade extinta, sem medidas pendentes e ausência de exposição.'
    }
  ],
  ReavaliacaoNecessaria: [
    { codigo: 'T11', para: 'EmAvaliacao', rotulo: 'Iniciar reavaliação' },
    { codigo: 'T12', para: 'Inativado', rotulo: 'Inativar risco' }
  ],
  Inativado: [
    { codigo: 'T14', para: 'EmIdentificacao', rotulo: 'Reativar para identificação' }
  ],
  Encerrado: [
    {
      codigo: 'T15',
      para: 'ReavaliacaoNecessaria',
      rotulo: 'Reabrir risco encerrado (Excepcional)',
      exclusivaAdmin: true,
      alertaPreCondicao: 'Ação excepcional exclusiva de Administrador. Preserva todo o histórico.'
    }
  ]
};

@Injectable({
  providedIn: 'root'
})
export class RiscosService {

  private http = inject(HttpClient);
  private readonly apiUrl = '/riscos';
  private readonly iaUrl = '/ia/riscos';

  listar(filtros?: FiltrosRiscos): Observable<RespostaListaRiscos> {
    let params = new HttpParams();

    if (filtros) {
      Object.entries(filtros).forEach(([chave, valor]) => {
        if (valor !== undefined && valor !== null && valor !== '') {
          params = params.set(chave, String(valor));
        }
      });
    }

    return this.http.get<RespostaListaRiscos>(this.apiUrl, { params });
  }

  buscarPorId(id: number): Observable<DetalheRiscoResposta> {
    return this.http.get<DetalheRiscoResposta>(`${this.apiUrl}/${id}`);
  }

  criarManual(dados: CriarRiscoManual): Observable<{ id: number; situacao_atual: SituacaoRisco }> {
    return this.http.post<{ id: number; situacao_atual: SituacaoRisco }>(this.apiUrl, dados);
  }

  criarDeOcorrencia(dados: CriarRiscoOcorrencia): Observable<{ id: number; situacao_atual: SituacaoRisco }> {
    return this.http.post<{ id: number; situacao_atual: SituacaoRisco }>(this.apiUrl, dados);
  }

  atualizarAvaliacao(id: number, dados: AtualizarAvaliacaoRisco): Observable<{ risco: Risco }> {
    return this.http.put<{ risco: Risco }>(`${this.apiUrl}/${id}`, dados);
  }

  transicionar(
    id: number,
    dados: { de: SituacaoRisco; para: SituacaoRisco; justificativa: string }
  ): Observable<{ situacao_atual: SituacaoRisco }> {
    return this.http.patch<{ situacao_atual: SituacaoRisco }>(
      `${this.apiUrl}/${id}/transicao`,
      dados
    );
  }

  reabrir(id: number, justificativa: string): Observable<{ situacao_atual: SituacaoRisco }> {
    return this.http.patch<{ situacao_atual: SituacaoRisco }>(
      `${this.apiUrl}/${id}/reabrir`,
      { justificativa }
    );
  }

  gerarAnaliseIA(id: number): Observable<AnaliseIARisco> {
    return this.http.post<AnaliseIARisco>(`${this.iaUrl}/${id}/analise`, {});
  }

  gerarRelatorioIA(id: number): Observable<{ relatorio: string }> {
    return this.http.post<{ relatorio: string }>(`${this.iaUrl}/${id}/relatorio`, {});
  }
}
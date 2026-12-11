import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Resultado de cada item da inspeção
export type ResultadoItemInspecao =
  | 'Conforme'
  | 'NaoConforme'
  | 'NaoAplicavel'
  | '';

// Gravidade de um achado
export type GravidadeAchado =
  | 'Baixa'
  | 'Media'
  | 'Alta'
  | 'Critica';

// Evidência anexada a um item
export interface EvidenciaInspecao {
  nome: string;
  tipo: 'Foto' | 'Documento' | 'Video';
  autor: string;
  data_hora: string;
  arquivo: File;
}

// Resposta registrada para cada item
export interface RespostaItemInspecao {
  item_checklist_id: number;
  resultado: ResultadoItemInspecao;
  observacao: string;
  gravidade?: GravidadeAchado;
  acao_recomendada?: string;
  risco_id?: number;
  evidencias?: EvidenciaInspecao[];
}

// Dados enviados ao finalizar a execução
export interface FinalizarExecucaoInspecao {
  inspecao_id: number;
  checklist_id?: number;
  checklist_versao?: number;
  observacao_geral?: string;
  respostas: RespostaItemInspecao[];
}

@Injectable({
  providedIn: 'root'
})
export class ExecucoesInspecoesService {

  private http = inject(HttpClient);

  // Endpoint provisório, aguardando o contrato do backend.
  private apiUrl = '/execucoes-inspecoes';

  buscarPorInspecao(
    inspecaoId: number
  ): Observable<FinalizarExecucaoInspecao> {
    return this.http.get<FinalizarExecucaoInspecao>(
      `${this.apiUrl}/inspecao/${inspecaoId}`
    );
  }

  finalizar(
    dados: FinalizarExecucaoInspecao
  ): Observable<FinalizarExecucaoInspecao> {
    return this.http.post<FinalizarExecucaoInspecao>(
      this.apiUrl,
      dados
    );
  }
}

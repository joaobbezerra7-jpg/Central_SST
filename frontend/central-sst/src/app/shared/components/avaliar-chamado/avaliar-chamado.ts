
import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  ChamadosService,
  Chamado,
  AvaliacaoChamado
} from '../../../core/services/chamados';

@Component({
  selector: 'app-avaliar-chamado',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './avaliar-chamado.html',
  styleUrl: './avaliar-chamado.css'
})
export class AvaliarChamado {

  private chamadosService = inject(ChamadosService);

  @Input() chamado: Chamado | null = null;

  @Output() fechar = new EventEmitter<void>();
  @Output() avaliacaoConcluida = new EventEmitter<void>();

  decisao: 'AnaliseRemota' | 'InspecaoFisica' = 'AnaliseRemota';

  justificativa = '';
  dataInspecaoAgendada = '';

  criarOcorrencia = false;

  tipoOcorrencia = '';
  gravidadeReal = '';
  gravidadePotencial = '';
  descricaoOcorrencia = '';

  carregando = false;
  erro = '';

  fecharFormulario(): void {
    this.fechar.emit();
  }

  salvarAvaliacao(): void {

    this.erro = '';

    if (!this.chamado) {
      this.erro = 'Não foi possível identificar o chamado.';
      return;
    }

    if (!this.justificativa.trim()) {
      this.erro = 'Informe a justificativa da avaliação.';
      return;
    }

    if (
      this.decisao === 'InspecaoFisica' &&
      !this.dataInspecaoAgendada
    ) {
      this.erro = 'Informe a data agendada para a inspeção.';
      return;
    }

    if (
      this.decisao === 'InspecaoFisica' &&
      this.dataInspecaoAgendada < new Date().toISOString().split('T')[0]
    ) {
      this.erro = 'A data da inspeção não pode ser anterior à data atual.';
      return;
    }

    if (
      this.decisao === 'AnaliseRemota' &&
      this.criarOcorrencia
    ) {
      if (
        !this.tipoOcorrencia.trim() ||
        !this.gravidadeReal.trim() ||
        !this.gravidadePotencial.trim() ||
        !this.descricaoOcorrencia.trim()
      ) {
        this.erro = 'Preencha todos os campos da ocorrência.';
        return;
      }
    }

    const dados: AvaliacaoChamado = {
      decisao: this.decisao,
      justificativa: this.justificativa.trim(),
      data_inspecao_agendada:
        this.decisao === 'InspecaoFisica'
          ? this.dataInspecaoAgendada
          : undefined,
      criar_ocorrencia:
        this.decisao === 'AnaliseRemota'
          ? this.criarOcorrencia
          : false,
      ocorrencia:
        this.decisao === 'AnaliseRemota' && this.criarOcorrencia
          ? {
              tipo: this.tipoOcorrencia.trim(),
              gravidade_real: this.gravidadeReal.trim(),
              gravidade_potencial: this.gravidadePotencial.trim(),
              descricao: this.descricaoOcorrencia.trim()
            }
          : undefined
    };

    this.carregando = true;

    this.chamadosService
      .avaliar(this.chamado.id, dados)
      .subscribe({
        next: () => {
          this.carregando = false;
          this.avaliacaoConcluida.emit();
          this.fechar.emit();
        },
        error: (e) => {
          console.error('Erro ao avaliar chamado:', e);

          this.erro =
            'Não foi possível salvar a avaliação. Tente novamente.';

          this.carregando = false;
        }
      });
  }

  get dataMinimaInspecao(): string {
    const agora = new Date();
  
    const ano = agora.getFullYear();
    const mes = String(agora.getMonth() + 1).padStart(2, '0');
    const dia = String(agora.getDate()).padStart(2, '0');
    const hora = String(agora.getHours()).padStart(2, '0');
    const minuto = String(agora.getMinutes()).padStart(2, '0');
  
    return `${ano}-${mes}-${dia}T${hora}:${minuto}`;
  }
}

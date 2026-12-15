
import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ChamadosService,
  Chamado,
  SituacaoChamado
} from '../../../core/services/chamados';

@Component({
  selector: 'app-detalhe-chamado',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './detalhe-chamado.html',
  styleUrl: './detalhe-chamado.css'
})
export class DetalheChamado implements OnChanges {

  private chamadosService = inject(ChamadosService);

  @Input() chamadoId: number | null = null;
  @Output() fechar = new EventEmitter<void>();

  chamado: Chamado | null = null;
  carregando = false;
  erro = '';

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['chamadoId']) {
      if (this.chamadoId !== null) {
        this.buscarDetalhes();
      } else {
        this.chamado = null;
        this.erro = '';
        this.carregando = false;
      }
    }
  }

  buscarDetalhes(): void {
    if (this.chamadoId === null) return;

    this.carregando = true;
    this.erro = '';
    this.chamado = null;

    this.chamadosService.buscarPorId(this.chamadoId).subscribe({
      next: (resposta) => {
        this.chamado = resposta;
        this.carregando = false;
      },
      error: (erro) => {
        console.error('Erro ao buscar detalhes:', erro);
        this.erro = 'Não foi possível carregar os detalhes do chamado.';
        this.carregando = false;
      }
    });
  }

  fecharDrawer(): void {
    this.fechar.emit();
  }

  obterNomeSituacao(situacao: SituacaoChamado): string {
    const nomes: Record<SituacaoChamado, string> = {
      Aberto: 'Aberto',
      EmAvaliacao: 'Em avaliação',
      AguardandoInspecao: 'Aguardando inspeção',
      EmInspecao: 'Em inspeção',
      Resolvido: 'Resolvido',
      ConvertidoEmOcorrencia: 'Convertido em ocorrência',
      Cancelado: 'Cancelado'
    };

    return nomes[situacao];
  }

  obterNomeTipo(tipo: string): string {
    const nomes: Record<string, string> = {
      Momento: 'Momento',
      Protocolo_Programado: 'Protocolo programado',
      Protocolo_Nao_Programado: 'Protocolo não programado'
    };

    return nomes[tipo] ?? tipo;
  }

  obterNomeUrgencia(urgencia: string): string {
    const nomes: Record<string, string> = {
      Baixa: 'Baixa',
      Media: 'Média',
      Alta: 'Alta',
      Critica: 'Crítica'
    };

    return nomes[urgencia] ?? urgencia;
  }
}

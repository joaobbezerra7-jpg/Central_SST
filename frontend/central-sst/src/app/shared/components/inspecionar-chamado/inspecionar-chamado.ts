
import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  ChamadosService,
  Chamado
} from '../../../core/services/chamados';

@Component({
  selector: 'app-inspecionar-chamado',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './inspecionar-chamado.html',
  styleUrl: './inspecionar-chamado.css'
})
export class InspecionarChamado {

  private chamadosService = inject(ChamadosService);

  @Input() chamado: Chamado | null = null;

  @Output() fechar = new EventEmitter<void>();
  @Output() inspecaoIniciada = new EventEmitter<void>();

  carregando = false;
  erro = '';

  iniciarInspecao(): void {

    this.erro = '';

    if (!this.chamado) {
      this.erro = 'Não foi possível identificar o chamado.';
      return;
    }

    if (this.chamado.situacao_atual !== 'AguardandoInspecao') {
      this.erro = 'Este chamado não está aguardando inspeção.';
      return;
    }

    this.carregando = true;

    this.chamadosService.transicionar(
      this.chamado.id,
      {
        de: 'AguardandoInspecao',
        para: 'EmInspecao',
        justificativa: 'Inspeção física iniciada.'
      }
    ).subscribe({
      next: () => {
        this.carregando = false;
        this.inspecaoIniciada.emit();
        this.fechar.emit();
      },
      error: (e) => {
        console.error('Erro ao iniciar inspeção:', e);

        this.erro = 'Não foi possível iniciar a inspeção.';
        this.carregando = false;
      }
    });
  }

  fecharFormulario(): void {
    this.fechar.emit();
  }
}

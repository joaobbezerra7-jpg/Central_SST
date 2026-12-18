import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import {
  ChamadosService,
  Chamado,
  SituacaoChamado
} from '../../../core/services/chamados';

import { AbrirChamado } from '../../../shared/components/abrir-chamado/abrir-chamado';
import { DetalheChamado } from '../../../shared/components/detalhe-chamado/detalhe-chamado';

@Component({
  selector: 'app-meus-chamados',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, AbrirChamado, DetalheChamado],
  templateUrl: './meus-chamados.html',
  styleUrl: './meus-chamados.css'
})
export class MeusChamados implements OnInit {

  private chamadosService = inject(ChamadosService);
  private route = inject(ActivatedRoute);

  chamados: Chamado[] = [];
  carregando = false;
  erro = '';

  situacaoSelecionada: SituacaoChamado | '' = '';
  dataInicio = '';
  dataFim = '';

  mostrarFormulario = false;

  chamadoSelecionadoId: number | null = null;

  ngOnInit(): void {
    this.route.queryParamMap.subscribe((params) => {
      if (params.get('novo') === '1') {
        this.mostrarFormulario = true;
      }
    });

    this.listarChamados();
  }

  listarChamados(): void {
    this.carregando = true;
    this.erro = '';

    this.chamadosService.listar({
      situacao_atual: this.situacaoSelecionada || undefined,
      data_inicio: this.dataInicio || undefined,
      data_fim: this.dataFim || undefined
    }).subscribe({
      next: (resposta) => {
        this.chamados = resposta.itens;
        this.carregando = false;
      },
      error: (erro) => {
        console.error('Erro ao buscar chamados:', erro);
        this.chamados = [];
        this.erro = 'Não foi possível carregar seus chamados.';
        this.carregando = false;
      }
    });
  }

  limparFiltros(): void {
    this.situacaoSelecionada = '';
    this.dataInicio = '';
    this.dataFim = '';

    this.listarChamados();
  }

  abrirFormulario(): void {
    this.mostrarFormulario = true;
  }

  fecharFormulario(): void {
    this.mostrarFormulario = false;
  }

  atualizarChamados(): void {
    this.mostrarFormulario = false;
    this.listarChamados();
  }

  abrirDetalhes(chamado: Chamado): void {
    this.chamadoSelecionadoId = chamado.id;
  }

  fecharDetalhes(): void {
    this.chamadoSelecionadoId = null;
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
}
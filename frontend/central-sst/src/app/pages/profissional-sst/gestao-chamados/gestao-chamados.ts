import { RouterLink } from '@angular/router';

import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  ChamadosService,
  Chamado,
  SituacaoChamado,
  UrgenciaChamado
} from '../../../core/services/chamados';

import { DetalheChamado } from '../../../shared/components/detalhe-chamado/detalhe-chamado';
import { AvaliarChamado } from '../../../shared/components/avaliar-chamado/avaliar-chamado';
import { InspecionarChamado } from '../../../shared/components/inspecionar-chamado/inspecionar-chamado';

@Component({
  selector: 'app-gestao-chamados',
  standalone: true,
  imports: [CommonModule, FormsModule, DetalheChamado, AvaliarChamado, InspecionarChamado, RouterLink],
  templateUrl: './gestao-chamados.html',
  styleUrl: './gestao-chamados.css'
})
export class GestaoChamados implements OnInit {

  private chamadosService = inject(ChamadosService);

  chamados: Chamado[] = [];

  carregando = false;
  erro = '';

  situacaoSelecionada: SituacaoChamado | '' = '';
  urgenciaSelecionada: UrgenciaChamado | '' = '';

  dataInicio = '';
  dataFim = '';

  chamadoParaInspecionar: Chamado | null = null;
  chamadoSelecionadoId: number | null = null;
  chamadoParaAvaliar: Chamado | null = null;

  ngOnInit(): void {
    this.listarChamados();
  }

  listarChamados(): void {

    this.carregando = true;
    this.erro = '';

    this.chamadosService.listar({
      situacao_atual: this.situacaoSelecionada || undefined,
      urgencia: this.urgenciaSelecionada || undefined,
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
        this.erro = 'Não foi possível carregar os chamados.';
        this.carregando = false;
      }

    });
  }

  limparFiltros(): void {

    this.situacaoSelecionada = '';
    this.urgenciaSelecionada = '';

    this.dataInicio = '';
    this.dataFim = '';

    this.listarChamados();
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

  obterNomeUrgencia(urgencia: UrgenciaChamado): string {
    const nomes: Record<UrgenciaChamado, string> = {
      Baixa: 'Baixa',
      Media: 'Média',
      Alta: 'Alta',
      Critica: 'Crítica'
    };
  
    return nomes[urgencia];
  }

  abrirDetalhes(chamado: Chamado): void {
    this.chamadoSelecionadoId = chamado.id;
  }


  fecharDetalhes(): void {
    this.chamadoSelecionadoId = null;
  }

  avaliarChamado(chamado: Chamado): void {
    this.chamadoParaAvaliar = chamado;
  }


  fecharAvaliacao(): void {
    this.chamadoParaAvaliar = null;
  }

  atualizarAposAvaliacao(): void {
    this.chamadoParaAvaliar = null;
    this.listarChamados();
  }

  abrirInspecao(chamado: Chamado): void {
    this.chamadoParaInspecionar = chamado;
  }
  
  fecharInspecao(): void {
    this.chamadoParaInspecionar = null;
  }
  
  atualizarAposInspecao(): void {
    this.chamadoParaInspecionar = null;
    this.listarChamados();
  }

}

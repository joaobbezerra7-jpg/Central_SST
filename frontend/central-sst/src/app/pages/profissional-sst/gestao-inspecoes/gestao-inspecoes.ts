
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import {
  InspecoesService,
  Inspecao,
  TipoInspecao,
  SituacaoInspecao,
} from '../../../core/services/inspecoes';

import {
  ChecklistsService,
  Checklist
} from '../../../core/services/checklists'

@Component({
  selector: 'app-gestao-inspecoes',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './gestao-inspecoes.html',
  styleUrl: './gestao-inspecoes.css'
})
export class GestaoInspecoes implements OnInit {

  private inspecoesService = inject(InspecoesService);
  private checklistsService = inject(ChecklistsService);
  

  checklists: Checklist[] = [];
  checklistSelecionadoId: number | null = null;

  inspecoes: Inspecao[] = [];

  // Controle dos detalhes da inspeção
  inspecaoSelecionada: Inspecao | null = null;
  mostrarDetalhes = false;

  // Controle do cancelamento da inspeção
  mostrarCancelamento = false;
  justificativaCancelamento = '';

  carregando = false;
  mensagemErro = '';

  // Filtros
  filtroSituacao = '';
  filtroTipo = '';
  pesquisa = '';

  // Controle do formulário
  mostrarFormulario = false;

  // Dados da nova inspeção
  novaInspecao = {
    titulo: '',
    descricao: '',
    tipo: 'Programada' as TipoInspecao,
    local: '',
    responsavel_id: 0,
    data_agendada: ''
  };

  ngOnInit(): void {
    this.carregarInspecoes();
    this.carregarChecklists();
  }

  carregarInspecoes(): void {
    this.carregando = true;
    this.mensagemErro = '';

    this.inspecoesService.listar().subscribe({
      next: (dados) => {
        this.inspecoes = dados;
        this.carregando = false;
      },
      error: () => {
        this.mensagemErro = 'Não foi possível carregar as inspeções.';
        this.carregando = false;
      }
    });
  }

  carregarChecklists(): void {
    this.checklistsService.listar().subscribe({
      next: (dados) => {
        this.checklists = dados.filter(
          checklist => checklist.ativo
        );
      },
      error: () => {
        this.mensagemErro = 'Não foi possível carregar os checklists.';
      }
    });
  }

  abrirFormulario(): void {
    this.mostrarFormulario = true;
  }

  fecharFormulario(): void {
    this.mostrarFormulario = false;
  }

  abrirDetalhes(inspecao: Inspecao): void {
    this.inspecaoSelecionada = inspecao;
    this.mostrarDetalhes = true;
  }
  
  fecharDetalhes(): void {
    this.mostrarDetalhes = false;
    this.inspecaoSelecionada = null;
  }

  abrirCancelamento(inspecao: Inspecao): void {
    this.inspecaoSelecionada = inspecao;
    this.justificativaCancelamento = '';
    this.mostrarCancelamento = true;
  }
  
  fecharCancelamento(): void {
    this.mostrarCancelamento = false;
    this.justificativaCancelamento = '';
    this.inspecaoSelecionada = null;
  }

  cadastrarInspecao(): void {
    if (
      !this.novaInspecao.titulo.trim() ||
      !this.novaInspecao.local.trim() ||
      !this.novaInspecao.data_agendada
    ) {
      return;
    }

    const checklistSelecionado = this.checklists.find(
      checklist => checklist.id === this.checklistSelecionadoId
    );
    
    const dados = {
      ...this.novaInspecao,
      ...(checklistSelecionado
        ? {
            checklist_id: checklistSelecionado.id,
            checklist_versao: checklistSelecionado.versao
          }
        : {})
    };
    
    this.inspecoesService.criar(dados).subscribe({
      next: () => {
        this.fecharFormulario();
        this.checklistSelecionadoId = null;
        this.novaInspecao = {
          titulo: '',
          descricao: '',
          tipo: 'Programada',
          local: '',
          responsavel_id: 0,
          data_agendada: ''
        };

        this.carregarInspecoes();
      },
      error: () => {
        this.mensagemErro = 'Não foi possível cadastrar a inspeção.';
      }
    });
  }

  get inspecoesFiltradas(): Inspecao[] {
    return this.inspecoes.filter((inspecao) => {

      const correspondeSituacao =
        !this.filtroSituacao ||
        inspecao.situacao === this.filtroSituacao;

      const correspondeTipo =
        !this.filtroTipo ||
        inspecao.tipo === this.filtroTipo;

      const termoPesquisa = this.pesquisa.trim().toLowerCase();

      const correspondePesquisa =
        !termoPesquisa ||
        inspecao.titulo.toLowerCase().includes(termoPesquisa) ||
        inspecao.local.toLowerCase().includes(termoPesquisa);

      return correspondeSituacao && correspondeTipo && correspondePesquisa;
    });
  }

  get totalPendentes(): number {
    return this.inspecoes.filter(
      (i) => i.situacao === 'Pendente'
    ).length;
  }

  get totalAgendadas(): number {
    return this.inspecoes.filter(
      (i) => i.situacao === 'Agendada'
    ).length;
  }

  get totalConcluidas(): number {
    return this.inspecoes.filter(
      (i) => i.situacao === 'Concluida'
    ).length;
  }

  formatarSituacao(situacao: SituacaoInspecao): string {
    const situacoes: Record<SituacaoInspecao, string> = {
      Pendente: 'Pendente',
      Agendada: 'Agendada',
      EmAndamento: 'Em andamento',
      AguardandoValidacao: 'Aguardando validação',
      Concluida: 'Concluída',
      Cancelada: 'Cancelada'
    };

    return situacoes[situacao];
  }
}

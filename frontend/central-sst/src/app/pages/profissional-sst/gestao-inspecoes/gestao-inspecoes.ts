import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { AuthService } from '../../../core/services/auth';

import {
  InspecoesService,
  Inspecao,
  TipoInspecao,
  SituacaoInspecao,
  PeriodicidadeInspecao,
  ParticipacaoOrganizacao
} from '../../../core/services/inspecoes';

import {
  ChecklistsService,
  Checklist
} from '../../../core/services/checklists';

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
  private authService = inject(AuthService);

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
  mensagemSucesso = '';

  // Filtros
  filtroSituacao = '';
  filtroTipo = '';
  filtroCategoria = '';
  filtroUnidade = '';
  pesquisa = '';

  // Controle do formulário
  mostrarFormulario = false;

  // Dados da nova inspeção
  novaInspecao = {
    titulo: '',
    descricao: '',
    tipo: 'Programada' as TipoInspecao,
    categoria: '',
    unidade: '',
    local: '',
    responsavel_id: 0,
    data_agendada: '',
    periodicidade: 'Unica' as PeriodicidadeInspecao,
    critica: false,
    multiorganizacoes: false,
    organizacao_coordenadora: '',
    participantes: [] as ParticipacaoOrganizacao[]
  };

  novoParticipante: ParticipacaoOrganizacao = {
    organizacao_nome: '',
    responsavel_nome: '',
    atividades: ''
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
        this.checklists = dados.filter(checklist => checklist.ativo);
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

  adicionarParticipante(): void {
    if (!this.novoParticipante.organizacao_nome.trim()) return;
    this.novaInspecao.participantes.push({ ...this.novoParticipante });
    this.novoParticipante = {
      organizacao_nome: '',
      responsavel_nome: '',
      atividades: ''
    };
  }

  removerParticipante(index: number): void {
    this.novaInspecao.participantes.splice(index, 1);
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
          categoria: '',
          unidade: '',
          local: '',
          responsavel_id: 0,
          data_agendada: '',
          periodicidade: 'Unica',
          critica: false,
          multiorganizacoes: false,
          organizacao_coordenadora: '',
          participantes: []
        };
        this.mensagemSucesso = 'Inspeção cadastrada com sucesso.';
        this.carregarInspecoes();
      },
      error: () => {
        this.mensagemErro = 'Não foi possível cadastrar a inspeção.';
      }
    });
  }

  confirmarCancelamento(): void {
    if (!this.inspecaoSelecionada || this.justificativaCancelamento.trim().length < 10) {
      return;
    }

    this.inspecoesService.atualizarSituacao(this.inspecaoSelecionada.id, {
      situacao: 'Cancelada',
      justificativa: this.justificativaCancelamento.trim()
    }).subscribe({
      next: () => {
        this.fecharCancelamento();
        this.mensagemSucesso = 'Inspeção cancelada com sucesso.';
        this.carregarInspecoes();
      },
      error: () => {
        this.mensagemErro = 'Não foi possível cancelar a inspeção.';
      }
    });
  }

  podeValidar(inspecao: Inspecao): boolean {
    if (inspecao.situacao !== 'AguardandoValidacao') return false;
    const usuario = this.authService.obterUsuario();
    if (!usuario) return false;
    if (inspecao.critica && inspecao.inspetor_executor_id === usuario.id) {
      return false;
    }
    return usuario.perfil === 'ProfissionalSST' || usuario.perfil === 'Administrador';
  }

  validarInspecao(inspecao: Inspecao): void {
    this.inspecoesService.validar(inspecao.id).subscribe({
      next: () => {
        this.mensagemSucesso = `Inspeção "${inspecao.titulo}" validada com sucesso.`;
        this.carregarInspecoes();
      },
      error: () => {
        this.mensagemErro = 'Não foi possível validar a inspeção.';
      }
    });
  }

  aprovarSugestaoPeriodicidade(inspecao: Inspecao): void {
    this.inspecoesService.atualizarSituacao(inspecao.id, {
      situacao: inspecao.situacao,
      justificativa: `Periodicidade ajustada conforme sugestão: ${inspecao.sugestao_periodicidade}`
    }).subscribe({
      next: () => {
        inspecao.sugestao_periodicidade = undefined;
        this.mensagemSucesso = 'Ajuste de periodicidade aprovado.';
      },
      error: () => {
        this.mensagemErro = 'Não foi possível aprovar o ajuste de periodicidade.';
      }
    });
  }

  get categoriasDisponiveis(): string[] {
    return [...new Set(this.inspecoes.map(i => i.categoria).filter((c): c is string => !!c))];
  }

  get unidadesDisponiveis(): string[] {
    return [...new Set(this.inspecoes.map(i => i.unidade).filter((u): u is string => !!u))];
  }

  get inspecoesFiltradas(): Inspecao[] {
    return this.inspecoes.filter((inspecao) => {
      const correspondeSituacao =
        !this.filtroSituacao || inspecao.situacao === this.filtroSituacao;

      const correspondeTipo =
        !this.filtroTipo || inspecao.tipo === this.filtroTipo;

      const correspondeCategoria =
        !this.filtroCategoria || inspecao.categoria === this.filtroCategoria;

      const correspondeUnidade =
        !this.filtroUnidade || inspecao.unidade === this.filtroUnidade;

      const termoPesquisa = this.pesquisa.trim().toLowerCase();
      const correspondePesquisa =
        !termoPesquisa ||
        inspecao.titulo.toLowerCase().includes(termoPesquisa) ||
        inspecao.local.toLowerCase().includes(termoPesquisa) ||
        (inspecao.organizacao_nome || '').toLowerCase().includes(termoPesquisa);

      return correspondeSituacao &&
        correspondeTipo &&
        correspondeCategoria &&
        correspondeUnidade &&
        correspondePesquisa;
    });
  }

  // Indicadores do MVP
  get totalProgramadas(): number {
    return this.inspecoes.filter(i => i.tipo === 'Programada').length;
  }

  get totalPendentes(): number {
    return this.inspecoes.filter(i => i.situacao === 'Pendente').length;
  }

  get totalAgendadas(): number {
    return this.inspecoes.filter(i => i.situacao === 'Agendada').length;
  }

  get totalAtrasadas(): number {
    const hoje = new Date().toISOString().slice(0, 10);
    return this.inspecoes.filter(
      i => ['Pendente', 'Agendada', 'EmAndamento'].includes(i.situacao) &&
           i.data_agendada < hoje
    ).length;
  }

  get totalConcluidas(): number {
    return this.inspecoes.filter(i => i.situacao === 'Concluida').length;
  }

  get percentualConclusao(): number {
    const validas = this.inspecoes.filter(i => i.situacao !== 'Cancelada');
    if (!validas.length) return 0;
    return Math.round((this.totalConcluidas / validas.length) * 100);
  }

  get totalNaoConformidades(): number {
    return this.inspecoes.reduce((acc, i) => acc + (i.total_nao_conformidades || 0), 0);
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
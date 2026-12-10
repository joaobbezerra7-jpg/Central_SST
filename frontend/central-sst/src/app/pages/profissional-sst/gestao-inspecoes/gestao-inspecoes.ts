
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '../../../../../node_modules/@angular/router/types/_router_module-chunk';

import {
  InspecoesService,
  Inspecao,
  TipoInspecao,
  SituacaoInspecao
} from '../../../core/services/inspecoes';

@Component({
  selector: 'app-gestao-inspecoes',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './gestao-inspecoes.html',
  styleUrl: './gestao-inspecoes.css'
})
export class GestaoInspecoes implements OnInit {

  private inspecoesService = inject(InspecoesService);

  inspecoes: Inspecao[] = [];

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

  abrirFormulario(): void {
    this.mostrarFormulario = true;
  }

  fecharFormulario(): void {
    this.mostrarFormulario = false;
  }

  cadastrarInspecao(): void {
    if (
      !this.novaInspecao.titulo.trim() ||
      !this.novaInspecao.local.trim() ||
      !this.novaInspecao.data_agendada
    ) {
      return;
    }

    this.inspecoesService.criar(this.novaInspecao).subscribe({
      next: () => {
        this.fecharFormulario();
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

      const correspondePesquisa =
        !this.pesquisa ||
        inspecao.titulo.toLowerCase().includes(this.pesquisa.toLowerCase()) ||
        inspecao.local.toLowerCase().includes(this.pesquisa.toLowerCase());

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

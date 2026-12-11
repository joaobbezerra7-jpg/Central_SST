
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  ChecklistsService,
  Checklist,
  CriarChecklist,
  VersaoChecklist
} from '../../../core/services/checklists';

@Component({
  selector: 'app-gerenciar-checklists',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './gerenciar-checklists.html',
  styleUrl: './gerenciar-checklists.css'
})
export class GerenciarChecklists implements OnInit {

  private checklistsService = inject(ChecklistsService);

  checklists: Checklist[] = [];

  carregando = false;
  salvando = false;
  mensagemErro = '';

  pesquisa = '';
  filtroCategoria = '';
  filtroOrigem = '';

  mostrarFormulario = false;

  mostrarHistorico = false;
  carregandoHistorico = false;

  checklistHistoricoId: number | null = null;
  checklistHistoricoTitulo = '';

  versoesChecklist: VersaoChecklist[] = [];
  mensagemErroHistorico = '';

  
  modoEdicao = false;
  checklistEditandoId: number | null = null;

  novoChecklist: CriarChecklist = {
    titulo: '',
    descricao: '',
    categoria: '',
    itens: []
  };

  novoItem = {
    descricao: '',
    obrigatorio: true
  };

  ngOnInit(): void {
    this.carregarChecklists();
  }

  carregarChecklists(): void {
    this.carregando = true;
    this.mensagemErro = '';

    this.checklistsService.listar().subscribe({
      next: (dados) => {
        this.checklists = dados;
        this.carregando = false;
      },
      error: () => {
        this.mensagemErro = 'Não foi possível carregar os checklists.';
        this.carregando = false;
      }
    });
  }

  abrirFormulario(): void {
    this.modoEdicao = false;
    this.checklistEditandoId = null;
  
    this.novoChecklist = {
      titulo: '',
      descricao: '',
      categoria: '',
      itens: []
    };
  
    this.mostrarFormulario = true;
  }

  fecharFormulario(): void {
    this.mostrarFormulario = false;
    this.modoEdicao = false;
    this.checklistEditandoId = null;
  
    this.novoChecklist = {
      titulo: '',
      descricao: '',
      categoria: '',
      itens: []
    };
  
    this.novoItem = {
      descricao: '',
      obrigatorio: true
    };
  }

  abrirEdicao(checklist: Checklist): void {
    if (checklist.padrao_plataforma) {
      this.mensagemErro = 'Modelos da plataforma não podem ser editados.';
      return;
    }
  
    this.modoEdicao = true;
    this.checklistEditandoId = checklist.id;
  
    this.novoChecklist = {
      titulo: checklist.titulo,
      descricao: checklist.descricao,
      categoria: checklist.categoria,
      itens: checklist.itens.map(item => ({
        descricao: item.descricao,
        obrigatorio: item.obrigatorio
      }))
    };
  
    this.mostrarFormulario = true;
  }

  abrirHistorico(checklist: Checklist): void {
    this.checklistHistoricoId = checklist.id;
    this.checklistHistoricoTitulo = checklist.titulo;
  
    this.versoesChecklist = [];
    this.mensagemErroHistorico = '';
    this.mostrarHistorico = true;
    this.carregandoHistorico = true;
  
    this.checklistsService.listarVersoes(checklist.id).subscribe({
      next: (versoes) => {
        this.versoesChecklist = versoes;
        this.carregandoHistorico = false;
      },
      error: () => {
        this.mensagemErroHistorico =
          'Não foi possível carregar o histórico de versões.';
        this.carregandoHistorico = false;
      }
    });
  }
  
  fecharHistorico(): void {
    this.mostrarHistorico = false;
    this.checklistHistoricoId = null;
    this.checklistHistoricoTitulo = '';
    this.versoesChecklist = [];
    this.mensagemErroHistorico = '';
  }

  adicionarItem(): void {
    const descricao = this.novoItem.descricao.trim();

    if (!descricao) {
      return;
    }

    this.novoChecklist.itens.push({
      descricao,
      obrigatorio: this.novoItem.obrigatorio
    });

    this.novoItem = {
      descricao: '',
      obrigatorio: true
    };
  }

  removerItem(index: number): void {
    this.novoChecklist.itens.splice(index, 1);
  }

  
  cadastrarChecklist(): void {
    if (this.salvando) {
      return;
    }

    this.mensagemErro = '';

    if (!this.novoChecklist.titulo.trim()) {
      this.mensagemErro = 'Informe o nome do checklist.';
      return;
    }
    
    if (!this.novoChecklist.categoria.trim()) {
      this.mensagemErro = 'Informe a categoria do checklist.';
      return;
    }
    
    if (this.novoChecklist.itens.length === 0) {
      this.mensagemErro = 'Adicione pelo menos um item de verificação.';
      return;
    }

    const requisicao = this.modoEdicao && this.checklistEditandoId !== null
      ? this.checklistsService.atualizar(this.checklistEditandoId, this.novoChecklist)
      : this.checklistsService.criar(this.novoChecklist);

    this.salvando = true;

    requisicao.subscribe({
      next: () => {
        this.salvando = false;
        this.fecharFormulario();
        this.carregarChecklists();
      },
      error: () => {
        this.salvando = false;
        this.mensagemErro = this.modoEdicao
          ? 'Não foi possível atualizar o checklist.'
          : 'Não foi possível cadastrar o checklist.';
      }
    });
  }


  get checklistsFiltrados(): Checklist[] {
    return this.checklists.filter((checklist) => {

      const correspondePesquisa =
        !this.pesquisa ||
        checklist.titulo.toLowerCase().includes(this.pesquisa.toLowerCase());

      const correspondeCategoria =
        !this.filtroCategoria ||
        checklist.categoria === this.filtroCategoria;

      const correspondeOrigem =
        !this.filtroOrigem ||
        (this.filtroOrigem === 'Plataforma' && checklist.padrao_plataforma) ||
        (this.filtroOrigem === 'Organizacao' && !checklist.padrao_plataforma);

      return correspondePesquisa &&
        correspondeCategoria &&
        correspondeOrigem;
    });
  }

  get categorias(): string[] {
    return [...new Set(
      this.checklists.map(checklist => checklist.categoria)
    )];
  }

  get totalPlataforma(): number {
    return this.checklists.filter(
      checklist => checklist.padrao_plataforma
    ).length;
  }

  get totalPersonalizados(): number {
    return this.checklists.filter(
      checklist => !checklist.padrao_plataforma
    ).length;
  }
}

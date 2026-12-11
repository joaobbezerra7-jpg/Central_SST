
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  ChecklistsService,
  Checklist,
  CriarChecklist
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
  mensagemErro = '';

  pesquisa = '';
  filtroCategoria = '';
  filtroOrigem = '';

  mostrarFormulario = false;

  // Controle da visualização do checklist
  mostrarDetalhes = false;
  checklistSelecionado: Checklist | null = null;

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
    this.mostrarFormulario = true;
  }

  fecharFormulario(): void {
    this.mostrarFormulario = false;
  }

  abrirDetalhes(checklist: Checklist): void {
    this.checklistSelecionado = checklist;
    this.mostrarDetalhes = true;
  }
  
  fecharDetalhes(): void {
    this.mostrarDetalhes = false;
    this.checklistSelecionado = null;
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
    if (
      !this.novoChecklist.titulo.trim() ||
      !this.novoChecklist.categoria.trim() ||
      this.novoChecklist.itens.length === 0
    ) {
      return;
    }

    this.checklistsService.criar(this.novoChecklist).subscribe({
      next: () => {
        this.fecharFormulario();

        this.novoChecklist = {
          titulo: '',
          descricao: '',
          categoria: '',
          itens: []
        };

        this.carregarChecklists();
      },
      error: () => {
        this.mensagemErro = 'Não foi possível cadastrar o checklist.';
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

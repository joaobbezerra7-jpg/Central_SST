import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import {
  TransversaisService,
  Organizacao,
  Setor
} from '../../../core/services/transversais';

@Component({
  selector: 'app-gestao-setores',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './gestao-setores.html',
  styleUrl: './gestao-setores.css'
})
export class GestaoSetores implements OnInit {

  private transversaisService = inject(TransversaisService);

  organizacoes: Organizacao[] = [];
  setores: Setor[] = [];
  carregando = false;
  mensagemErro = '';
  mensagemSucesso = '';

  filtros = {
    organizacao_id: '',
    ativo: ''
  };

  modalAberto = false;
  salvando = false;
  setorEmEdicao: Setor | null = null;

  formulario = {
    organizacao_id: null as number | null,
    nome: '',
    ativo: true
  };

  ngOnInit(): void {
    this.carregarOrganizacoes();
    this.carregarSetores();
  }

  carregarOrganizacoes(): void {
    this.transversaisService.listarOrganizacoes().subscribe({
      next: (lista) => {
        this.organizacoes = lista || [];
      }
    });
  }

  carregarSetores(): void {
    this.carregando = true;
    this.mensagemErro = '';

    this.transversaisService.listarSetores(this.filtros).subscribe({
      next: (lista) => {
        this.setores = lista || [];
        this.carregando = false;
      },
      error: () => {
        this.mensagemErro = 'Não foi possível carregar os setores.';
        this.carregando = false;
      }
    });
  }

  obterNomeOrganizacao(orgId: number, fallback?: string): string {
    if (fallback) return fallback;
    return this.organizacoes.find(o => o.id === orgId)?.nome || `Organização #${orgId}`;
  }

  abrirModalCriar(): void {
    this.setorEmEdicao = null;
    this.formulario = {
      organizacao_id: this.filtros.organizacao_id ? Number(this.filtros.organizacao_id) : null,
      nome: '',
      ativo: true
    };
    this.modalAberto = true;
  }

  abrirModalEditar(setor: Setor): void {
    this.setorEmEdicao = setor;
    this.formulario = {
      organizacao_id: setor.organizacao_id,
      nome: setor.nome,
      ativo: setor.ativo
    };
    this.modalAberto = true;
  }

  fecharModal(): void {
    this.modalAberto = false;
    this.setorEmEdicao = null;
  }

  get formularioValido(): boolean {
    return !!this.formulario.organizacao_id && this.formulario.nome.trim().length >= 2;
  }

  salvar(): void {
    if (!this.formularioValido || this.salvando) return;

    this.salvando = true;
    this.mensagemErro = '';
    this.mensagemSucesso = '';

    const payload = {
      organizacao_id: Number(this.formulario.organizacao_id),
      nome: this.formulario.nome.trim(),
      ativo: this.formulario.ativo
    };

    const req$ = this.setorEmEdicao
      ? this.transversaisService.editarSetor(this.setorEmEdicao.id, payload)
      : this.transversaisService.criarSetor(payload);

    req$.subscribe({
      next: () => {
        this.salvando = false;
        this.fecharModal();
        this.mensagemSucesso = this.setorEmEdicao
          ? 'Setor atualizado com sucesso.'
          : 'Setor cadastrado com sucesso.';
        this.carregarSetores();
      },
      error: () => {
        this.salvando = false;
        this.mensagemErro = 'Não foi possível salvar o setor. Verifique se já existe um setor com esse nome nesta organização.';
      }
    });
  }

  alternarStatus(setor: Setor): void {
    this.transversaisService.editarSetor(setor.id, { ativo: !setor.ativo }).subscribe({
      next: () => {
        this.mensagemSucesso = `Setor ${!setor.ativo ? 'ativado' : 'desativado'} com sucesso.`;
        this.carregarSetores();
      },
      error: () => {
        this.mensagemErro = 'Não foi possível alterar o status do setor.';
      }
    });
  }
}
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import {
  TransversaisService,
  Organizacao,
  TipoOrganizacao
} from '../../../core/services/transversais';

@Component({
  selector: 'app-gestao-organizacoes',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './gestao-organizacoes.html',
  styleUrl: './gestao-organizacoes.css'
})
export class GestaoOrganizacoes implements OnInit {

  private transversaisService = inject(TransversaisService);

  organizacoes: Organizacao[] = [];
  carregando = false;
  mensagemErro = '';
  mensagemSucesso = '';

  filtros = {
    tipo: '' as TipoOrganizacao | '',
    ativo: ''
  };

  modalAberto = false;
  salvando = false;
  organizacaoEmEdicao: Organizacao | null = null;

  formulario = {
    nome: '',
    tipo: 'Parceira' as TipoOrganizacao,
    cnpj: '',
    ativo: true
  };

  ngOnInit(): void {
    this.carregarOrganizacoes();
  }

  carregarOrganizacoes(): void {
    this.carregando = true;
    this.mensagemErro = '';

    this.transversaisService.listarOrganizacoes(this.filtros).subscribe({
      next: (lista) => {
        this.organizacoes = lista || [];
        this.carregando = false;
      },
      error: () => {
        this.mensagemErro = 'Não foi possível carregar as organizações.';
        this.carregando = false;
      }
    });
  }

  abrirModalCriar(): void {
    this.organizacaoEmEdicao = null;
    this.formulario = {
      nome: '',
      tipo: 'Parceira',
      cnpj: '',
      ativo: true
    };
    this.modalAberto = true;
  }

  abrirModalEditar(org: Organizacao): void {
    this.organizacaoEmEdicao = org;
    this.formulario = {
      nome: org.nome,
      tipo: org.tipo,
      cnpj: org.cnpj,
      ativo: org.ativo
    };
    this.modalAberto = true;
  }

  fecharModal(): void {
    this.modalAberto = false;
    this.organizacaoEmEdicao = null;
  }

  get cnpjValido(): boolean {
    const digitos = this.formulario.cnpj.replace(/\D/g, '');
    return digitos.length === 14;
  }

  get formularioValido(): boolean {
    return this.formulario.nome.trim().length >= 3 && this.cnpjValido;
  }

  salvar(): void {
    if (!this.formularioValido || this.salvando) return;

    this.salvando = true;
    this.mensagemErro = '';
    this.mensagemSucesso = '';

    const payload = {
      nome: this.formulario.nome.trim(),
      tipo: this.formulario.tipo,
      cnpj: this.formulario.cnpj.trim(),
      ativo: this.formulario.ativo
    };

    const req$ = this.organizacaoEmEdicao
      ? this.transversaisService.editarOrganizacao(this.organizacaoEmEdicao.id, payload)
      : this.transversaisService.criarOrganizacao(payload);

    req$.subscribe({
      next: () => {
        this.salvando = false;
        this.fecharModal();
        this.mensagemSucesso = this.organizacaoEmEdicao
          ? 'Organização atualizada com sucesso.'
          : 'Organização cadastrada com sucesso.';
        this.carregarOrganizacoes();
      },
      error: () => {
        this.salvando = false;
        this.mensagemErro = 'Não foi possível salvar a organização. Verifique se o CNPJ já está cadastrado.';
      }
    });
  }

  alternarStatus(org: Organizacao): void {
    this.transversaisService.editarOrganizacao(org.id, { ativo: !org.ativo }).subscribe({
      next: () => {
        this.mensagemSucesso = `Organização ${!org.ativo ? 'ativada' : 'desativada'} com sucesso.`;
        this.carregarOrganizacoes();
      },
      error: () => {
        this.mensagemErro = 'Não foi possível alterar o status da organização.';
      }
    });
  }
}
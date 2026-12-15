import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { AuthService, UsuarioLogado } from '../../../core/services/auth';

@Component({
  selector: 'app-perfil-usuario-drawer',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './perfil-usuario-drawer.html',
  styleUrl: './perfil-usuario-drawer.css'
})
export class PerfilUsuarioDrawer implements OnChanges {

  private authService = inject(AuthService);
  private router = inject(Router);

  @Input() aberto = false;
  @Output() fechar = new EventEmitter<void>();

  usuario: UsuarioLogado | null = null;
  carregando = false;
  salvando = false;
  mensagemErro = '';
  mensagemSucesso = '';

  alterarSenhaAtivo = false;
  formulario = {
    nome: '',
    email: '',
    descricao: '',
    senha_atual: '',
    nova_senha: '',
    confirmar_nova_senha: ''
  };

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['aberto'] && this.aberto) {
      this.carregarDadosPerfil();
    }
  }

  carregarDadosPerfil(): void {
    this.mensagemErro = '';
    this.mensagemSucesso = '';
    this.alterarSenhaAtivo = false;
    this.usuario = this.authService.obterUsuario();
    this.preencherFormulario(this.usuario);

    this.carregando = true;
    this.authService.buscarMeuPerfil().subscribe({
      next: (dados) => {
        this.usuario = dados;
        this.preencherFormulario(dados);
        this.carregando = false;
      },
      error: () => {
        this.carregando = false;
      }
    });
  }

  private preencherFormulario(u: UsuarioLogado | null): void {
    this.formulario = {
      nome: u?.nome || '',
      email: u?.email || '',
      descricao: u?.descricao || '',
      senha_atual: '',
      nova_senha: '',
      confirmar_nova_senha: ''
    };
  }

  salvarAlteracoes(): void {
    if (this.salvando || !this.formulario.nome.trim() || !this.formulario.email.trim()) return;

    if (this.alterarSenhaAtivo) {
      if (!this.formulario.senha_atual) {
        this.mensagemErro = 'Informe a senha atual para confirmar a alteração de senha.';
        return;
      }
      if (this.formulario.nova_senha.length < 8) {
        this.mensagemErro = 'A nova senha deve ter no mínimo 8 caracteres.';
        return;
      }
      if (this.formulario.nova_senha !== this.formulario.confirmar_nova_senha) {
        this.mensagemErro = 'A confirmação da nova senha não confere.';
        return;
      }
    }

    this.salvando = true;
    this.mensagemErro = '';
    this.mensagemSucesso = '';

    this.authService.atualizarMeuPerfil({
      nome: this.formulario.nome.trim(),
      email: this.formulario.email.trim(),
      descricao: this.formulario.descricao.trim(),
      ...(this.alterarSenhaAtivo
        ? {
            senha_atual: this.formulario.senha_atual,
            nova_senha: this.formulario.nova_senha
          }
        : {})
    }).subscribe({
      next: (atualizado) => {
        this.usuario = atualizado;
        this.salvando = false;
        this.alterarSenhaAtivo = false;
        this.formulario.senha_atual = '';
        this.formulario.nova_senha = '';
        this.formulario.confirmar_nova_senha = '';
        this.mensagemSucesso = 'Perfil atualizado com sucesso.';
      },
      error: () => {
        this.salvando = false;
        this.mensagemErro = 'Não foi possível atualizar o perfil. Verifique a senha atual.';
      }
    });
  }

  sairDoSistema(): void {
    this.authService.logout().subscribe(() => {
      this.fechar.emit();
      this.router.navigate(['/login']);
    });
  }
}
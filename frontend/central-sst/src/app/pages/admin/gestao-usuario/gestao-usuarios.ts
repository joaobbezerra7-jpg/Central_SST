import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { PerfilUsuario } from '../../../core/services/auth';
import {
  TransversaisService,
  Organizacao,
  Setor,
  UsuarioSistema,
  TipoUsuario
} from '../../../core/services/transversais';

@Component({
  selector: 'app-gestao-usuarios',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './gestao-usuarios.html',
  styleUrl: './gestao-usuarios.css'
})
export class GestaoUsuarios implements OnInit {

  private transversaisService = inject(TransversaisService);

  organizacoes: Organizacao[] = [];
  setoresFiltradosModal: Setor[] = [];
  usuarios: UsuarioSistema[] = [];
  carregando = false;
  mensagemErro = '';
  mensagemSucesso = '';

  filtros = {
    organizacao_id: '',
    perfil: '' as PerfilUsuario | '',
    ativo: ''
  };

  modalAberto = false;
  salvando = false;
  usuarioEmEdicao: UsuarioSistema | null = null;

  formulario = {
    nome: '',
    email: '',
    senha: '',
    organizacao_id: null as number | null,
    setor_id: null as number | null,
    tipo: 'Interno' as TipoUsuario,
    perfil: 'Trabalhador' as PerfilUsuario,
    ativo: true,
    descricao: '',
    registro_profissional: '',
    especialidade: '',
    cargo: '',
    data_admissao: ''
  };

  ngOnInit(): void {
    this.carregarOrganizacoes();
    this.carregarUsuarios();
  }

  carregarOrganizacoes(): void {
    this.transversaisService.listarOrganizacoes().subscribe({
      next: (lista) => {
        this.organizacoes = lista || [];
      }
    });
  }

  carregarSetoresDaOrganizacao(organizacaoId: number | null): void {
    if (!organizacaoId) {
      this.setoresFiltradosModal = [];
      this.formulario.setor_id = null;
      return;
    }
    this.transversaisService.listarSetores({ organizacao_id: organizacaoId, ativo: 'true' }).subscribe({
      next: (lista) => {
        this.setoresFiltradosModal = lista || [];
      }
    });
  }

  carregarUsuarios(): void {
    this.carregando = true;
    this.mensagemErro = '';

    this.transversaisService.listarUsuarios(this.filtros).subscribe({
      next: (lista) => {
        this.usuarios = lista || [];
        this.carregando = false;
      },
      error: () => {
        this.mensagemErro = 'Não foi possível carregar os usuários.';
        this.carregando = false;
      }
    });
  }

  abrirModalCriar(): void {
    this.usuarioEmEdicao = null;
    this.setoresFiltradosModal = [];
    this.formulario = {
      nome: '',
      email: '',
      senha: '',
      organizacao_id: null,
      setor_id: null,
      tipo: 'Interno',
      perfil: 'Trabalhador',
      ativo: true,
      descricao: '',
      registro_profissional: '',
      especialidade: '',
      cargo: '',
      data_admissao: ''
    };
    this.modalAberto = true;
  }

  abrirModalEditar(u: UsuarioSistema): void {
    this.usuarioEmEdicao = u;
    this.formulario = {
      nome: u.nome,
      email: u.email,
      senha: '',
      organizacao_id: u.organizacao_id,
      setor_id: u.setor_id ?? null,
      tipo: u.tipo,
      perfil: u.perfil,
      ativo: u.ativo,
      descricao: u.descricao || '',
      registro_profissional: u.registro_profissional || '',
      especialidade: u.especialidade || '',
      cargo: u.cargo || '',
      data_admissao: u.data_admissao ? u.data_admissao.slice(0, 10) : ''
    };
    this.carregarSetoresDaOrganizacao(u.organizacao_id);
    this.modalAberto = true;
  }

  fecharModal(): void {
    this.modalAberto = false;
    this.usuarioEmEdicao = null;
  }

  get senhaForteValida(): boolean {
    if (this.usuarioEmEdicao && !this.formulario.senha) return true;
    const s = this.formulario.senha;
    return s.length >= 8 && /[A-Za-z]/.test(s) && /\d/.test(s);
  }

  get formularioValido(): boolean {
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.formulario.email.trim());
    return (
      this.formulario.nome.trim().length >= 3 &&
      emailOk &&
      this.senhaForteValida &&
      !!this.formulario.organizacao_id &&
      !!this.formulario.perfil
    );
  }

  salvar(): void {
    if (!this.formularioValido || this.salvando) return;

    this.salvando = true;
    this.mensagemErro = '';
    this.mensagemSucesso = '';

    const payload: Record<string, unknown> = {
      nome: this.formulario.nome.trim(),
      email: this.formulario.email.trim(),
      organizacao_id: Number(this.formulario.organizacao_id),
      setor_id: this.formulario.setor_id ? Number(this.formulario.setor_id) : null,
      tipo: this.formulario.tipo,
      perfil: this.formulario.perfil,
      ativo: this.formulario.ativo,
      descricao: this.formulario.descricao.trim() || null,
      registro_profissional:
        this.formulario.perfil === 'ProfissionalSST' ? this.formulario.registro_profissional.trim() || null : null,
      especialidade:
        this.formulario.perfil === 'ProfissionalSST' ? this.formulario.especialidade.trim() || null : null,
      cargo:
        this.formulario.perfil === 'Trabalhador' ? this.formulario.cargo.trim() || null : null,
      data_admissao:
        this.formulario.perfil === 'Trabalhador' && this.formulario.data_admissao ? this.formulario.data_admissao : null
    };

    if (this.formulario.senha) {
      payload['senha'] = this.formulario.senha;
    }

    const req$ = this.usuarioEmEdicao
      ? this.transversaisService.editarUsuario(this.usuarioEmEdicao.id, payload)
      : this.transversaisService.criarUsuario(payload);

    req$.subscribe({
      next: () => {
        this.salvando = false;
        this.fecharModal();
        this.mensagemSucesso = this.usuarioEmEdicao
          ? 'Usuário atualizado com sucesso.'
          : 'Usuário cadastrado com sucesso.';
        this.carregarUsuarios();
      },
      error: () => {
        this.salvando = false;
        this.mensagemErro = 'Não foi possível salvar o usuário. Verifique se o e-mail já está em uso.';
      }
    });
  }

  alternarStatus(u: UsuarioSistema): void {
    this.transversaisService.editarUsuario(u.id, { ativo: !u.ativo }).subscribe({
      next: () => {
        this.mensagemSucesso = `Usuário ${!u.ativo ? 'ativado' : 'desativado'} com sucesso.`;
        this.carregarUsuarios();
      },
      error: () => {
        this.mensagemErro = 'Não foi possível alterar o status do usuário.';
      }
    });
  }
}

import { Component, EventEmitter, Output, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  ChamadosService,
  NovoChamado,
  TipoChamado,
  UrgenciaChamado
} from '../../../core/services/chamados';

import { Usuarios } from '../../../core/services/usuarios';
import { UsuarioAutenticado } from '../../../core/services/usuarios';

@Component({
  selector: 'app-abrir-chamado',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './abrir-chamado.html',
  styleUrl: './abrir-chamado.css'
})
export class AbrirChamado implements OnInit {

  private chamadosService = inject(ChamadosService);
  private usuarios = inject(Usuarios);

  @Output() fechar = new EventEmitter<void>();
  @Output() chamadoCriado = new EventEmitter<void>();

  descricao = '';
  local = '';
  tipo: TipoChamado = 'Momento';
  urgencia: UrgenciaChamado = 'Media';
  evidencia = '';

  organizacaoId: number | null = null;
  setorId: number | null = null;

  carregando = false;
  mensagem = '';
  erro = '';

  ngOnInit(): void {
    this.carregarDadosUsuario();
  }

  fecharFormulario(): void {
    this.fechar.emit();
  }

  registrarChamado(): void {

    this.mensagem = '';
    this.erro = '';

    if (this.descricao.trim().length < 20) {
      this.erro = 'A descrição deve possuir pelo menos 20 caracteres.';
      return;
    }

    if (!this.local.trim()) {
      this.erro = 'Informe o local do problema.';
      return;
    }

    if (!this.organizacaoId || !this.setorId) {
      this.erro = 'Não foi possível identificar a organização ou o setor do usuário.';
      return;
    }

    const dados: NovoChamado = {
      organizacao_id: this.organizacaoId,
      setor_id: this.setorId,
      descricao: this.descricao.trim(),
      local: this.local.trim(),
      tipo: this.tipo,
      urgencia: this.urgencia,
      evidencia: this.evidencia.trim() || undefined
    };

    this.carregando = true;

    this.chamadosService.criar(dados).subscribe({
      next: () => {
        this.mensagem = 'Chamado registrado com sucesso!';
        this.carregando = false;
        this.chamadoCriado.emit();
        this.fecharFormulario();
      },
      error: (erro) => {
        console.error('Erro ao registrar chamado:', erro);
        this.erro = 'Não foi possível registrar o chamado. Tente novamente.';
        this.carregando = false;
      }
    });
  }

  carregarDadosUsuario(): void {
    this.usuarios.obterUsuarioAtual().subscribe({
      next: (usuario: UsuarioAutenticado) => {
        this.organizacaoId = usuario.organizacao_id;
        this.setorId = usuario.setor_id;
      },
      error: (erro) => {
        console.error('Erro ao carregar dados do usuário:', erro);
        this.erro = 'Não foi possível identificar os dados do usuário.';
      }
    });
  }
}

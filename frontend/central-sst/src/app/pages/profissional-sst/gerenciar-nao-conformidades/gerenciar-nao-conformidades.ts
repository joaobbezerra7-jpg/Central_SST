import { RouterLink } from '@angular/router';
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  NaoConformidadesService,
  NaoConformidade,
  GravidadeNaoConformidade,
  TipoTratamento,
  SituacaoNaoConformidade,
  AtualizarTratamentoNaoConformidade
} from '../../../core/services/nao-conformidades';

@Component({
  selector: 'app-gerenciar-nao-conformidades',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './gerenciar-nao-conformidades.html',
  styleUrl: './gerenciar-nao-conformidades.css'
})
export class GerenciarNaoConformidades implements OnInit {

  private service = inject(NaoConformidadesService);

  naoConformidades: NaoConformidade[] = [];

  // Controle dos detalhes e tratamento
  naoConformidadeSelecionada: NaoConformidade | null = null;
  mostrarDetalhes = false;
  salvandoTratamento = false;

  tratamentoEditando: AtualizarTratamentoNaoConformidade = {
    tipo_tratamento: 'Observacao',
    situacao: 'Aberta',
    responsavel_id: undefined,
    observacao_retorno: ''
  };

  carregando = false;
  mensagemErro = '';
  mensagemSucesso = '';

  pesquisa = '';
  filtroGravidade = '';
  filtroSituacao = '';
  filtroTratamento = '';

  ngOnInit(): void {
    this.carregarNaoConformidades();
  }

  abrirDetalhes(item: NaoConformidade): void {
    this.naoConformidadeSelecionada = item;
    this.tratamentoEditando = {
      tipo_tratamento: item.tipo_tratamento,
      situacao: item.situacao,
      responsavel_id: item.responsavel_id,
      observacao_retorno: item.observacao_retorno || ''
    };
    this.mostrarDetalhes = true;
  }

  fecharDetalhes(): void {
    this.naoConformidadeSelecionada = null;
    this.mostrarDetalhes = false;
  }

  carregarNaoConformidades(): void {
    this.carregando = true;
    this.mensagemErro = '';

    this.service.listar().subscribe({
      next: (dados) => {
        this.naoConformidades = dados;
        this.carregando = false;
      },
      error: () => {
        this.mensagemErro =
          'Não foi possível carregar as não conformidades.';
        this.carregando = false;
      }
    });
  }

  salvarTratamento(): void {
    if (!this.naoConformidadeSelecionada || this.salvandoTratamento) {
      return;
    }

    this.salvandoTratamento = true;
    this.mensagemErro = '';
    this.mensagemSucesso = '';

    this.service.atualizarTratamento(
      this.naoConformidadeSelecionada.id,
      this.tratamentoEditando
    ).subscribe({
      next: () => {
        this.salvandoTratamento = false;
        this.mensagemSucesso = 'Tratamento e acompanhamento atualizados com sucesso.';
        this.fecharDetalhes();
        this.carregarNaoConformidades();
      },
      error: () => {
        this.salvandoTratamento = false;
        this.mensagemErro = 'Não foi possível atualizar o tratamento da não conformidade.';
      }
    });
  }

  get naoConformidadesFiltradas(): NaoConformidade[] {
    return this.naoConformidades.filter((item) => {
      const termo = this.pesquisa.trim().toLowerCase();

      const correspondePesquisa =
        !termo ||
        item.titulo.toLowerCase().includes(termo) ||
        item.descricao.toLowerCase().includes(termo);

      const correspondeGravidade =
        !this.filtroGravidade ||
        item.gravidade === this.filtroGravidade;

      const correspondeSituacao =
        !this.filtroSituacao ||
        item.situacao === this.filtroSituacao;

      const correspondeTratamento =
        !this.filtroTratamento ||
        item.tipo_tratamento === this.filtroTratamento;

      return correspondePesquisa &&
        correspondeGravidade &&
        correspondeSituacao &&
        correspondeTratamento;
    });
  }

  get totalCriticas(): number {
    return this.naoConformidades.filter(
      item => item.gravidade === 'Critica'
    ).length;
  }

  get totalAbertas(): number {
    return this.naoConformidades.filter(
      item => item.situacao === 'Aberta'
    ).length;
  }

  get totalEncaminhamentos(): number {
    return this.naoConformidades.filter(
      item => item.tipo_tratamento === 'Encaminhamento'
    ).length;
  }

  formatarGravidade(gravidade: GravidadeNaoConformidade): string {
    const nomes: Record<GravidadeNaoConformidade, string> = {
      Baixa: 'Baixa',
      Media: 'Média',
      Alta: 'Alta',
      Critica: 'Crítica'
    };

    return nomes[gravidade];
  }

  formatarSituacao(situacao: SituacaoNaoConformidade): string {
    const nomes: Record<SituacaoNaoConformidade, string> = {
      Aberta: 'Aberta',
      EmTratamento: 'Em tratamento',
      AguardandoRetorno: 'Aguardando retorno',
      Resolvida: 'Resolvida',
      Cancelada: 'Cancelada'
    };

    return nomes[situacao];
  }

  formatarTratamento(tipo: TipoTratamento): string {
    return tipo === 'Observacao'
      ? 'Observação'
      : 'Encaminhamento';
  }
}

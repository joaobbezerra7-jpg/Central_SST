
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  NaoConformidadesService,
  NaoConformidade,
  GravidadeNaoConformidade,
  TipoTratamento,
  SituacaoNaoConformidade
} from '../../../core/services/nao-conformidades';

@Component({
  selector: 'app-gerenciar-nao-conformidades',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './gerenciar-nao-conformidades.html',
  styleUrl: './gerenciar-nao-conformidades.css'
})
export class GerenciarNaoConformidades implements OnInit {

  private service = inject(NaoConformidadesService);

  naoConformidades: NaoConformidade[] = [];

  // Controle dos detalhes
  naoConformidadeSelecionada: NaoConformidade | null = null;
  mostrarDetalhes = false;

  carregando = false;
  mensagemErro = '';

  pesquisa = '';
  filtroGravidade = '';
  filtroSituacao = '';
  filtroTratamento = '';

  ngOnInit(): void {
    this.carregarNaoConformidades();
  }

  abrirDetalhes(item: NaoConformidade): void {
    this.naoConformidadeSelecionada = item;
    this.mostrarDetalhes = true;
  }
  
  fecharDetalhes(): void {
    this.naoConformidadeSelecionada = null;
    this.mostrarDetalhes = false;
  }

  carregarNaoConformidades(): void {
    this.carregando = true;
    this.mensagemErro = '';

    // A listagem geral depende da defini├º├úo do endpoint pelo backend.
    // Por enquanto, a consulta utiliza a rota geral provis├│ria.
    this.service.listar().subscribe({
      next: (dados) => {
        this.naoConformidades = dados;
        this.carregando = false;
      },
      error: () => {
        this.mensagemErro =
          'N├úo foi poss├¡vel carregar as n├úo conformidades.';
        this.carregando = false;
      }
    });
  }

  get naoConformidadesFiltradas(): NaoConformidade[] {
    return this.naoConformidades.filter((item) => {

      const correspondePesquisa =
        !this.pesquisa ||
        item.titulo.toLowerCase().includes(this.pesquisa.toLowerCase()) ||
        item.descricao.toLowerCase().includes(this.pesquisa.toLowerCase());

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
      Media: 'M├®dia',
      Alta: 'Alta',
      Critica: 'Cr├¡tica'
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
      ? 'Observa├º├úo'
      : 'Encaminhamento';
  }
}

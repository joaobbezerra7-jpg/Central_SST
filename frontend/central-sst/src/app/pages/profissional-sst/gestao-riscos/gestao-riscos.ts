import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { Router } from '@angular/router';

import { AuthService } from '../../../core/services/auth';
import {
  RiscosService,
  Risco,
  SituacaoRisco,
  NivelRisco,
  MedidaControleResumo,
  OcorrenciaOrigemResumo,
  TransicaoPermitida,
  AnaliseIARisco,
  ROTULOS_SITUACAO_RISCO,
  TRANSICOES_RISCO
} from '../../../core/services/riscos';
import { MedidaControle } from '../../../core/services/medidas-controle';
import { MedidasControleRisco } from '../medidas-controle-risco/medidas-controle-risco';

@Component({
  selector: 'app-gestao-riscos',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, MedidasControleRisco],
  templateUrl: './gestao-riscos.html',
  styleUrl: './gestao-riscos.css'
})
export class GestaoRiscos implements OnInit {

  private riscosService = inject(RiscosService);
  private authService = inject(AuthService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  riscos: Risco[] = [];
  totalRegistros = 0;
  paginaAtual = 1;
  readonly tamanhoPagina = 20;

  carregando = false;
  mensagemErro = '';
  mensagemSucesso = '';

  // Filtros (Tela 3.1)
  filtros = {
    situacao_atual: '' as SituacaoRisco | '',
    classificacao: '' as NivelRisco | '',
    setor: '',
    data_inicio: '',
    data_fim: ''
  };

  // Drawer Detalhe do Risco (Tela 3.2)
  drawerAberto = false;
  carregandoDetalhe = false;
  abaAtiva: 'visao-geral' | 'medidas' | 'comentarios' | 'ia' = 'visao-geral';
  riscoSelecionado: Risco | null = null;
  medidasRisco: MedidaControleResumo[] = [];
  ocorrenciaOrigem: OcorrenciaOrigemResumo | null = null;

  // Edição de avaliação / comentários no drawer
  modoEdicaoAvaliacao = false;
  salvandoEdicao = false;
  edicaoAvaliacao = {
    perigo: '',
    pessoas_expostas: '',
    consequencias: '',
    probabilidade: 'Baixa' as NivelRisco,
    severidade: 'Baixa' as NivelRisco,
    classificacao: 'Baixa' as NivelRisco,
    evidencia: '',
    comentarios: '',
    data_proxima_reavaliacao: ''
  };

  // Modal de transição de estado (T1–T15)
  modalTransicaoAberto = false;
  transicaoSelecionada: TransicaoPermitida | null = null;
  justificativaTransicao = '';
  executandoTransicao = false;

  // Assistente de IA (Grazielle)
  carregandoIA = false;
  analiseIA: AnaliseIARisco | null = null;
  relatorioIA = '';

  ngOnInit(): void {
    this.carregarRiscos();

    const riscoIdParam = this.route.snapshot.queryParamMap.get('risco_id');
    if (riscoIdParam) {
      this.abrirDrawer(Number(riscoIdParam));
    }
  }

  get ehProfissionalSST(): boolean {
    return this.authService.obterUsuario()?.perfil === 'ProfissionalSST';
  }

  get ehAdministrador(): boolean {
    return this.authService.obterUsuario()?.perfil === 'Administrador';
  }

  get usuarioLogadoId(): number | undefined {
    return this.authService.obterUsuario()?.id;
  }

  get totalPaginas(): number {
    return Math.max(1, Math.ceil(this.totalRegistros / this.tamanhoPagina));
  }

  get rotaPainel(): string {
    return this.authService.obterUsuario()?.perfil === 'Administrador'
      ? '/admin/dashboard'
      : '/profissional-sst/dashboard';
  }

  get textoPainel(): string {
    return this.authService.obterUsuario()?.perfil === 'Administrador'
      ? '← Painel Administrativo'
      : '← Painel SST';
  }

  carregarRiscos(pagina = 1): void {
    this.paginaAtual = pagina;
    this.carregando = true;
    this.mensagemErro = '';

    this.riscosService.listar({
      ...this.filtros,
      pagina: this.paginaAtual,
      tamanho: this.tamanhoPagina
    }).subscribe({
      next: (res) => {
        this.riscos = res.itens || [];
        this.totalRegistros = res.total ?? this.riscos.length;
        this.carregando = false;
      },
      error: () => {
        this.mensagemErro = 'Não foi possível carregar os riscos.';
        this.carregando = false;
      }
    });
  }

  limparFiltros(): void {
    this.filtros = {
      situacao_atual: '',
      classificacao: '',
      setor: '',
      data_inicio: '',
      data_fim: ''
    };
    this.carregarRiscos(1);
  }

  abrirOcorrenciaOrigem(ocorrenciaId: number): void {
    this.fecharDrawer();
    this.router.navigate(['/profissional-sst/ocorrencias'], {
      queryParams: { ocorrencia_id: ocorrenciaId }
    });
  }

  abrirDrawer(riscoId: number, abaInicial: 'visao-geral' | 'medidas' | 'comentarios' | 'ia' = 'visao-geral'): void {
    this.drawerAberto = true;
    this.carregandoDetalhe = true;
    this.abaAtiva = abaInicial;
    this.modoEdicaoAvaliacao = false;
    this.analiseIA = null;
    this.relatorioIA = '';

    this.riscosService.buscarPorId(riscoId).subscribe({
      next: (res) => {
        this.riscoSelecionado = res.risco;
        this.medidasRisco = res.medidas || [];
        this.ocorrenciaOrigem = res.ocorrencia || null;
        this.preencherFormularioEdicao(res.risco);
        this.carregandoDetalhe = false;
      },
      error: () => {
        this.mensagemErro = 'Não foi possível carregar os detalhes do risco.';
        this.carregandoDetalhe = false;
        this.fecharDrawer();
      }
    });
  }

  fecharDrawer(): void {
    this.drawerAberto = false;
    this.riscoSelecionado = null;
    this.medidasRisco = [];
    this.ocorrenciaOrigem = null;
    this.modoEdicaoAvaliacao = false;
  }

  private preencherFormularioEdicao(risco: Risco): void {
    this.edicaoAvaliacao = {
      perigo: risco.perigo,
      pessoas_expostas: risco.pessoas_expostas,
      consequencias: risco.consequencias,
      probabilidade: risco.probabilidade,
      severidade: risco.severidade,
      classificacao: risco.classificacao,
      evidencia: risco.evidencia || '',
      comentarios: risco.comentarios || '',
      data_proxima_reavaliacao: risco.data_proxima_reavaliacao
        ? risco.data_proxima_reavaliacao.slice(0, 10)
        : ''
    };
  }

  salvarEdicaoRisco(): void {
    if (!this.riscoSelecionado || this.salvandoEdicao || this.riscoSelecionado.situacao_atual === 'Encerrado') {
      return;
    }

    this.salvandoEdicao = true;
    this.mensagemErro = '';

    this.riscosService.atualizarAvaliacao(this.riscoSelecionado.id, {
      ...this.edicaoAvaliacao,
      data_proxima_reavaliacao: this.edicaoAvaliacao.data_proxima_reavaliacao || null
    }).subscribe({
      next: (res) => {
        this.riscoSelecionado = res.risco;
        this.modoEdicaoAvaliacao = false;
        this.salvandoEdicao = false;
        this.mensagemSucesso = 'Dados do risco atualizados com sucesso.';
        this.carregarRiscos(this.paginaAtual);
      },
      error: () => {
        this.salvandoEdicao = false;
        this.mensagemErro = 'Não foi possível atualizar os dados do risco.';
      }
    });
  }

  onMedidasAtualizadas(medidas: MedidaControle[]): void {
    this.medidasRisco = medidas.map(m => ({
      id: m.id,
      descricao: m.descricao,
      responsavel_nome: m.responsavel_nome,
      prazo: m.prazo,
      prioridade: m.prioridade,
      situacao: m.situacao,
      eficacia_verificada: m.situacao === 'Verificada'
    }));
  }

  acionarControleDoRisco(): void {
    if (!this.riscoSelecionado) return;
    const transicaoT6 = this.obterTransicoesDisponiveis(this.riscoSelecionado)
      .find(t => t.para === 'Controlado');

    if (transicaoT6) {
      this.abrirModalTransicao(this.riscoSelecionado, transicaoT6);
    }
  }

  obterTransicoesDisponiveis(risco: Risco): TransicaoPermitida[] {
    const todas = TRANSICOES_RISCO[risco.situacao_atual] || [];
    return todas.filter(t => (t.exclusivaAdmin ? this.ehAdministrador : this.ehProfissionalSST));
  }

  abrirModalTransicao(risco: Risco, transicao: TransicaoPermitida): void {
    this.riscoSelecionado = risco;
    this.transicaoSelecionada = transicao;
    this.justificativaTransicao = '';
    this.modalTransicaoAberto = true;
  }

  fecharModalTransicao(): void {
    this.modalTransicaoAberto = false;
    this.transicaoSelecionada = null;
    this.justificativaTransicao = '';
  }

  confirmarTransicao(): void {
    if (!this.riscoSelecionado || !this.transicaoSelecionada || this.executandoTransicao) return;
    if (this.justificativaTransicao.trim().length < 5) return;

    this.executandoTransicao = true;
    this.mensagemErro = '';

    const requisicao$ = this.transicaoSelecionada.codigo === 'T15'
      ? this.riscosService.reabrir(this.riscoSelecionado.id, this.justificativaTransicao.trim())
      : this.riscosService.transicionar(this.riscoSelecionado.id, {
          de: this.riscoSelecionado.situacao_atual,
          para: this.transicaoSelecionada.para,
          justificativa: this.justificativaTransicao.trim()
        });

    requisicao$.subscribe({
      next: () => {
        const idAtual = this.riscoSelecionado!.id;
        this.executandoTransicao = false;
        this.fecharModalTransicao();
        this.mensagemSucesso = 'Situação do risco atualizada com sucesso.';
        this.carregarRiscos(this.paginaAtual);
        if (this.drawerAberto) {
          this.abrirDrawer(idAtual, this.abaAtiva);
        }
      },
      error: () => {
        this.executandoTransicao = false;
        this.mensagemErro = 'Não foi possível concluir a transição. Verifique as pré-condições obrigatórias.';
      }
    });
  }

  solicitarAnaliseIA(): void {
    if (!this.riscoSelecionado || this.carregandoIA) return;
    this.carregandoIA = true;
    this.riscosService.gerarAnaliseIA(this.riscoSelecionado.id).subscribe({
      next: (res) => {
        this.analiseIA = res;
        this.carregandoIA = false;
      },
      error: () => {
        this.mensagemErro = 'Não foi possível gerar a análise assistiva por IA.';
        this.carregandoIA = false;
      }
    });
  }

  solicitarRelatorioIA(): void {
    if (!this.riscoSelecionado || this.carregandoIA) return;
    this.carregandoIA = true;
    this.riscosService.gerarRelatorioIA(this.riscoSelecionado.id).subscribe({
      next: (res) => {
        this.relatorioIA = res.relatorio;
        this.carregandoIA = false;
      },
      error: () => {
        this.mensagemErro = 'Não foi possível gerar o relatório assistido por IA.';
        this.carregandoIA = false;
      }
    });
  }

  formatarSituacao(situacao: SituacaoRisco): string {
    return ROTULOS_SITUACAO_RISCO[situacao] || situacao;
  }

  formatarNivel(nivel: NivelRisco): string {
    const mapa: Record<NivelRisco, string> = {
      Baixa: 'Baixa',
      Media: 'Média',
      Alta: 'Alta',
      Critica: 'Crítica'
    };
    return mapa[nivel] || nivel;
  }
}
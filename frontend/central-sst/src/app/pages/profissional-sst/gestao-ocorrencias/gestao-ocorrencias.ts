import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { AuthService } from '../../../core/services/auth';
import {
  IntegracaoService,
  Ocorrencia,
  SituacaoOcorrencia,
  RespostaRelacoesIA,
  ROTULOS_SITUACAO_OCORRENCIA
} from '../../../core/services/integracao';

@Component({
  selector: 'app-gestao-ocorrencias',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './gestao-ocorrencias.html',
  styleUrl: './gestao-ocorrencias.css'
})
export class GestaoOcorrencias implements OnInit {

  private integracaoService = inject(IntegracaoService);
  private authService = inject(AuthService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  ocorrencias: Ocorrencia[] = [];
  carregando = false;
  mensagemErro = '';
  mensagemSucesso = '';

  filtroSituacao: SituacaoOcorrencia | '' = '';

  // Drawer Detalhe da Ocorrência (2.2)
  drawerAberto = false;
  carregandoDetalhe = false;
  ocorrenciaSelecionada: Ocorrencia | null = null;

  // Investigação e Reabertura
  salvandoInvestigacao = false;
  formInvestigacao = {
    investigacao: '',
    causa_raiz: '',
    encerrar: false
  };

  justificativaReabertura = '';
  reabrindo = false;

  // IA Integrada (Grazielle)
  carregandoIA = false;
  relacoesIA: RespostaRelacoesIA | null = null;
  relatorioIntegradoIA = '';

  ngOnInit(): void {
    this.carregarOcorrencias();

    const ocorrenciaIdParam = this.route.snapshot.queryParamMap.get('ocorrencia_id');
    if (ocorrenciaIdParam) {
      this.abrirDrawer(Number(ocorrenciaIdParam));
    }
  }

  get ehProfissionalSST(): boolean {
    return this.authService.obterUsuario()?.perfil === 'ProfissionalSST';
  }

  carregarOcorrencias(): void {
    this.carregando = true;
    this.mensagemErro = '';

    this.integracaoService.listarOcorrencias({
      situacao_atual: this.filtroSituacao
    }).subscribe({
      next: (res) => {
        this.ocorrencias = res.itens || [];
        this.carregando = false;
      },
      error: () => {
        this.mensagemErro = 'Não foi possível carregar as ocorrências.';
        this.carregando = false;
      }
    });
  }

  abrirDrawer(id: number): void {
    this.drawerAberto = true;
    this.carregandoDetalhe = true;
    this.justificativaReabertura = '';

    this.integracaoService.buscarOcorrenciaPorId(id).subscribe({
      next: (oc) => {
        this.ocorrenciaSelecionada = oc;
        this.formInvestigacao = {
          investigacao: oc.investigacao || '',
          causa_raiz: oc.causa_raiz || '',
          encerrar: false
        };
        this.carregandoDetalhe = false;
      },
      error: () => {
        this.mensagemErro = 'Não foi possível carregar os detalhes da ocorrência.';
        this.carregandoDetalhe = false;
        this.fecharDrawer();
      }
    });
  }

  fecharDrawer(): void {
    this.drawerAberto = false;
    this.ocorrenciaSelecionada = null;
  }

  podeCriarRisco(oc: Ocorrencia): boolean {
    if (!this.ehProfissionalSST || oc.risco_id) return false;
    return oc.situacao_atual === 'EmInvestigacao' || oc.situacao_atual === 'Encerrada';
  }

  navegarParaCriarRisco(oc: Ocorrencia): void {
    this.router.navigate(['/profissional-sst/riscos/criar'], {
      queryParams: {
        origem: 'Ocorrencia',
        ocorrencia_id: oc.id,
        tipo: oc.tipo,
        gravidade_real: oc.gravidade_real,
        gravidade_potencial: oc.gravidade_potencial,
        descricao: oc.descricao
      }
    });
  }

  abrirDrawerRisco(riscoId: number): void {
    this.router.navigate(['/profissional-sst/riscos'], {
      queryParams: { risco_id: riscoId }
    });
  }

  salvarInvestigacao(): void {
    if (!this.ocorrenciaSelecionada || this.salvandoInvestigacao) return;
    if (!this.formInvestigacao.investigacao.trim() || !this.formInvestigacao.causa_raiz.trim()) return;

    this.salvandoInvestigacao = true;
    this.mensagemErro = '';

    this.integracaoService.registrarInvestigacao(this.ocorrenciaSelecionada.id, {
      investigacao: this.formInvestigacao.investigacao.trim(),
      causa_raiz: this.formInvestigacao.causa_raiz.trim(),
      encerrar: this.formInvestigacao.encerrar
    }).subscribe({
      next: (atualizada) => {
        this.ocorrenciaSelecionada = atualizada;
        this.salvandoInvestigacao = false;
        this.mensagemSucesso = 'Investigação registrada com sucesso.';
        this.carregarOcorrencias();
      },
      error: () => {
        this.salvandoInvestigacao = false;
        this.mensagemErro = 'Não foi possível salvar a investigação da ocorrência.';
      }
    });
  }

  reabrirOcorrencia(): void {
    if (!this.ocorrenciaSelecionada || !this.justificativaReabertura.trim() || this.reabrindo) return;

    this.reabrindo = true;
    this.mensagemErro = '';

    this.integracaoService.reabrirOcorrencia(
      this.ocorrenciaSelecionada.id,
      this.justificativaReabertura.trim()
    ).subscribe({
      next: (atualizada) => {
        this.ocorrenciaSelecionada = atualizada;
        this.justificativaReabertura = '';
        this.reabrindo = false;
        this.mensagemSucesso = 'Ocorrência reaberta com justificativa registrada.';
        this.carregarOcorrencias();
      },
      error: () => {
        this.reabrindo = false;
        this.mensagemErro = 'Não foi possível reabrir a ocorrência.';
      }
    });
  }

  solicitarRelacoesIA(): void {
    if (this.carregandoIA) return;
    this.carregandoIA = true;
    this.integracaoService.analisarRelacoesIntegracao({
      ocorrencias: this.ocorrencias
    }).subscribe({
      next: (res) => {
        this.relacoesIA = res;
        this.carregandoIA = false;
      },
      error: () => {
        this.carregandoIA = false;
        this.mensagemErro = 'Não foi possível consultar as sugestões de relação da IA.';
      }
    });
  }

  solicitarRelatorioConsolidadoIA(): void {
    if (this.carregandoIA) return;
    this.carregandoIA = true;
    this.integracaoService.gerarRelatorioIntegracao({
      ocorrencias: this.ocorrencias
    }).subscribe({
      next: (res) => {
        this.relatorioIntegradoIA = res.relatorio;
        this.carregandoIA = false;
      },
      error: () => {
        this.carregandoIA = false;
        this.mensagemErro = 'Não foi possível gerar o relatório consolidado da IA.';
      }
    });
  }

  formatarSituacao(s: SituacaoOcorrencia): string {
    return ROTULOS_SITUACAO_OCORRENCIA[s] || s;
  }
}
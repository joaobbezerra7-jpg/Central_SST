import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  MedidasControleService,
  MedidaControle,
  HierarquiaControle,
  SituacaoMedidaControle,
  ResultadoVerificacaoEficacia,
  ROTULOS_HIERARQUIA_CONTROLE,
  ROTULOS_SITUACAO_MEDIDA,
  ROTULOS_RESULTADO_EFICACIA
} from '../../../core/services/medidas-controle';
import { NivelRisco, SituacaoRisco } from '../../../core/services/riscos';

@Component({
  selector: 'app-medidas-controle-risco',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './medidas-controle-risco.html',
  styleUrl: './medidas-controle-risco.css'
})
export class MedidasControleRisco implements OnChanges {

  private medidasService = inject(MedidasControleService);

  @Input({ required: true }) riscoId!: number;
  @Input() riscoSituacao: SituacaoRisco = 'Ativo';
  @Input() podeGerenciar = false;
  @Input() usuarioAtualId?: number;

  @Output() medidasAtualizadas = new EventEmitter<MedidaControle[]>();
  @Output() solicitarControleRisco = new EventEmitter<void>();

  medidas: MedidaControle[] = [];
  carregando = false;
  mensagemErro = '';
  mensagemSucesso = '';

  // Filtros
  filtroSituacao: SituacaoMedidaControle | '' = '';
  filtroResponsavel = '';

  // Modal Criar / Editar Medida
  modalFormularioAberto = false;
  medidaEmEdicao: MedidaControle | null = null;
  salvandoMedida = false;

  formularioMedida = {
    descricao: '',
    hierarquia: '' as HierarquiaControle | '',
    responsavel_id: null as number | null,
    prazo: '',
    prioridade: 'Media' as NivelRisco,
    situacao: 'Pendente' as SituacaoMedidaControle,
    evidencia: ''
  };

  // Modal Verificação de Eficácia
  modalVerificacaoAberto = false;
  medidaVerificando: MedidaControle | null = null;
  verificando = false;
  formularioVerificacao = {
    resultado_verificacao: '' as ResultadoVerificacaoEficacia | '',
    justificativa_verificacao: ''
  };

  // Modal Cancelamento
  modalCancelamentoAberto = false;
  medidaCancelando: MedidaControle | null = null;
  justificativaCancelamento = '';
  cancelando = false;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['riscoId'] && this.riscoId) {
      this.carregarMedidas();
    }
  }

  get riscoEncerrado(): boolean {
    return this.riscoSituacao === 'Encerrado';
  }

  get responsaveisDisponiveis(): { id: number; nome: string }[] {
    const mapa = new Map<number, string>();
    this.medidas.forEach(m => {
      if (m.responsavel_id) {
        mapa.set(m.responsavel_id, m.responsavel_nome || `Usuário #${m.responsavel_id}`);
      }
    });
    return Array.from(mapa.entries()).map(([id, nome]) => ({ id, nome }));
  }

  get podeMarcarComoControlado(): boolean {
    if (!this.podeGerenciar) return false;
    if (!['Ativo', 'EmTratamento'].includes(this.riscoSituacao)) return false;

    const obrigatorias = this.medidas.filter(
      m => m.situacao !== 'Cancelada' && (m.obrigatoria !== false)
    );

    if (obrigatorias.length === 0) return false;
    return obrigatorias.every(m => m.situacao === 'Verificada');
  }

  carregarMedidas(): void {
    if (!this.riscoId) return;
    this.carregando = true;
    this.mensagemErro = '';

    this.medidasService.listar(this.riscoId, {
      situacao: this.filtroSituacao,
      responsavel_id: this.filtroResponsavel
    }).subscribe({
      next: (res) => {
        this.medidas = res.itens || [];
        this.carregando = false;
        this.medidasAtualizadas.emit(this.medidas);
      },
      error: () => {
        this.mensagemErro = 'Não foi possível carregar as medidas de controle.';
        this.carregando = false;
      }
    });
  }

  abrirModalCriar(): void {
    this.medidaEmEdicao = null;
    this.formularioMedida = {
      descricao: '',
      hierarquia: '',
      responsavel_id: this.usuarioAtualId ?? null,
      prazo: '',
      prioridade: 'Media',
      situacao: 'Pendente',
      evidencia: ''
    };
    this.modalFormularioAberto = true;
  }

  abrirModalEditar(medida: MedidaControle): void {
    this.medidaEmEdicao = medida;
    this.formularioMedida = {
      descricao: medida.descricao,
      hierarquia: medida.hierarquia,
      responsavel_id: medida.responsavel_id,
      prazo: medida.prazo ? medida.prazo.slice(0, 10) : '',
      prioridade: medida.prioridade,
      situacao: medida.situacao,
      evidencia: medida.evidencia || ''
    };
    this.modalFormularioAberto = true;
  }

  fecharModalFormulario(): void {
    this.modalFormularioAberto = false;
    this.medidaEmEdicao = null;
  }

  get formularioMedidaValido(): boolean {
    return (
      this.formularioMedida.descricao.trim().length >= 20 &&
      !!this.formularioMedida.hierarquia &&
      !!this.formularioMedida.responsavel_id &&
      this.formularioMedida.responsavel_id > 0 &&
      !!this.formularioMedida.prazo &&
      !!this.formularioMedida.prioridade
    );
  }

  salvarMedida(): void {
    if (!this.formularioMedidaValido || this.salvandoMedida) return;

    this.salvandoMedida = true;
    this.mensagemErro = '';

    const payloadBase = {
      descricao: this.formularioMedida.descricao.trim(),
      hierarquia: this.formularioMedida.hierarquia as HierarquiaControle,
      responsavel_id: Number(this.formularioMedida.responsavel_id),
      prazo: this.formularioMedida.prazo,
      prioridade: this.formularioMedida.prioridade,
      ...(this.formularioMedida.evidencia.trim() ? { evidencia: this.formularioMedida.evidencia.trim() } : {})
    };

    const req$ = this.medidaEmEdicao
      ? this.medidasService.editar(this.riscoId, this.medidaEmEdicao.id, {
          ...payloadBase,
          situacao: this.formularioMedida.situacao
        })
      : this.medidasService.criar(this.riscoId, payloadBase);

    req$.subscribe({
      next: () => {
        this.salvandoMedida = false;
        this.fecharModalFormulario();
        this.mensagemSucesso = this.medidaEmEdicao
          ? 'Medida de controle atualizada com sucesso.'
          : 'Medida de controle criada com sucesso.';
        this.carregarMedidas();
      },
      error: () => {
        this.salvandoMedida = false;
        this.mensagemErro = 'Não foi possível salvar a medida de controle.';
      }
    });
  }

  abrirModalVerificacao(medida: MedidaControle): void {
    this.medidaVerificando = medida;
    this.formularioVerificacao = {
      resultado_verificacao: '',
      justificativa_verificacao: ''
    };
    this.modalVerificacaoAberto = true;
  }

  fecharModalVerificacao(): void {
    this.modalVerificacaoAberto = false;
    this.medidaVerificando = null;
  }

  confirmarVerificacao(): void {
    if (
      !this.medidaVerificando ||
      !this.formularioVerificacao.resultado_verificacao ||
      !this.formularioVerificacao.justificativa_verificacao.trim() ||
      this.verificando
    ) {
      return;
    }

    this.verificando = true;
    this.mensagemErro = '';

    this.medidasService.verificarEficacia(this.riscoId, this.medidaVerificando.id, {
      resultado_verificacao: this.formularioVerificacao.resultado_verificacao,
      justificativa_verificacao: this.formularioVerificacao.justificativa_verificacao.trim()
    }).subscribe({
      next: () => {
        this.verificando = false;
        this.fecharModalVerificacao();
        this.mensagemSucesso = 'Verificação de eficácia registrada com sucesso.';
        this.carregarMedidas();
      },
      error: () => {
        this.verificando = false;
        this.mensagemErro = 'Não foi possível registrar a verificação de eficácia.';
      }
    });
  }

  abrirModalCancelamento(medida: MedidaControle): void {
    this.medidaCancelando = medida;
    this.justificativaCancelamento = '';
    this.modalCancelamentoAberto = true;
  }

  fecharModalCancelamento(): void {
    this.modalCancelamentoAberto = false;
    this.medidaCancelando = null;
    this.justificativaCancelamento = '';
  }

  confirmarCancelamento(): void {
    if (!this.medidaCancelando || !this.justificativaCancelamento.trim() || this.cancelando) return;

    this.cancelando = true;
    this.mensagemErro = '';

    this.medidasService.cancelar(
      this.riscoId,
      this.medidaCancelando.id,
      this.justificativaCancelamento.trim()
    ).subscribe({
      next: () => {
        this.cancelando = false;
        this.fecharModalCancelamento();
        this.mensagemSucesso = 'Medida de controle cancelada.';
        this.carregarMedidas();
      },
      error: () => {
        this.cancelando = false;
        this.mensagemErro = 'Não foi possível cancelar a medida de controle.';
      }
    });
  }

  podeEditarMedida(medida: MedidaControle): boolean {
    if (this.riscoEncerrado || medida.situacao === 'Cancelada') return false;
    return this.podeGerenciar || (!!this.usuarioAtualId && medida.responsavel_id === this.usuarioAtualId);
  }

  formatarHierarquia(h: HierarquiaControle): string {
    return ROTULOS_HIERARQUIA_CONTROLE[h] || h;
  }

  formatarSituacao(s: SituacaoMedidaControle): string {
    return ROTULOS_SITUACAO_MEDIDA[s] || s;
  }

  formatarResultado(r: ResultadoVerificacaoEficacia): string {
    return ROTULOS_RESULTADO_EFICACIA[r] || r;
  }
}
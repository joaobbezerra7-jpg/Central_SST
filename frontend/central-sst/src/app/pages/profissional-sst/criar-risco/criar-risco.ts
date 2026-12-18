import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import {
  RiscosService,
  NivelRisco,
  OcorrenciaOrigemResumo
} from '../../../core/services/riscos';

@Component({
  selector: 'app-criar-risco',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './criar-risco.html',
  styleUrl: './criar-risco.css'
})
export class CriarRisco implements OnInit {

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private riscosService = inject(RiscosService);

  origemTipo: 'Manual' | 'Ocorrencia' = 'Manual';
  origemId: number | null = null;
  ocorrenciaResumo: OcorrenciaOrigemResumo | null = null;

  arquivoEvidenciaNome = '';
  salvando = false;
  mensagemErro = '';

  formulario = {
    justificativa_origem: '',
    perigo: '',
    pessoas_expostas: '',
    consequencias: '',
    probabilidade: '' as NivelRisco | '',
    severidade: '' as NivelRisco | '',
    classificacao: '' as NivelRisco | '',
    evidencia: ''
  };


  ngOnInit(): void {
    const origemParam = (this.route.snapshot.queryParamMap.get('origem') || 'manual').toLowerCase();
    const ocorrenciaIdParam = this.route.snapshot.queryParamMap.get('ocorrencia_id');

    if (origemParam === 'ocorrencia' && ocorrenciaIdParam) {
      this.origemTipo = 'Ocorrencia';
      this.origemId = Number(ocorrenciaIdParam);
      this.ocorrenciaResumo = {
        id: this.origemId,
        tipo: this.route.snapshot.queryParamMap.get('tipo') || 'Ocorrência vinculada',
        gravidade_real: this.route.snapshot.queryParamMap.get('gravidade_real') || undefined,
        gravidade_potencial: this.route.snapshot.queryParamMap.get('gravidade_potencial') || undefined,
        descricao: this.route.snapshot.queryParamMap.get('descricao') || 'Registro originado de ocorrência.'
      };
    } else {
      this.origemTipo = 'Manual';
      this.origemId = null;
    }
  }

  aoSelecionarArquivo(evento: Event): void {
    const input = evento.target as HTMLInputElement;
    const arquivo = input.files?.[0];
    if (!arquivo) return;

    this.arquivoEvidenciaNome = arquivo.name;
    this.formulario.evidencia = arquivo.name;
  }

  removerArquivoEvidencia(evento: Event, input: HTMLInputElement): void {
    evento.stopPropagation();
    input.value = '';
    this.arquivoEvidenciaNome = '';
    this.formulario.evidencia = '';
  }

  get formularioValido(): boolean {
    const perigoValido = this.formulario.perigo.trim().length >= 20;
    const camposObrigatorios =
      perigoValido &&
      this.formulario.pessoas_expostas.trim().length > 0 &&
      this.formulario.consequencias.trim().length > 0 &&
      !!this.formulario.probabilidade &&
      !!this.formulario.severidade &&
      !!this.formulario.classificacao;

    if (!camposObrigatorios) return false;

    if (this.origemTipo === 'Manual') {
      return this.formulario.justificativa_origem.trim().length > 0;
    }

    return !!this.origemId;
  }

  salvar(): void {
    if (this.salvando || !this.formularioValido) return;

    this.salvando = true;
    this.mensagemErro = '';

    const basePayload = {
      perigo: this.formulario.perigo.trim(),
      pessoas_expostas: this.formulario.pessoas_expostas.trim(),
      consequencias: this.formulario.consequencias.trim(),
      probabilidade: this.formulario.probabilidade as NivelRisco,
      severidade: this.formulario.severidade as NivelRisco,
      classificacao: this.formulario.classificacao as NivelRisco,
      ...(this.formulario.evidencia.trim() ? { evidencia: this.formulario.evidencia.trim() } : {})
    };

    const requisicao$ = this.origemTipo === 'Ocorrencia' && this.origemId
      ? this.riscosService.criarDeOcorrencia({
          ...basePayload,
          ocorrencia_id: this.origemId
        })
      : this.riscosService.criarManual({
          ...basePayload,
          justificativa_origem: this.formulario.justificativa_origem.trim()
        });

    requisicao$.subscribe({
      next: (resposta) => {
        this.salvando = false;
        this.router.navigate(['/profissional-sst/riscos'], {
          queryParams: { risco_id: resposta.id }
        });
      },
      error: () => {
        this.salvando = false;
        this.mensagemErro = 'Não foi possível registrar o risco. Verifique os dados informados.';
      }
    });
  }
}
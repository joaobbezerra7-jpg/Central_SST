import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute , RouterLink } from '@angular/router';

import { AuthService } from '../../../core/services/auth';
import {
  ChecklistsService,
  Checklist,
  ItemChecklist
} from '../../../core/services/checklists';

import {
  ResultadoItemInspecao,
  GravidadeAchado,
  RespostaItemInspecao,
  ExecucoesInspecoesService
} from '../../../core/services/execucoes-inspecoes';

import { InspecoesService } from '../../../core/services/inspecoes';

@Component({
  selector: 'app-executar-inspecao',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './executar-inspecao.html',
  styleUrl: './executar-inspecao.css'
})
export class ExecutarInspecao implements OnInit {

  private route = inject(ActivatedRoute);
  private authService = inject(AuthService);
  private checklistsService = inject(ChecklistsService);
  private inspecoesService = inject(InspecoesService);
  private execucoesService = inject(ExecucoesInspecoesService);

  inspecaoId = 0;
  checklistId = 0;

  checklist?: Checklist;

  semChecklist = false;
  observacaoGeral = '';
  resumoIA = '';

  carregando = false;
  mensagemErro = '';
  mensagemValidacao = '';
  mensagemSucesso = '';

  salvando = false;

  respostas: RespostaItemInspecao[] = [];

  ngOnInit(): void {
    this.inspecaoId = Number(this.route.snapshot.paramMap.get('id'));
    this.carregarChecklist();
  }

  carregarChecklist(): void {
    this.carregando = true;
    this.mensagemErro = '';

    this.inspecoesService.buscarPorId(this.inspecaoId).subscribe({
      next: (inspecao) => {
        if (!inspecao.checklist_id) {
          this.semChecklist = true;
          this.checklist = undefined;
          this.respostas = [];
          this.carregando = false;
          return;
        }

        this.checklistId = inspecao.checklist_id;

        this.checklistsService.buscarPorId(this.checklistId).subscribe({
          next: (dados) => {
            this.checklist = dados;
            this.respostas = dados.itens.map((item) => ({
              item_checklist_id: item.id,
              resultado: '',
              observacao: ''
            }));
            this.carregando = false;
          },
          error: () => {
            this.mensagemErro = 'Não foi possível carregar o checklist da inspeção.';
            this.carregando = false;
          }
        });
      },
      error: () => {
        this.mensagemErro = 'Não foi possível localizar a inspeção.';
        this.carregando = false;
      }
    });
  }

  obterResposta(item: ItemChecklist): RespostaItemInspecao | undefined {
    return this.respostas.find(r => r.item_checklist_id === item.id);
  }

  atualizarResultado(itemId: number, resultado: ResultadoItemInspecao): void {
    const resposta = this.respostas.find(i => i.item_checklist_id === itemId);
    if (resposta) resposta.resultado = resultado;
  }

  atualizarGravidade(itemId: number, gravidade: GravidadeAchado): void {
    const resposta = this.respostas.find(i => i.item_checklist_id === itemId);
    if (resposta) resposta.gravidade = gravidade;
  }

  atualizarObservacao(itemId: number, observacao: string): void {
    const resposta = this.respostas.find(i => i.item_checklist_id === itemId);
    if (resposta) resposta.observacao = observacao;
  }

  atualizarAcaoRecomendada(itemId: number, acao: string): void {
    const resposta = this.respostas.find(i => i.item_checklist_id === itemId);
    if (resposta) resposta.acao_recomendada = acao;
  }

  atualizarRisco(itemId: number, riscoId: number | null): void {
    const resposta = this.respostas.find(i => i.item_checklist_id === itemId);
    if (resposta) resposta.risco_id = riscoId || undefined;
  }

  adicionarEvidencias(itemId: number, evento: Event): void {
    const input = evento.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;

    const resposta = this.respostas.find(i => i.item_checklist_id === itemId);
    if (!resposta) return;

    const arquivos = Array.from(input.files);

    const formatosPermitidos = [
      'image/jpeg', 'image/png', 'image/webp',
      'application/pdf', 'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'video/mp4', 'video/webm', 'video/quicktime'
    ];

    const tamanhoMaximo = 50 * 1024 * 1024;

    for (const arquivo of arquivos) {
      if (!formatosPermitidos.includes(arquivo.type)) {
        this.mensagemErro = `O arquivo "${arquivo.name}" possui um formato não permitido.`;
        input.value = '';
        return;
      }

      if (arquivo.size > tamanhoMaximo) {
        this.mensagemErro = `O arquivo "${arquivo.name}" ultrapassa o limite de 50 MB.`;
        input.value = '';
        return;
      }
    }

    this.mensagemErro = '';
    if (!resposta.evidencias) resposta.evidencias = [];

    const autorAtual = this.authService.obterUsuario()?.nome || 'Profissional SST';
    const agora = new Date().toLocaleString('pt-BR');

    arquivos.forEach(arquivo => {
      const tipo = arquivo.type.startsWith('image/')
        ? 'Foto'
        : arquivo.type.startsWith('video/')
          ? 'Video'
          : 'Documento';

      resposta.evidencias!.push({
        nome: arquivo.name,
        tipo,
        autor: autorAtual,
        data_hora: agora,
        arquivo
      });
    });

    input.value = '';
  }

  totalNaoConformes(): number {
    return this.respostas.filter(r => r.resultado === 'NaoConforme').length;
  }

  gerarResumoIA(): void {
    if (!this.checklist) {
      this.resumoIA = `Resumo preliminar (sem checklist): ${this.observacaoGeral || 'Nenhuma observação registrada ainda.'}`;
      return;
    }

    const total = this.checklist.itens.length;
    const avaliados = this.respostas.filter(r => r.resultado !== '').length;
    const ncs = this.respostas.filter(r => r.resultado === 'NaoConforme');
    const criticas = ncs.filter(r => r.gravidade === 'Critica' || r.gravidade === 'Alta');
    const semEvidencia = ncs.filter(r => !r.evidencias || r.evidencias.length === 0);
    const obrigatoriosPendentes = this.checklist.itens.filter(
      i => i.obrigatorio && !this.obterResposta(i)?.resultado
    );

    const alertas: string[] = [];
    if (obrigatoriosPendentes.length > 0) {
      alertas.push(`${obrigatoriosPendentes.length} item(ns) obrigatório(s) ainda sem resposta.`);
    }
    if (semEvidencia.length > 0) {
      alertas.push(`${semEvidencia.length} não conformidade(s) sem evidência anexada.`);
    }

    this.resumoIA =
      `Avaliados ${avaliados} de ${total} itens. ` +
      `Identificadas ${ncs.length} não conformidade(s) (${criticas.length} alta/crítica). ` +
      (alertas.length
        ? `Pendências detectadas para revisão: ${alertas.join(' ')}`
        : 'Nenhum dado obrigatório ausente detectado.');
  }

  validarExecucao(): boolean {
    this.mensagemValidacao = '';

    if (this.semChecklist) {
      if (!this.observacaoGeral.trim()) {
        this.mensagemValidacao = 'Registre uma observação sobre a execução da inspeção.';
        return false;
      }
      return true;
    }

    if (!this.checklist) {
      this.mensagemValidacao = 'Nenhum checklist foi carregado.';
      return false;
    }

    const itensObrigatoriosPendentes = this.checklist.itens.filter(item => {
      if (!item.obrigatorio) return false;
      const resposta = this.obterResposta(item);
      return !resposta || resposta.resultado === '';
    });

    if (itensObrigatoriosPendentes.length > 0) {
      this.mensagemValidacao = 'Preencha o resultado de todos os itens obrigatórios.';
      return false;
    }

    const achadosSemGravidade = this.respostas.filter(
      r => r.resultado === 'NaoConforme' && !r.gravidade
    );

    if (achadosSemGravidade.length > 0) {
      this.mensagemValidacao = 'Informe a gravidade de todos os achados não conformes.';
      return false;
    }

    return true;
  }

  finalizarExecucao(): void {
    if (this.salvando || !this.validarExecucao()) return;

    const dados = this.semChecklist
      ? {
          inspecao_id: this.inspecaoId,
          observacao_geral: this.observacaoGeral.trim(),
          respostas: []
        }
      : {
          inspecao_id: this.inspecaoId,
          checklist_id: this.checklist!.id,
          checklist_versao: this.checklist!.versao,
          respostas: this.respostas
        };

    this.salvando = true;
    this.mensagemErro = '';
    this.mensagemSucesso = '';

    this.execucoesService.finalizar(dados).subscribe({
      next: () => {
        this.mensagemSucesso = 'Execução da inspeção registrada com sucesso.';
        this.salvando = false;
      },
      error: (erro) => {
        console.error('Erro ao finalizar inspeção:', erro);
        this.mensagemErro = 'Não foi possível registrar a execução. Verifique a disponibilidade da API.';
        this.salvando = false;
      }
    });
  }
}

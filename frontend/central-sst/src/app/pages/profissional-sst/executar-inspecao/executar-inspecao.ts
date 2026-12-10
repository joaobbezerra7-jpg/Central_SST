
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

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
  imports: [CommonModule, FormsModule],
  templateUrl: './executar-inspecao.html',
  styleUrl: './executar-inspecao.css'
})
export class ExecutarInspecao implements OnInit {

  private route = inject(ActivatedRoute);
  private checklistsService = inject(ChecklistsService);
  private inspecoesService = inject(InspecoesService);
  private execucoesService = inject(ExecucoesInspecoesService);

  inspecaoId = 0;
  checklistId = 0;

  checklist?: Checklist;

  semChecklist = false;
  observacaoGeral = '';

  carregando = false;
  mensagemErro = '';
  mensagemValidacao = '';
  mensagemSucesso = '';

  salvando = false;

  respostas: RespostaItemInspecao[] = [];

  ngOnInit(): void {
    this.inspecaoId = Number(
      this.route.snapshot.paramMap.get('id')
    );

    this.carregarChecklist();
  }

  carregarChecklist(): void {
    this.carregando = true;
    this.mensagemErro = '';
  
    // Primeiro, busca os dados da inspeção.
    this.inspecoesService.buscarPorId(this.inspecaoId).subscribe({
      next: (inspecao) => {
  
        // Verifica se existe checklist associado.
        if (!inspecao.checklist_id) {
          this.semChecklist = true;
          this.checklist = undefined;
          this.respostas = [];
          this.carregando = false;
          return;
        }
  
        this.checklistId = inspecao.checklist_id;
  
        // Depois, carrega o checklist associado.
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
            this.mensagemErro =
              'Não foi possível carregar o checklist da inspeção.';
  
            this.carregando = false;
          }
        });
      },
      error: () => {
        this.mensagemErro =
          'Não foi possível localizar a inspeção.';
  
        this.carregando = false;
      }
    });
  }

  obterResposta(item: ItemChecklist): RespostaItemInspecao | undefined {
    return this.respostas.find(
      resposta => resposta.item_checklist_id === item.id
    );
  }

  atualizarResultado(
    itemId: number,
    resultado: ResultadoItemInspecao
  ): void {
    const resposta = this.respostas.find(
      item => item.item_checklist_id === itemId
    );

    if (resposta) {
      resposta.resultado = resultado;
    }
  }

  atualizarGravidade(
    itemId: number,
    gravidade: GravidadeAchado
  ): void {
    const resposta = this.respostas.find(
      item => item.item_checklist_id === itemId
    );

    if (resposta) {
      resposta.gravidade = gravidade;
    }
  }


  atualizarObservacao(itemId: number, observacao: string): void {
    const resposta = this.respostas.find(
      item => item.item_checklist_id === itemId
    );

    if (resposta) {
      resposta.observacao = observacao;
    }
  }

  atualizarAcaoRecomendada(itemId: number, acao: string): void {
    const resposta = this.respostas.find(
      item => item.item_checklist_id === itemId
    );

    if (resposta) {
      resposta.acao_recomendada = acao;
    }
  }

  adicionarEvidencias(itemId: number, evento: Event): void {
    const input = evento.target as HTMLInputElement;
  
    if (!input.files || input.files.length === 0) {
      return;
    }
  
    const resposta = this.respostas.find(
      item => item.item_checklist_id === itemId
    );
  
    if (!resposta) {
      return;
    }
  
    const arquivos = Array.from(input.files);
  
    const formatosPermitidos = [
      'image/jpeg',
      'image/png',
      'image/webp',
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];
  
    const tamanhoMaximo = 10 * 1024 * 1024;
  
    for (const arquivo of arquivos) {
      if (!formatosPermitidos.includes(arquivo.type)) {
        this.mensagemErro =
          `O arquivo "${arquivo.name}" possui um formato não permitido.`;
        input.value = '';
        return;
      }
  
      if (arquivo.size > tamanhoMaximo) {
        this.mensagemErro =
          `O arquivo "${arquivo.name}" ultrapassa o limite de 10 MB.`;
        input.value = '';
        return;
      }
    }
  
    this.mensagemErro = '';
  
    if (!resposta.evidencias) {
      resposta.evidencias = [];
    }
  
    arquivos.forEach(arquivo => {
      resposta.evidencias!.push({
        nome: arquivo.name,
        arquivo
      });
    });
  
    input.value = '';
  }


  totalNaoConformes(): number {
    return this.respostas.filter(
      resposta => resposta.resultado === 'NaoConforme'
    ).length;
  }


  validarExecucao(): boolean {
    this.mensagemValidacao = '';
  
    // Inspeção sem checklist
    if (this.semChecklist) {
      if (!this.observacaoGeral.trim()) {
        this.mensagemValidacao =
          'Registre uma observação sobre a execução da inspeção.';
        return false;
      }
  
      return true;
    }
  
    // Inspeção com checklist
    if (!this.checklist) {
      this.mensagemValidacao = 'Nenhum checklist foi carregado.';
      return false;
    }
  
    const itensObrigatoriosPendentes = this.checklist.itens.filter(item => {
      if (!item.obrigatorio) {
        return false;
      }
  
      const resposta = this.obterResposta(item);
  
      return !resposta || resposta.resultado === '';
    });
  
    if (itensObrigatoriosPendentes.length > 0) {
      this.mensagemValidacao =
        'Preencha o resultado de todos os itens obrigatórios.';
      return false;
    }
  
    const naoConformidades = this.respostas.filter(
      resposta => resposta.resultado === 'NaoConforme'
    );
  
    const achadosSemGravidade = naoConformidades.filter(
      resposta => !resposta.gravidade
    );
  
    if (achadosSemGravidade.length > 0) {
      this.mensagemValidacao =
        'Informe a gravidade de todos os achados não conformes.';
      return false;
    }
  
    return true;
  }
  

  
  
  
  finalizarExecucao(): void {
    if (this.salvando || !this.validarExecucao()) {
      return;
    }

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
        this.mensagemSucesso =
          'Execução da inspeção registrada com sucesso.';

        this.salvando = false;
      },
      error: (erro) => {
        console.error('Erro ao finalizar inspeção:', erro);

        this.mensagemErro =
          'Não foi possível registrar a execução. Verifique a disponibilidade da API.';

        this.salvando = false;
      }
    });
  }


  
}

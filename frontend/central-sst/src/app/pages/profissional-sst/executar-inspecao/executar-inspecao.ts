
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
  RespostaItemInspecao
} from '../../../core/services/execucoes-inspecoes';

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

  inspecaoId = 0;
  checklistId = 0;

  checklist?: Checklist;

  carregando = false;
  mensagemErro = '';
  mensagemValidacao = '';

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

    // O ID do checklist será recebido pela rota.
    this.checklistId = Number(
      this.route.snapshot.queryParamMap.get('checklistId')
    );

    if (!this.checklistId) {
      this.mensagemErro = 'Nenhum checklist foi informado.';
      this.carregando = false;
      return;
    }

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
        this.mensagemErro = 'Não foi possível carregar o checklist.';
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
  
    if (!this.checklist) {
      this.mensagemValidacao = 'Nenhum checklist foi carregado.';
      return false;
    }
  
    // Verifica se todos os itens obrigatórios foram avaliados.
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
  
    // Verifica se os achados não conformes possuem gravidade.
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
    if (!this.validarExecucao()) {
      return;
    }
  
    if (!this.checklist) {
      return;
    }
  
    const dados = {
      inspecao_id: this.inspecaoId,
      checklist_id: this.checklist.id,
      checklist_versao: this.checklist.versao,
      respostas: this.respostas
    };
  
    console.log('Dados da execução:', dados);
  }
  
}

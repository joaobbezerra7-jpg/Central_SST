
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import {
  ChecklistsService,
  Checklist,
  ItemChecklist
} from '../../../../core/services/checklists';

import {
  ResultadoItemInspecao,
  GravidadeAchado,
  RespostaItemInspecao
} from '../../../../core/services/execucoes-inspecoes';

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
  semChecklist = false;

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
    this.mensagemValidacao = '';
  
    this.checklistId = Number(
      this.route.snapshot.queryParamMap.get('checklistId')
    );
  
    // Permite executar a inspeção sem checklist.
    if (!this.checklistId) {
      this.checklist = undefined;
      this.respostas = [];
      this.semChecklist = true;
      this.carregando = false;
      return;
    }
  
    this.semChecklist = false;
  
    this.checklistsService.buscarPorId(this.checklistId).subscribe({
      next: (dados) => {
        this.checklist = dados;
  
        this.respostas = dados.itens.map((item) => ({
          item_checklist_id: item.id,
          resultado: 'Conforme',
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

        const itensObrigatoriosPendentes = this.checklist.itens.filter(item => {

        if (!item.obrigatorio) {
            return false;
        }

        const resposta = this.obterResposta(item);

        return !resposta?.resultado;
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

        const achadosCriticos = naoConformidades.filter(
        resposta => resposta.gravidade === 'Critica'
        );

        if (achadosCriticos.length > 0) {
        this.mensagemValidacao =
            'Existem achados críticos. Siga o procedimento de comunicação imediata antes de finalizar.';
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

from fastapi import APIRouter
from pydantic import BaseModel
from typing import List

router = APIRouter(
    prefix="/ia/integracao",
    tags=["Integração e Padrões"]
)

class Relacao(BaseModel):
    tipo: str
    origem_id: int
    destino_id: int

class RelacoesOutput(BaseModel):
    relacoes: List[Relacao]
    padroes: List[str]
    observacoes: List[str]

@router.post("/relacoes", response_model=RelacoesOutput)
def identificar_relacoes():
    return RelacoesOutput(
        relacoes=[
            Relacao(tipo="chamado_ocorrencia", origem_id=101, destino_id=55),
            Relacao(tipo="ocorrencia_risco", origem_id=55, destino_id=20)
        ],
        padroes=["Aumento de chamados de queda de altura na Unidade B."],
        observacoes=["Verificar treinamento recente sobre trabalho em altura."]
    )

class RelatorioIntegracaoOutput(BaseModel):
    relatorio: str

@router.post("/relatorio", response_model=RelatorioIntegracaoOutput)
def gerar_relatorio_gerencial():
    return RelatorioIntegracaoOutput(
        relatorio="Relatório Consolidado (Mock)."
    )
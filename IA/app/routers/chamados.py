from fastapi import APIRouter
from pydantic import BaseModel
from typing import List

router = APIRouter(
    prefix="/ia/chamados",
    tags=["Ocorrências (9.1)"]
)

# --- Contrato do /resumo consolidado (seção 9.1) ---
class ResumoOcorrenciaOutput(BaseModel):
    resumo: str
    lacunas: List[str]                  # Informações faltantes
    fatores_investigacao: List[str]     # Fatores que merecem investigação
    hipoteses: List[str]                # Hipóteses claramente identificadas
    perguntas: List[str]                # Perguntas para apoiar a investigação
    alertas: List[str]                  # Alertas adicionais
    limitacoes: str                     # Governança (13.3)

@router.post("/{id}/resumo", response_model=ResumoOcorrenciaOutput)
def gerar_resumo(id: str):
    """
    Gera resumo estruturado da ocorrência.
    Governança (13.3): A IA não valida a ocorrência, não determina causa raiz,
    não aprova gravidade e não encerra investigação. Revisão humana obrigatória.
    """
    return ResumoOcorrenciaOutput(
        resumo="O trabalhador relatou um princípio de incêndio na área de solda, que foi rapidamente controlado.",
        lacunas=["Não foi informado se houve feridos.", "Falta a descrição do equipamento utilizado."],
        fatores_investigacao=["Verificar se a manutenção preventiva do equipamento estava em dia."],
        hipoteses=["Possível falha no isolamento elétrico da máquina de solda (hipótese não confirmada)."],
        perguntas=["O trabalhador utilizava os EPIs adequados no momento do incidente?"],
        alertas=["Verificar a validade dos extintores da área imediatamente."],
        limitacoes="Esta é uma análise assistiva. As hipóteses e alertas não substituem a investigação técnica presencial."
    )

# --- Sugestão de inspeção (governança: apenas sugere) ---
class SugestaoInspecaoOutput(BaseModel):
    sugestao: str
    justificativa: str

@router.post("/{id}/sugestao-inspecao", response_model=SugestaoInspecaoOutput)
def sugerir_inspecao(id: str):
    """
    Avalia a necessidade de inspeção física.
    Governança: A IA apenas sugere; a decisão final é do profissional SST.
    """
    return SugestaoInspecaoOutput(
        sugestao="Recomenda-se realizar uma inspeção física no local.",
        justificativa="O chamado menciona um princípio de incêndio, o que exige verificação presencial das condições de segurança e dos equipamentos de combate a incêndio."
    )
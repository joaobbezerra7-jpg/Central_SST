from fastapi import APIRouter
from pydantic import BaseModel
from typing import List

router = APIRouter(
    prefix="/ia/inspecoes",
    tags=["Inspeções (9.2)"]
)

# --- Resumo e identificação de inconsistências ---
class ResumoInspecaoOutput(BaseModel):
    resumo: str
    lacunas: List[str]
    inconsistencias: List[str]
    observacoes: List[str]
    limitacoes: str

@router.post("/{id}/resumo", response_model=ResumoInspecaoOutput)
def gerar_resumo_inspecao(id: str):
    """
    Gera resumo assistido da inspeção.
    Governança: A IA NÃO analisa imagens/vídeos no MVP. Revisão humana obrigatória.
    """
    return ResumoInspecaoOutput(
        resumo="Inspeção realizada na área de caldeiras. Foram encontrados 3 itens não conformes.",
        lacunas=["Falta a assinatura do responsável pela área no checklist."],
        inconsistencias=["O item 5 foi marcado como 'Conforme', mas a descrição relata vazamento."],
        observacoes=["Priorizar a correção do vazamento na caldeira B."],
        limitacoes="Análise restrita a dados textuais. Imagens e vídeos não foram analisados no MVP."
    )

# --- Relatório de Inspeção ---
class RelatorioInspecaoOutput(BaseModel):
    relatorio: str

@router.post("/{id}/relatorio", response_model=RelatorioInspecaoOutput)
def gerar_relatorio_inspecao(id: str):
    """
    Gera relatório assistido da inspeção.
    Governança: Revisão humana obrigatória.
    """
    return RelatorioInspecaoOutput(
        relatorio="Relatório mockado da inspeção. A ser detalhado com os dados reais na Sprint 4."
    )
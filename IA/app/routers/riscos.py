from fastapi import APIRouter
from pydantic import BaseModel
from typing import List

router = APIRouter(
    prefix="/ia/riscos",
    tags=["Riscos (9.3)"]
)

# --- Análise de Risco consolidada (seção 9.3) ---
class AnaliseRiscoOutput(BaseModel):
    resumo: str
    lacunas: List[str]            # Informações ausentes
    inconsistencias: List[str]    # Informações contraditórias
    relacoes: List[str]           # Possíveis relações com outros módulos
    observacoes: List[str]        # Observações para revisão
    limitacoes: str               # Governança

@router.post("/{id}/analise", response_model=AnaliseRiscoOutput)
def analisar_risco(id: str):
    """
    Gera análise assistiva do risco.
    Governança: A IA não aprova avaliações, não altera a classificação oficial
    e não determina controles. Revisão humana obrigatória.
    """
    return AnaliseRiscoOutput(
        resumo="O risco de queda de altura foi identificado na plataforma de manutenção.",
        lacunas=["Não há registro da última inspeção dos cintos de segurança."],
        inconsistencias=["A probabilidade foi marcada como 'Baixa', mas a severidade indica 'Alta', o que merece revisão."],
        relacoes=["Possível relação com a ocorrência #45 (quase acidente na mesma plataforma)."],
        observacoes=["Verificar se os EPIs estão dentro do prazo de validade."],
        limitacoes="Análise assistiva. A classificação oficial do risco permanece inalterada e deve ser revisada por profissional habilitado."
    )

# --- Relatório de Risco (conforme 9.3: apoiar elaboração de relatórios) ---
class RelatorioRiscoOutput(BaseModel):
    relatorio: str

@router.post("/{id}/relatorio", response_model=RelatorioRiscoOutput)
def gerar_relatorio_risco(id: str):
    """
    Gera relatório assistido do risco.
    Governança: Revisão humana obrigatória.
    """
    return RelatorioRiscoOutput(
        relatorio="Relatório mockado do risco. Aguardando definição final da equipe sobre o formato exato de saída."
    )
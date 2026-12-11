from fastapi import APIRouter
from pydantic import BaseModel
from typing import List

router = APIRouter(
    prefix="/ia/indicadores",
    tags=["Indicadores (9.4)"]
)

class AnaliseIndicadorOutput(BaseModel):
    resumo: str
    explicacao: str
    padroes: List[str]
    relacoes: List[str]
    limitacoes: str

@router.post("/{id}/analise", response_model=AnaliseIndicadorOutput)
def analisar_indicador(id: str):
    """
    Gera análise assistida do indicador.
    Governança: A IA NÃO faz perguntas livres complexas nem análises avançadas.
    """
    return AnaliseIndicadorOutput(
        resumo="O indicador de taxa de frequência de acidentes apresentou alta de 15% no trimestre.",
        explicacao="A alta está concentrada na Unidade B, especialmente no turno da noite.",
        padroes=["Aumento de ocorrências do tipo 'quase acidente' nas sextas-feiras."],
        relacoes=["Possível relação com a redução de efetivo no turno noturno."],
        limitacoes="Análise descritiva simples. Não constitui previsão ou inferência causal."
    )

class RelatorioIndicadorOutput(BaseModel):
    relatorio: str

@router.post("/{id}/relatorio", response_model=RelatorioIndicadorOutput)
def gerar_relatorio_indicador(id: str):
    """
    Gera relatório assistido do indicador.
    Governança: Revisão humana obrigatória.
    """
    return RelatorioIndicadorOutput(
        relatorio="Relatório mockado do indicador. A ser detalhado com dados reais."
    )
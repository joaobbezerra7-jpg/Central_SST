"""
Central SST — Serviço de Inteligência Artificial.
Ponto de entrada do serviço FastAPI.
"""

from fastapi import FastAPI

app = FastAPI(
    title="Central SST — IA",
    description=(
        "Serviço de análises assistivas da plataforma Central SST. "
        "A IA NÃO decide, NÃO valida e NÃO altera estado. "
        "Revisão humana é obrigatória em todas as análises."
    ),
    version="0.1.0",
)

@app.get("/health")
def health_check():
    """Endpoint de saúde: confirma que o serviço está no ar."""
    return {
        "status": "ok",
        "servico": "central-sst-ia",
        "revisao_humana_obrigatoria": True,
    }

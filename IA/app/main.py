from fastapi import FastAPI
from app.routers import chamados, riscos, inspecoes, indicadores, integracao

app = FastAPI(
    title="Central SST — IA",
    description=(
        "Serviço de análises assistivas da plataforma Central SST. "
        "A IA NÃO decide, NÃO valida e NÃO altera estado. "
        "Revisão humana é obrigatória em todas as análises."
    ),
    version="0.2.0",
)

app.include_router(chamados.router)
app.include_router(riscos.router)
app.include_router(inspecoes.router)
app.include_router(indicadores.router)
app.include_router(integracao.router)

@app.get("/health")
def health_check():
    return {
        "status": "ok",
        "servico": "central-sst-ia",
        "versao": "0.2.0",
        "revisao_humana_obrigatoria": True,
    }
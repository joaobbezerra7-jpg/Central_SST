from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_health_check():
    """Testa se o endpoint de saúde está no ar e com a flag de governança."""
    response = client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "ok"
    assert data["revisao_humana_obrigatoria"] is True

def test_resumo_ocorrencia():
    """Testa se o resumo de ocorrência (9.1) tem os campos expandidos e governança."""
    response = client.post("/ia/chamados/1/resumo")
    assert response.status_code == 200
    data = response.json()
    
    # Valida se os campos da seção 9.1 estão presentes
    assert "resumo" in data
    assert "lacunas" in data
    assert "fatores_investigacao" in data
    assert "hipoteses" in data
    assert "perguntas" in data
    assert "alertas" in data
    assert "limitacoes" in data
    
    # Garante que a saída é assistiva
    assert "substituem a investigação" in data["limitacoes"]

def test_analise_risco():
    """Testa se a análise de risco (9.3) separa lacunas de inconsistências."""
    response = client.post("/ia/riscos/1/analise")
    assert response.status_code == 200
    data = response.json()
    
    assert "resumo" in data
    assert "lacunas" in data
    assert "inconsistencias" in data
    assert "relacoes" in data
    assert "observacoes" in data
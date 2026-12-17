using CentralSST.Application.DTOs.Ocorrencias;

namespace CentralSST.Application.Services.Interfaces;

public interface IOcorrenciaService
{
    Task<OcorrenciaResponse> CriarAsync(CriarOcorrenciaRequest request);
    Task<OcorrenciaResponse?> ObterPorIdAsync(int id);
    Task<List<OcorrenciaResponse>> ListarAsync();
    Task<OcorrenciaResponse?> TransicionarEstadoAsync(int id, string novoStatus, string? justificativa);
}
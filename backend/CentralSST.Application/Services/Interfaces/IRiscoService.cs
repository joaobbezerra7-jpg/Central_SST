using CentralSST.Application.DTOs.Riscos;

namespace CentralSST.Application.Services.Interfaces;

public interface IRiscoService
{
    Task<RiscoResponse> CriarAsync(CriarRiscoRequest request);
    Task<RiscoResponse?> ObterPorIdAsync(int id);
    Task<List<RiscoResponse>> ListarAsync();
    Task<RiscoResponse?> TransicionarEstadoAsync(int id, string novoStatus, string? justificativa);
}
using CentralSST.Application.DTOs.PlanosAcao;

namespace CentralSST.Application.Services.Interfaces;

public interface IPlanoAcaoService
{
    Task<PlanoAcaoResponse> CriarAsync(CriarPlanoAcaoRequest request);
    Task<PlanoAcaoResponse?> ObterPorIdAsync(int id);
    Task<List<PlanoAcaoResponse>> ListarAsync();
    Task<PlanoAcaoResponse?> TransicionarEstadoAsync(int id, string novoStatus, string? justificativa);
}
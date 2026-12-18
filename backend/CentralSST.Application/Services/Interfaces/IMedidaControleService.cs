using CentralSST.Application.DTOs.MedidasControle;

namespace CentralSST.Application.Services.Interfaces;

public interface IMedidaControleService
{
    Task<MedidaControleResponse> CriarAsync(CriarMedidaControleRequest request);
    Task<MedidaControleResponse?> ObterPorIdAsync(int id);
    Task<List<MedidaControleResponse>> ListarAsync();
    Task<MedidaControleResponse?> TransicionarEstadoAsync(int id, string novoStatus, string? justificativa);
}
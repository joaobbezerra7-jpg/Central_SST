using CentralSST.Application.DTOs.Chamados;

namespace CentralSST.Application.Services.Interfaces;

public interface IChamadoService
{
    Task<ChamadoResponse> CriarAsync(CriarChamadoRequest request, int trabalhadorId);
    Task<ChamadoResponse?> ObterPorIdAsync(int id);
    Task<List<ChamadoResponse>> ListarAsync();
    Task<ChamadoResponse?> TransicionarEstadoAsync(int id, string novoStatus, string? justificativa);
}
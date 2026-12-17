using CentralSST.Application.DTOs.Setores;

namespace CentralSST.Application.Services.Interfaces;

public interface ISetorService
{
    Task<SetorResponse> CriarAsync(CriarSetorRequest request);
    Task<SetorResponse?> ObterPorIdAsync(int id);
    Task<List<SetorResponse>> ListarAsync();
}


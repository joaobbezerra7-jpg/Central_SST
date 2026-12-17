using CentralSST.Application.DTOs.Organizacoes;

namespace CentralSST.Application.Services.Interfaces;

public interface IOrganizacaoService
{
    Task<OrganizacaoResponse> CriarAsync(CriarOrganizacaoRequest request);
    Task<OrganizacaoResponse?> ObterPorIdAsync(int id);
    Task<List<OrganizacaoResponse>> ListarAsync();
}
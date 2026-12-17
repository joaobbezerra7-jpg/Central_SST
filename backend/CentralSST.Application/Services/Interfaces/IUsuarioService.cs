using CentralSST.Application.DTOs.Usuarios;

namespace CentralSST.Application.Services.Interfaces;

public interface IUsuarioService
{
    Task<UsuarioResponse> CriarAsync(CriarUsuarioRequest request);
    Task<UsuarioResponse?> ObterPorIdAsync(int id);
    Task<List<UsuarioResponse>> ListarAsync();
}
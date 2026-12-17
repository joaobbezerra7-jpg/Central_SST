using CentralSST.Application.DTOs.Usuarios;
using CentralSST.Application.Services.Interfaces;
using CentralSST.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace CentralSST.Application.Services;

public class UsuarioService : IUsuarioService
{
    private readonly IAppDbContext _context;

    public UsuarioService(IAppDbContext context)
    {
        _context = context;
    }

    public async Task<UsuarioResponse> CriarAsync(CriarUsuarioRequest request)
    {
        // Validação: e-mail único
        var emailExiste = await _context.Usuarios.AnyAsync(u => u.Email == request.Email);
        if (emailExiste)
            throw new ArgumentException("Já existe um usuário com este e-mail.");

        // Validação: perfil válido
        var perfisValidos = new[] { "Administrador", "ProfissionalSST", "Trabalhador" };
        if (!perfisValidos.Contains(request.Perfil))
            throw new ArgumentException("Perfil inválido. Use: Administrador, ProfissionalSST ou Trabalhador.");

        // Validação: tipo válido
        var tiposValidos = new[] { "Interno", "Externo" };
        if (!tiposValidos.Contains(request.Tipo))
            throw new ArgumentException("Tipo inválido. Use: Interno ou Externo.");

        var usuario = new Usuario
        {
            OrganizacaoId = request.OrganizacaoId,
            SetorId = request.SetorId,
            Nome = request.Nome,
            Email = request.Email,
            SenhaHash = BCrypt.Net.BCrypt.HashPassword(request.Senha), // criptografa a senha
            Tipo = request.Tipo,
            Perfil = request.Perfil,
            Ativo = true,
            RegistroProfissional = request.RegistroProfissional,
            Especialidade = request.Especialidade,
            Cargo = request.Cargo,
            DataAdmissao = request.DataAdmissao,
            CriadoEm = DateTime.Now
        };

        _context.Usuarios.Add(usuario);
        await _context.SaveChangesAsync();

        return MapearParaResponse(usuario);
    }

    public async Task<UsuarioResponse?> ObterPorIdAsync(int id)
    {
        var usuario = await _context.Usuarios.AsNoTracking().FirstOrDefaultAsync(u => u.Id == id);
        return usuario is null ? null : MapearParaResponse(usuario);
    }

    public async Task<List<UsuarioResponse>> ListarAsync()
    {
        return await _context.Usuarios
            .AsNoTracking()
            .Select(u => MapearParaResponse(u))
            .ToListAsync();
    }

    private static UsuarioResponse MapearParaResponse(Usuario usuario)
    {
        return new UsuarioResponse
        {
            Id = usuario.Id,
            OrganizacaoId = usuario.OrganizacaoId,
            SetorId = usuario.SetorId,
            Nome = usuario.Nome,
            Email = usuario.Email,
            Tipo = usuario.Tipo,
            Perfil = usuario.Perfil,
            Ativo = usuario.Ativo,
            RegistroProfissional = usuario.RegistroProfissional,
            Especialidade = usuario.Especialidade,
            Cargo = usuario.Cargo,
            DataAdmissao = usuario.DataAdmissao,
            CriadoEm = usuario.CriadoEm
        };
    }
}
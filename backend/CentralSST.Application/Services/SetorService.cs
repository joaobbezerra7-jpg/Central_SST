using CentralSST.Application.DTOs.Setores;
using CentralSST.Application.Services.Interfaces;
using CentralSST.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace CentralSST.Application.Services;

public class SetorService : ISetorService
{
    private readonly IAppDbContext _context;

    public SetorService(IAppDbContext context)
    {
        _context = context;
    }

    public async Task<SetorResponse> CriarAsync(CriarSetorRequest request)
    {
        // Validação: setor único por organização
        var setorExiste = await _context.Setores.AnyAsync(s => s.OrganizacaoId == request.OrganizacaoId && s.Nome == request.Nome);
        if (setorExiste)
            throw new ArgumentException("Já existe um setor com este nome nesta organização.");

        var setor = new Setor
        {
            OrganizacaoId = request.OrganizacaoId,
            Nome = request.Nome,
            Ativo = true,
            CriadoEm = DateTime.Now
        };

        _context.Setores.Add(setor);
        await _context.SaveChangesAsync();

        return MapearParaResponse(setor);
    }

    public async Task<SetorResponse?> ObterPorIdAsync(int id)
    {
        var setor = await _context.Setores.AsNoTracking().FirstOrDefaultAsync(s => s.Id == id);
        return setor is null ? null : MapearParaResponse(setor);
    }

    public async Task<List<SetorResponse>> ListarAsync()
    {
        return await _context.Setores
            .AsNoTracking()
            .Select(s => MapearParaResponse(s))
            .ToListAsync();
    }

    private static SetorResponse MapearParaResponse(Setor setor)
    {
        return new SetorResponse
        {
            Id = setor.Id,
            OrganizacaoId = setor.OrganizacaoId,
            Nome = setor.Nome,
            Ativo = setor.Ativo,
            CriadoEm = setor.CriadoEm
        };
    }
}
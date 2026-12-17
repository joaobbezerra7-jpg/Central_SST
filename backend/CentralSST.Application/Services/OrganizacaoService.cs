using CentralSST.Application.DTOs.Organizacoes;
using CentralSST.Application.Services.Interfaces;
using CentralSST.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace CentralSST.Application.Services;

public class OrganizacaoService : IOrganizacaoService
{
    private readonly IAppDbContext _context;

    public OrganizacaoService(IAppDbContext context)
    {
        _context = context;
    }

    public async Task<OrganizacaoResponse> CriarAsync(CriarOrganizacaoRequest request)
    {
        // Validação: CNPJ único
        var cnpjExiste = await _context.Organizacoes.AnyAsync(o => o.Cnpj == request.Cnpj);
        if (cnpjExiste)
            throw new ArgumentException("Já existe uma organização com este CNPJ.");

        var organizacao = new Organizacao
        {
            Nome = request.Nome,
            Tipo = request.Tipo,
            Cnpj = request.Cnpj,
            Ativo = true,
            CriadoEm = DateTime.Now
        };

        _context.Organizacoes.Add(organizacao);
        await _context.SaveChangesAsync();

        return MapearParaResponse(organizacao);
    }

    public async Task<OrganizacaoResponse?> ObterPorIdAsync(int id)
    {
        var organizacao = await _context.Organizacoes.AsNoTracking().FirstOrDefaultAsync(o => o.Id == id);
        return organizacao is null ? null : MapearParaResponse(organizacao);
    }

    public async Task<List<OrganizacaoResponse>> ListarAsync()
    {
        return await _context.Organizacoes
            .AsNoTracking()
            .Select(o => MapearParaResponse(o))
            .ToListAsync();
    }

    private static OrganizacaoResponse MapearParaResponse(Organizacao organizacao)
    {
        return new OrganizacaoResponse
        {
            Id = organizacao.Id,
            Nome = organizacao.Nome,
            Tipo = organizacao.Tipo,
            Cnpj = organizacao.Cnpj,
            Ativo = organizacao.Ativo,
            CriadoEm = organizacao.CriadoEm
        };
    }
}
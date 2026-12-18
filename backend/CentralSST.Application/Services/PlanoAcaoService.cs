using CentralSST.Application.DTOs.PlanosAcao;
using CentralSST.Application.Services.Interfaces;
using CentralSST.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace CentralSST.Application.Services;

public class PlanoAcaoService : IPlanoAcaoService
{
    private readonly IAppDbContext _context;
    private readonly PlanoAcaoStateMachine _stateMachine;

    public PlanoAcaoService(IAppDbContext context, PlanoAcaoStateMachine stateMachine)
    {
        _context = context;
        _stateMachine = stateMachine;
    }

    public async Task<PlanoAcaoResponse> CriarAsync(CriarPlanoAcaoRequest request)
    {
        var prioridadesValidas = new[] { "Baixa", "Media", "Alta", "Critica" };
        if (!prioridadesValidas.Contains(request.Prioridade))
            throw new ArgumentException("Prioridade inválida. Use: Baixa, Media, Alta ou Critica.");

        var plano = new PlanoAcaoOcorrencia
        {
            OcorrenciaId = request.OcorrenciaId,
            ResponsavelId = request.ResponsavelId,
            Descricao = request.Descricao,
            Prazo = request.Prazo,
            Prioridade = request.Prioridade,
            Situacao = "Pendente",
            CriadoEm = DateTime.Now
        };

        _context.PlanosAcao.Add(plano);
        await _context.SaveChangesAsync();

        return MapearParaResponse(plano);
    }

    public async Task<PlanoAcaoResponse?> ObterPorIdAsync(int id)
    {
        var plano = await _context.PlanosAcao.AsNoTracking().FirstOrDefaultAsync(p => p.Id == id);
        return plano is null ? null : MapearParaResponse(plano);
    }

    public async Task<List<PlanoAcaoResponse>> ListarAsync()
    {
        return await _context.PlanosAcao
            .AsNoTracking()
            .Select(p => MapearParaResponse(p))
            .ToListAsync();
    }

    public async Task<PlanoAcaoResponse?> TransicionarEstadoAsync(int id, string novoStatus, string? justificativa)
    {
        var plano = await _context.PlanosAcao.FirstOrDefaultAsync(p => p.Id == id);
        if (plano is null) return null;

        if (!_stateMachine.PodeTransicionar(plano.Situacao, novoStatus))
            throw new InvalidOperationException($"Transição de {plano.Situacao} para {novoStatus} não permitida.");

        if (_stateMachine.RequerJustificativa(plano.Situacao, novoStatus) && string.IsNullOrWhiteSpace(justificativa))
            throw new ArgumentException("Justificativa obrigatória para esta transição.");

        plano.Situacao = novoStatus;

        if (novoStatus == "Concluida")
            plano.Resultado = justificativa;

        await _context.SaveChangesAsync();

        return MapearParaResponse(plano);
    }

    private static PlanoAcaoResponse MapearParaResponse(PlanoAcaoOcorrencia plano)
    {
        return new PlanoAcaoResponse
        {
            Id = plano.Id,
            OcorrenciaId = plano.OcorrenciaId,
            ResponsavelId = plano.ResponsavelId,
            Descricao = plano.Descricao,
            Prazo = plano.Prazo,
            Prioridade = plano.Prioridade,
            Situacao = plano.Situacao,
            Evidencia = plano.Evidencia,
            Resultado = plano.Resultado
        };
    }
}
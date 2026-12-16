using CentralSST.Application.DTOs.Chamados;
using CentralSST.Application.Services.Interfaces;
using CentralSST.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace CentralSST.Application.Services;

public class ChamadoService : IChamadoService
{
    private readonly IAppDbContext _context;
    private readonly ChamadoStateMachine _stateMachine;

    public ChamadoService(IAppDbContext context, ChamadoStateMachine stateMachine)
    {
        _context = context;
        _stateMachine = stateMachine;
    }

    public async Task<ChamadoResponse> CriarAsync(CriarChamadoRequest request, int trabalhadorId)
    {
        var chamado = new Chamado
        {
            SetorId = request.SetorId,
            TrabalhadorId = trabalhadorId,
            Local = request.Local,
            Descricao = request.Descricao,
            Tipo = request.Tipo,
            Urgencia = request.Urgencia,
            SituacaoAtual = "Aberto",
            DataAbertura = DateTime.Now,
            Versao = 1,
            CriadoEm = DateTime.Now
        };

        _context.Chamados.Add(chamado);
        await _context.SaveChangesAsync();

        return MapearParaResponse(chamado);
    }

    public async Task<ChamadoResponse?> ObterPorIdAsync(int id)
    {
        var chamado = await _context.Chamados.AsNoTracking().FirstOrDefaultAsync(c => c.Id == id);
        return chamado is null ? null : MapearParaResponse(chamado);
    }

    public async Task<List<ChamadoResponse>> ListarAsync()
    {
        return await _context.Chamados
            .AsNoTracking()
            .Select(c => MapearParaResponse(c))
            .ToListAsync();
    }

    public async Task<ChamadoResponse?> TransicionarEstadoAsync(int id, string novoStatus, string? justificativa)
    {
        var chamado = await _context.Chamados.FirstOrDefaultAsync(c => c.Id == id);
        if (chamado is null) return null;

        if (!_stateMachine.PodeTransicionar(chamado.SituacaoAtual, novoStatus))
            throw new InvalidOperationException($"Transição de {chamado.SituacaoAtual} para {novoStatus} não permitida.");

        if (_stateMachine.RequerJustificativa(novoStatus) && string.IsNullOrWhiteSpace(justificativa))
            throw new ArgumentException("Justificativa obrigatória para esta transição.");

        chamado.SituacaoAtual = novoStatus;
        chamado.JustificativaAvaliacao = justificativa;

        if (novoStatus == "EmAvaliacao")
            chamado.DataAvaliacao = DateTime.Now;

        await _context.SaveChangesAsync();

        return MapearParaResponse(chamado);
    }

    private static ChamadoResponse MapearParaResponse(Chamado chamado)
    {
        return new ChamadoResponse
        {
            Id = chamado.Id,
            SetorId = chamado.SetorId,
            TrabalhadorId = chamado.TrabalhadorId,
            ProfissionalSstId = chamado.ProfissionalSstId,
            Local = chamado.Local,
            Descricao = chamado.Descricao,
            Tipo = chamado.Tipo,
            Urgencia = chamado.Urgencia,
            SituacaoAtual = chamado.SituacaoAtual,
            Decisao = chamado.Decisao,
            DataAbertura = chamado.DataAbertura,
            DataAvaliacao = chamado.DataAvaliacao,
            DataResolucao = chamado.DataResolucao,
            DataEncerramento = chamado.DataEncerramento
        };
    }
}
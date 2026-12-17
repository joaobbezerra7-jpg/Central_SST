using CentralSST.Application.DTOs.Riscos;
using CentralSST.Application.Services.Interfaces;
using CentralSST.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace CentralSST.Application.Services;

public class RiscoService : IRiscoService
{
    private readonly IAppDbContext _context;
    private readonly RiscoStateMachine _stateMachine;

    public RiscoService(IAppDbContext context, RiscoStateMachine stateMachine)
    {
        _context = context;
        _stateMachine = stateMachine;
    }

    public async Task<RiscoResponse> CriarAsync(CriarRiscoRequest request)
    {
        // Validação: se for Manual, exige justificativa e OrigemId nulo
        if (request.OrigemTipo == "Manual")
        {
            if (string.IsNullOrWhiteSpace(request.JustificativaOrigem))
                throw new ArgumentException("Justificativa de origem é obrigatória para risco manual.");
            if (request.OrigemId != null)
                throw new ArgumentException("Risco manual não deve ter OrigemId.");
        }
        else if (request.OrigemTipo == "Chamado" || request.OrigemTipo == "Ocorrencia")
        {
            if (request.OrigemId == null)
                throw new ArgumentException($"OrigemId é obrigatório para risco do tipo {request.OrigemTipo}.");
        }
        else
        {
            throw new ArgumentException("OrigemTipo inválido. Use: Chamado, Ocorrencia ou Manual.");
        }

        var risco = new Risco
        {
            SetorId = request.SetorId,
            CriadoPor = request.CriadoPor,
            OrigemTipo = request.OrigemTipo,
            OrigemId = request.OrigemId,
            JustificativaOrigem = request.JustificativaOrigem,
            SituacaoAtual = "EmIdentificacao",
            Perigo = request.Perigo,
            PessoasExpostas = request.PessoasExpostas,
            Consequencias = request.Consequencias,
            Probabilidade = request.Probabilidade,
            Severidade = request.Severidade,
            Classificacao = request.Classificacao,
            Versao = 1,
            CriadoEm = DateTime.Now
        };

        _context.Riscos.Add(risco);
        await _context.SaveChangesAsync();

        return MapearParaResponse(risco);
    }

    public async Task<RiscoResponse?> ObterPorIdAsync(int id)
    {
        var risco = await _context.Riscos.AsNoTracking().FirstOrDefaultAsync(r => r.Id == id);
        return risco is null ? null : MapearParaResponse(risco);
    }

    public async Task<List<RiscoResponse>> ListarAsync()
    {
        return await _context.Riscos
            .AsNoTracking()
            .Select(r => MapearParaResponse(r))
            .ToListAsync();
    }

    public async Task<RiscoResponse?> TransicionarEstadoAsync(int id, string novoStatus, string? justificativa)
    {
        var risco = await _context.Riscos.FirstOrDefaultAsync(r => r.Id == id);
        if (risco is null) return null;

        if (!_stateMachine.PodeTransicionar(risco.SituacaoAtual, novoStatus))
            throw new InvalidOperationException($"Transição de {risco.SituacaoAtual} para {novoStatus} não permitida.");

        if (_stateMachine.RequerJustificativa(risco.SituacaoAtual, novoStatus) && string.IsNullOrWhiteSpace(justificativa))
            throw new ArgumentException("Justificativa obrigatória para esta transição.");

        risco.SituacaoAtual = novoStatus;

        if (novoStatus == "ReavaliacaoNecessaria")
            risco.JustificativaReabertura = justificativa;

        await _context.SaveChangesAsync();

        return MapearParaResponse(risco);
    }

    private static RiscoResponse MapearParaResponse(Risco risco)
    {
        return new RiscoResponse
        {
            Id = risco.Id,
            SetorId = risco.SetorId,
            CriadoPor = risco.CriadoPor,
            OrigemTipo = risco.OrigemTipo,
            OrigemId = risco.OrigemId,
            JustificativaOrigem = risco.JustificativaOrigem,
            SituacaoAtual = risco.SituacaoAtual,
            Perigo = risco.Perigo,
            PessoasExpostas = risco.PessoasExpostas,
            Consequencias = risco.Consequencias,
            Probabilidade = risco.Probabilidade,
            Severidade = risco.Severidade,
            Classificacao = risco.Classificacao,
            JustificativaReabertura = risco.JustificativaReabertura,
            Evidencia = risco.Evidencia,
            Comentarios = risco.Comentarios,
            DataProximaReavaliacao = risco.DataProximaReavaliacao
        };
    }
}
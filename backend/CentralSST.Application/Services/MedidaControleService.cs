using CentralSST.Application.DTOs.MedidasControle;
using CentralSST.Application.Services.Interfaces;
using CentralSST.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace CentralSST.Application.Services;

public class MedidaControleService : IMedidaControleService
{
    private readonly IAppDbContext _context;
    private readonly MedidaControleStateMachine _stateMachine;

    public MedidaControleService(IAppDbContext context, MedidaControleStateMachine stateMachine)
    {
        _context = context;
        _stateMachine = stateMachine;
    }

    public async Task<MedidaControleResponse> CriarAsync(CriarMedidaControleRequest request)
    {
        // Validação: a hierarquia deve ser uma das 5 previstas no ADR-0002
        var hierarquiasValidas = new[] { "Eliminacao", "Substituicao", "Engenharia", "Administrativa", "EPI" };
        if (!hierarquiasValidas.Contains(request.Hierarquia))
            throw new ArgumentException("Hierarquia inválida. Use: Eliminacao, Substituicao, Engenharia, Administrativa ou EPI.");

        // Validação: a prioridade deve ser uma das 4 previstas
        var prioridadesValidas = new[] { "Baixa", "Media", "Alta", "Critica" };
        if (!prioridadesValidas.Contains(request.Prioridade))
            throw new ArgumentException("Prioridade inválida. Use: Baixa, Media, Alta ou Critica.");

        var medida = new MedidaControle
        {
            RiscoId = request.RiscoId,
            ResponsavelId = request.ResponsavelId,
            Descricao = request.Descricao,
            Hierarquia = request.Hierarquia,
            Prazo = request.Prazo,
            Prioridade = request.Prioridade,
            Situacao = "Pendente",
            Versao = 1,
            CriadoEm = DateTime.Now
        };

        _context.MedidasControle.Add(medida);
        await _context.SaveChangesAsync();

        return MapearParaResponse(medida);
    }

    public async Task<MedidaControleResponse?> ObterPorIdAsync(int id)
    {
        var medida = await _context.MedidasControle.AsNoTracking().FirstOrDefaultAsync(m => m.Id == id);
        return medida is null ? null : MapearParaResponse(medida);
    }

    public async Task<List<MedidaControleResponse>> ListarAsync()
    {
        return await _context.MedidasControle
            .AsNoTracking()
            .Select(m => MapearParaResponse(m))
            .ToListAsync();
    }

    public async Task<MedidaControleResponse?> TransicionarEstadoAsync(int id, string novoStatus, string? justificativa)
    {
        var medida = await _context.MedidasControle.FirstOrDefaultAsync(m => m.Id == id);
        if (medida is null) return null;

        if (!_stateMachine.PodeTransicionar(medida.Situacao, novoStatus))
            throw new InvalidOperationException($"Transição de {medida.Situacao} para {novoStatus} não permitida.");

        if (_stateMachine.RequerJustificativa(medida.Situacao, novoStatus) && string.IsNullOrWhiteSpace(justificativa))
            throw new ArgumentException("Justificativa obrigatória para esta transição.");

        medida.Situacao = novoStatus;

        if (novoStatus == "Verificada")
        {
            medida.DataVerificacao = DateTime.Now;
            medida.ResultadoVerificacao = "Adequada"; // Por padrão, adequada (em um sistema real, seria escolhido)
            medida.JustificativaVerificacao = justificativa;
        }
        else if (novoStatus == "Cancelada")
        {
            medida.DataCancelamento = DateTime.Now;
            medida.JustificativaCancelamento = justificativa;
        }

        await _context.SaveChangesAsync();

        return MapearParaResponse(medida);
    }

    private static MedidaControleResponse MapearParaResponse(MedidaControle medida)
    {
        return new MedidaControleResponse
        {
            Id = medida.Id,
            RiscoId = medida.RiscoId,
            ResponsavelId = medida.ResponsavelId,
            Descricao = medida.Descricao,
            Hierarquia = medida.Hierarquia,
            Prazo = medida.Prazo,
            Prioridade = medida.Prioridade,
            Situacao = medida.Situacao,
            Evidencia = medida.Evidencia,
            ResultadoVerificacao = medida.ResultadoVerificacao,
            JustificativaVerificacao = medida.JustificativaVerificacao,
            JustificativaCancelamento = medida.JustificativaCancelamento,
            DataVerificacao = medida.DataVerificacao,
            DataCancelamento = medida.DataCancelamento
        };
    }
}
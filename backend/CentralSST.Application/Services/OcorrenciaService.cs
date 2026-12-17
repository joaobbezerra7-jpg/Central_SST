using CentralSST.Application.DTOs.Ocorrencias;
using CentralSST.Application.Services.Interfaces;
using CentralSST.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace CentralSST.Application.Services;

public class OcorrenciaService : IOcorrenciaService
{
    private readonly IAppDbContext _context;
    private readonly OcorrenciaStateMachine _stateMachine;

    public OcorrenciaService(IAppDbContext context, OcorrenciaStateMachine stateMachine)
    {
        _context = context;
        _stateMachine = stateMachine;
    }

    public async Task<OcorrenciaResponse> CriarAsync(CriarOcorrenciaRequest request)
    {
        // Validação: se for Manual, exige justificativa
        if (request.OrigemTipo == "Manual" && string.IsNullOrWhiteSpace(request.JustificativaOrigem))
            throw new ArgumentException("Justificativa de origem é obrigatória para ocorrência manual.");

        // Validação: se for Chamado, exige ChamadoId
        if (request.OrigemTipo == "Chamado" && request.ChamadoId == null)
            throw new ArgumentException("O chamado de origem é obrigatório para ocorrência do tipo Chamado.");

        var ocorrencia = new Ocorrencia
        {
            ChamadoId = request.ChamadoId,
            SetorId = request.SetorId,
            TrabalhadorId = request.TrabalhadorId,
            ProfissionalSstId = request.ProfissionalSstId,
            OrigemTipo = request.OrigemTipo,
            JustificativaOrigem = request.JustificativaOrigem,
            Tipo = request.Tipo,
            GravidadeReal = request.GravidadeReal,
            GravidadePotencial = request.GravidadePotencial,
            Descricao = request.Descricao,
            SituacaoAtual = "Comunicada",
            DataComunicacao = DateTime.Now,
            Versao = 1,
            CriadoEm = DateTime.Now
        };

        _context.Ocorrencias.Add(ocorrencia);
        await _context.SaveChangesAsync();

        return MapearParaResponse(ocorrencia);
    }

    public async Task<OcorrenciaResponse?> ObterPorIdAsync(int id)
    {
        var ocorrencia = await _context.Ocorrencias.AsNoTracking().FirstOrDefaultAsync(o => o.Id == id);
        return ocorrencia is null ? null : MapearParaResponse(ocorrencia);
    }

    public async Task<List<OcorrenciaResponse>> ListarAsync()
    {
        return await _context.Ocorrencias
            .AsNoTracking()
            .Select(o => MapearParaResponse(o))
            .ToListAsync();
    }

    public async Task<OcorrenciaResponse?> TransicionarEstadoAsync(int id, string novoStatus, string? justificativa)
    {
        var ocorrencia = await _context.Ocorrencias.FirstOrDefaultAsync(o => o.Id == id);
        if (ocorrencia is null) return null;

        if (!_stateMachine.PodeTransicionar(ocorrencia.SituacaoAtual, novoStatus))
            throw new InvalidOperationException($"Transição de {ocorrencia.SituacaoAtual} para {novoStatus} não permitida.");

        if (_stateMachine.RequerJustificativa(novoStatus) && string.IsNullOrWhiteSpace(justificativa))
            throw new ArgumentException("Justificativa obrigatória para esta transição.");

        ocorrencia.SituacaoAtual = novoStatus;

        if (novoStatus == "EmInvestigacao")
            ocorrencia.DataInicioInvestigacao = DateTime.Now;
        else if (novoStatus == "Encerrada")
        {
            ocorrencia.DataEncerramento = DateTime.Now;
            ocorrencia.Conclusoes = justificativa;
        }
        else if (novoStatus == "Reaberta")
        {
            ocorrencia.JustificativaReabertura = justificativa;
        }

        await _context.SaveChangesAsync();

        return MapearParaResponse(ocorrencia);
    }

    private static OcorrenciaResponse MapearParaResponse(Ocorrencia ocorrencia)
    {
        return new OcorrenciaResponse
        {
            Id = ocorrencia.Id,
            ChamadoId = ocorrencia.ChamadoId,
            SetorId = ocorrencia.SetorId,
            TrabalhadorId = ocorrencia.TrabalhadorId,
            ProfissionalSstId = ocorrencia.ProfissionalSstId,
            OrigemTipo = ocorrencia.OrigemTipo,
            JustificativaOrigem = ocorrencia.JustificativaOrigem,
            Tipo = ocorrencia.Tipo,
            GravidadeReal = ocorrencia.GravidadeReal,
            GravidadePotencial = ocorrencia.GravidadePotencial,
            Descricao = ocorrencia.Descricao,
            SituacaoAtual = ocorrencia.SituacaoAtual,
            Conclusoes = ocorrencia.Conclusoes,
            JustificativaReabertura = ocorrencia.JustificativaReabertura,
            Evidencia = ocorrencia.Evidencia,
            Comentarios = ocorrencia.Comentarios,
            DataComunicacao = ocorrencia.DataComunicacao,
            DataInicioInvestigacao = ocorrencia.DataInicioInvestigacao,
            DataEncerramento = ocorrencia.DataEncerramento
        };
    }
}
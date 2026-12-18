using CentralSST.Application.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CentralSST.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize(Roles = "Administrador,ProfissionalSST")]
public class IndicadoresController : ControllerBase
{
    private readonly IIndicadorService _indicadorService;

    public IndicadoresController(IIndicadorService indicadorService)
    {
        _indicadorService = indicadorService;
    }

    // ============================================================
    // CHAMADO (8)
    // ============================================================
    [HttpGet("chamados/por-tipo")]
    public async Task<IActionResult> ChamadosPorTipo() => Ok(await _indicadorService.ChamadosPorTipoAsync());

    [HttpGet("chamados/por-situacao")]
    public async Task<IActionResult> ChamadosPorSituacao() => Ok(await _indicadorService.ChamadosPorSituacaoAsync());

    [HttpGet("chamados/total")]
    public async Task<IActionResult> TotalChamados() => Ok(await _indicadorService.TotalChamadosAsync());

    [HttpGet("chamados/urgentes")]
    public async Task<IActionResult> ChamadosUrgentes() => Ok(await _indicadorService.ChamadosUrgentesAsync());

    [HttpGet("chamados/atrasados")]
    public async Task<IActionResult> ChamadosAtrasados() => Ok(await _indicadorService.ChamadosAtrasadosAsync());

    [HttpGet("chamados/por-setor")]
    public async Task<IActionResult> ChamadosPorSetor() => Ok(await _indicadorService.ChamadosPorSetorAsync());

    [HttpGet("chamados/taxa-conversao")]
    public async Task<IActionResult> TaxaConversao() => Ok(await _indicadorService.TaxaConversaoEmOcorrenciaAsync());

    [HttpGet("chamados/tempo-medio-avaliacao")]
    public async Task<IActionResult> TempoMedioAvaliacao() => Ok(await _indicadorService.TempoMedioAvaliacaoAsync());

    // ============================================================
    // OCORRÊNCIA (8)
    // ============================================================
    [HttpGet("ocorrencias/por-tipo")]
    public async Task<IActionResult> OcorrenciasPorTipo() => Ok(await _indicadorService.OcorrenciasPorTipoAsync());

    [HttpGet("ocorrencias/por-situacao")]
    public async Task<IActionResult> OcorrenciasPorSituacao() => Ok(await _indicadorService.OcorrenciasPorSituacaoAsync());

    [HttpGet("ocorrencias/total")]
    public async Task<IActionResult> TotalOcorrencias() => Ok(await _indicadorService.TotalOcorrenciasAsync());

    [HttpGet("ocorrencias/por-gravidade")]
    public async Task<IActionResult> OcorrenciasPorGravidade() => Ok(await _indicadorService.OcorrenciasPorGravidadeAsync());

    [HttpGet("ocorrencias/encerradas")]
    public async Task<IActionResult> OcorrenciasEncerradas() => Ok(await _indicadorService.OcorrenciasEncerradasAsync());

    [HttpGet("ocorrencias/reabertas")]
    public async Task<IActionResult> OcorrenciasReabertas() => Ok(await _indicadorService.OcorrenciasReabertasAsync());

    [HttpGet("ocorrencias/tempo-medio-investigacao")]
    public async Task<IActionResult> TempoMedioInvestigacao() => Ok(await _indicadorService.TempoMedioInvestigacaoAsync());

    [HttpGet("ocorrencias/por-setor")]
    public async Task<IActionResult> OcorrenciasPorSetor() => Ok(await _indicadorService.OcorrenciasPorSetorAsync());

    // ============================================================
    // RISCO (8)
    // ============================================================
    [HttpGet("riscos/por-situacao")]
    public async Task<IActionResult> RiscosPorSituacao() => Ok(await _indicadorService.RiscosPorSituacaoAsync());

    [HttpGet("riscos/por-classificacao")]
    public async Task<IActionResult> RiscosPorClassificacao() => Ok(await _indicadorService.RiscosPorClassificacaoAsync());

    [HttpGet("riscos/por-setor")]
    public async Task<IActionResult> RiscosPorSetor() => Ok(await _indicadorService.RiscosPorSetorAsync());

    [HttpGet("riscos/total")]
    public async Task<IActionResult> TotalRiscos() => Ok(await _indicadorService.TotalRiscosAsync());

    [HttpGet("riscos/ativos")]
    public async Task<IActionResult> RiscosAtivos() => Ok(await _indicadorService.RiscosAtivosAsync());

    [HttpGet("riscos/controlados")]
    public async Task<IActionResult> RiscosControlados() => Ok(await _indicadorService.RiscosControladosAsync());

    [HttpGet("riscos/encerrados")]
    public async Task<IActionResult> RiscosEncerrados() => Ok(await _indicadorService.RiscosEncerradosAsync());

    [HttpGet("riscos/reavaliacao-vencida")]
    public async Task<IActionResult> RiscosReavaliacaoVencida() => Ok(await _indicadorService.RiscosReavaliacaoVencidaAsync());

    // ============================================================
    // MEDIDA DE CONTROLE (4)
    // ============================================================
    [HttpGet("medidas/por-situacao")]
    public async Task<IActionResult> MedidasPorSituacao() => Ok(await _indicadorService.MedidasPorSituacaoAsync());

    [HttpGet("medidas/total")]
    public async Task<IActionResult> TotalMedidas() => Ok(await _indicadorService.TotalMedidasAsync());

    [HttpGet("medidas/atrasadas")]
    public async Task<IActionResult> MedidasAtrasadas() => Ok(await _indicadorService.MedidasAtrasadasAsync());

    [HttpGet("medidas/por-hierarquia")]
    public async Task<IActionResult> MedidasPorHierarquia() => Ok(await _indicadorService.MedidasPorHierarquiaAsync());

    // ============================================================
    // PLANO DE AÇÃO (4)
    // ============================================================
    [HttpGet("planos/por-situacao")]
    public async Task<IActionResult> PlanosPorSituacao() => Ok(await _indicadorService.PlanosPorSituacaoAsync());

    [HttpGet("planos/total")]
    public async Task<IActionResult> TotalPlanos() => Ok(await _indicadorService.TotalPlanosAsync());

    [HttpGet("planos/atrasados")]
    public async Task<IActionResult> PlanosAtrasados() => Ok(await _indicadorService.PlanosAtrasadosAsync());

    [HttpGet("planos/por-prioridade")]
    public async Task<IActionResult> PlanosPorPrioridade() => Ok(await _indicadorService.PlanosPorPrioridadeAsync());
}
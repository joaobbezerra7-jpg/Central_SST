using CentralSST.Application.DTOs.Indicadores;

namespace CentralSST.Application.Services.Interfaces;

public interface IIndicadorService
{
    // Chamado (8 indicadores)
    Task<List<IndicadorResponse>> ChamadosPorTipoAsync();
    Task<List<IndicadorResponse>> ChamadosPorSituacaoAsync();
    Task<IndicadorResponse> TotalChamadosAsync();
    Task<IndicadorResponse> ChamadosUrgentesAsync();
    Task<IndicadorResponse> ChamadosAtrasadosAsync();
    Task<List<IndicadorResponse>> ChamadosPorSetorAsync();
    Task<IndicadorResponse> TaxaConversaoEmOcorrenciaAsync();
    Task<IndicadorResponse> TempoMedioAvaliacaoAsync();

    // Ocorrência (8 indicadores)
    Task<List<IndicadorResponse>> OcorrenciasPorTipoAsync();
    Task<List<IndicadorResponse>> OcorrenciasPorSituacaoAsync();
    Task<IndicadorResponse> TotalOcorrenciasAsync();
    Task<List<IndicadorResponse>> OcorrenciasPorGravidadeAsync();
    Task<IndicadorResponse> OcorrenciasEncerradasAsync();
    Task<IndicadorResponse> OcorrenciasReabertasAsync();
    Task<IndicadorResponse> TempoMedioInvestigacaoAsync();
    Task<List<IndicadorResponse>> OcorrenciasPorSetorAsync();

    // Risco (8 indicadores)
    Task<List<IndicadorResponse>> RiscosPorSituacaoAsync();
    Task<List<IndicadorResponse>> RiscosPorClassificacaoAsync();
    Task<List<IndicadorResponse>> RiscosPorSetorAsync();
    Task<IndicadorResponse> TotalRiscosAsync();
    Task<IndicadorResponse> RiscosAtivosAsync();
    Task<IndicadorResponse> RiscosControladosAsync();
    Task<IndicadorResponse> RiscosEncerradosAsync();
    Task<IndicadorResponse> RiscosReavaliacaoVencidaAsync();

    // Medida de Controle (4 indicadores)
    Task<List<IndicadorResponse>> MedidasPorSituacaoAsync();
    Task<IndicadorResponse> TotalMedidasAsync();
    Task<IndicadorResponse> MedidasAtrasadasAsync();
    Task<List<IndicadorResponse>> MedidasPorHierarquiaAsync();

    // Plano de Ação (4 indicadores)
    Task<List<IndicadorResponse>> PlanosPorSituacaoAsync();
    Task<IndicadorResponse> TotalPlanosAsync();
    Task<IndicadorResponse> PlanosAtrasadosAsync();
    Task<List<IndicadorResponse>> PlanosPorPrioridadeAsync();
}
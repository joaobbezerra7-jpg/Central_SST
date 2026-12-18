using CentralSST.Application.DTOs.Indicadores;
using CentralSST.Application.Services.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace CentralSST.Application.Services;

public class IndicadorService : IIndicadorService
{
    private readonly IAppDbContext _context;

    public IndicadorService(IAppDbContext context)
    {
        _context = context;
    }

    // ============================================================
    // CHAMADO (8 indicadores)
    // ============================================================

    public async Task<List<IndicadorResponse>> ChamadosPorTipoAsync()
    {
        return await _context.Chamados
            .GroupBy(c => c.Tipo)
            .Select(g => new IndicadorResponse { Nome = g.Key, Valor = g.Count() })
            .ToListAsync();
    }

    public async Task<List<IndicadorResponse>> ChamadosPorSituacaoAsync()
    {
        return await _context.Chamados
            .GroupBy(c => c.SituacaoAtual)
            .Select(g => new IndicadorResponse { Nome = g.Key, Valor = g.Count() })
            .ToListAsync();
    }

    public async Task<IndicadorResponse> TotalChamadosAsync()
    {
        var total = await _context.Chamados.CountAsync();
        return new IndicadorResponse { Nome = "Total de Chamados", Valor = total };
    }

    public async Task<IndicadorResponse> ChamadosUrgentesAsync()
    {
        var total = await _context.Chamados.CountAsync(c => c.Urgencia == "Alta" || c.Urgencia == "Critica");
        return new IndicadorResponse { Nome = "Chamados Urgentes", Valor = total };
    }

    public async Task<IndicadorResponse> ChamadosAtrasadosAsync()
    {
        // Chamados com mais de 7 dias em aberto (exemplo de regra)
        var limite = DateTime.Now.AddDays(-7);
        var total = await _context.Chamados.CountAsync(c => c.DataAbertura < limite && c.SituacaoAtual != "Resolvido" && c.SituacaoAtual != "Cancelado" && c.SituacaoAtual != "ConvertidoEmOcorrencia");
        return new IndicadorResponse { Nome = "Chamados Atrasados", Valor = total };
    }

    public async Task<List<IndicadorResponse>> ChamadosPorSetorAsync()
    {
        return await _context.Chamados
            .GroupBy(c => c.SetorId)
            .Select(g => new IndicadorResponse { Nome = $"Setor {g.Key}", Valor = g.Count() })
            .ToListAsync();
    }

    public async Task<IndicadorResponse> TaxaConversaoEmOcorrenciaAsync()
    {
        var total = await _context.Chamados.CountAsync();
        var convertidos = await _context.Chamados.CountAsync(c => c.SituacaoAtual == "ConvertidoEmOcorrencia");
        var taxa = total > 0 ? (int)((double)convertidos / total * 100) : 0;
        return new IndicadorResponse { Nome = "Taxa de Conversão em Ocorrência (%)", Valor = taxa };
    }

    public async Task<IndicadorResponse> TempoMedioAvaliacaoAsync()
    {
        var chamadosAvaliados = await _context.Chamados
            .Where(c => c.DataAvaliacao != null)
            .Select(c => new { c.DataAbertura, c.DataAvaliacao })
            .ToListAsync();

        if (!chamadosAvaliados.Any())
            return new IndicadorResponse { Nome = "Tempo Médio de Avaliação (horas)", Valor = 0 };

        var media = chamadosAvaliados.Average(c => (c.DataAvaliacao!.Value - c.DataAbertura).TotalHours);
        return new IndicadorResponse { Nome = "Tempo Médio de Avaliação (horas)", Valor = (int)media };
    }

    // ============================================================
    // OCORRÊNCIA (8 indicadores)
    // ============================================================

    public async Task<List<IndicadorResponse>> OcorrenciasPorTipoAsync()
    {
        return await _context.Ocorrencias
            .GroupBy(o => o.Tipo)
            .Select(g => new IndicadorResponse { Nome = g.Key, Valor = g.Count() })
            .ToListAsync();
    }

    public async Task<List<IndicadorResponse>> OcorrenciasPorSituacaoAsync()
    {
        return await _context.Ocorrencias
            .GroupBy(o => o.SituacaoAtual)
            .Select(g => new IndicadorResponse { Nome = g.Key, Valor = g.Count() })
            .ToListAsync();
    }

    public async Task<IndicadorResponse> TotalOcorrenciasAsync()
    {
        var total = await _context.Ocorrencias.CountAsync();
        return new IndicadorResponse { Nome = "Total de Ocorrências", Valor = total };
    }

    public async Task<List<IndicadorResponse>> OcorrenciasPorGravidadeAsync()
    {
        return await _context.Ocorrencias
            .GroupBy(o => o.GravidadeReal)
            .Select(g => new IndicadorResponse { Nome = g.Key, Valor = g.Count() })
            .ToListAsync();
    }

    public async Task<IndicadorResponse> OcorrenciasEncerradasAsync()
    {
        var total = await _context.Ocorrencias.CountAsync(o => o.SituacaoAtual == "Encerrada");
        return new IndicadorResponse { Nome = "Ocorrências Encerradas", Valor = total };
    }

    public async Task<IndicadorResponse> OcorrenciasReabertasAsync()
    {
        var total = await _context.Ocorrencias.CountAsync(o => o.SituacaoAtual == "Reaberta");
        return new IndicadorResponse { Nome = "Ocorrências Reabertas", Valor = total };
    }

    public async Task<IndicadorResponse> TempoMedioInvestigacaoAsync()
    {
        var encerradas = await _context.Ocorrencias
            .Where(o => o.DataEncerramento != null)
            .Select(o => new { o.DataComunicacao, o.DataEncerramento })
            .ToListAsync();

        if (!encerradas.Any())
            return new IndicadorResponse { Nome = "Tempo Médio de Investigação (dias)", Valor = 0 };

        var media = encerradas.Average(o => (o.DataEncerramento!.Value - o.DataComunicacao).TotalDays);
        return new IndicadorResponse { Nome = "Tempo Médio de Investigação (dias)", Valor = (int)media };
    }

    public async Task<List<IndicadorResponse>> OcorrenciasPorSetorAsync()
    {
        return await _context.Ocorrencias
            .GroupBy(o => o.SetorId)
            .Select(g => new IndicadorResponse { Nome = $"Setor {g.Key}", Valor = g.Count() })
            .ToListAsync();
    }

    // ============================================================
    // RISCO (8 indicadores)
    // ============================================================

    public async Task<List<IndicadorResponse>> RiscosPorSituacaoAsync()
    {
        return await _context.Riscos
            .GroupBy(r => r.SituacaoAtual)
            .Select(g => new IndicadorResponse { Nome = g.Key, Valor = g.Count() })
            .ToListAsync();
    }

    public async Task<List<IndicadorResponse>> RiscosPorClassificacaoAsync()
    {
        return await _context.Riscos
            .GroupBy(r => r.Classificacao)
            .Select(g => new IndicadorResponse { Nome = g.Key, Valor = g.Count() })
            .ToListAsync();
    }

    public async Task<List<IndicadorResponse>> RiscosPorSetorAsync()
    {
        return await _context.Riscos
            .GroupBy(r => r.SetorId)
            .Select(g => new IndicadorResponse { Nome = $"Setor {g.Key}", Valor = g.Count() })
            .ToListAsync();
    }

    public async Task<IndicadorResponse> TotalRiscosAsync()
    {
        var total = await _context.Riscos.CountAsync();
        return new IndicadorResponse { Nome = "Total de Riscos", Valor = total };
    }

    public async Task<IndicadorResponse> RiscosAtivosAsync()
    {
        var total = await _context.Riscos.CountAsync(r => r.SituacaoAtual == "Ativo");
        return new IndicadorResponse { Nome = "Riscos Ativos", Valor = total };
    }

    public async Task<IndicadorResponse> RiscosControladosAsync()
    {
        var total = await _context.Riscos.CountAsync(r => r.SituacaoAtual == "Controlado");
        return new IndicadorResponse { Nome = "Riscos Controlados", Valor = total };
    }

    public async Task<IndicadorResponse> RiscosEncerradosAsync()
    {
        var total = await _context.Riscos.CountAsync(r => r.SituacaoAtual == "Encerrado");
        return new IndicadorResponse { Nome = "Riscos Encerrados", Valor = total };
    }

    public async Task<IndicadorResponse> RiscosReavaliacaoVencidaAsync()
    {
        var hoje = DateTime.Now.Date;
        var total = await _context.Riscos.CountAsync(r => r.DataProximaReavaliacao != null && r.DataProximaReavaliacao < hoje);
        return new IndicadorResponse { Nome = "Riscos com Reavaliação Vencida", Valor = total };
    }

    // ============================================================
    // MEDIDA DE CONTROLE (4 indicadores)
    // ============================================================

    public async Task<List<IndicadorResponse>> MedidasPorSituacaoAsync()
    {
        return await _context.MedidasControle
            .GroupBy(m => m.Situacao)
            .Select(g => new IndicadorResponse { Nome = g.Key, Valor = g.Count() })
            .ToListAsync();
    }

    public async Task<IndicadorResponse> TotalMedidasAsync()
    {
        var total = await _context.MedidasControle.CountAsync();
        return new IndicadorResponse { Nome = "Total de Medidas de Controle", Valor = total };
    }

    public async Task<IndicadorResponse> MedidasAtrasadasAsync()
    {
        var hoje = DateTime.Now.Date;
        var total = await _context.MedidasControle.CountAsync(m => m.Prazo < hoje && m.Situacao != "Verificada" && m.Situacao != "Cancelada");
        return new IndicadorResponse { Nome = "Medidas Atrasadas", Valor = total };
    }

    public async Task<List<IndicadorResponse>> MedidasPorHierarquiaAsync()
    {
        return await _context.MedidasControle
            .GroupBy(m => m.Hierarquia)
            .Select(g => new IndicadorResponse { Nome = g.Key, Valor = g.Count() })
            .ToListAsync();
    }

    // ============================================================
    // PLANO DE AÇÃO (4 indicadores)
    // ============================================================

    public async Task<List<IndicadorResponse>> PlanosPorSituacaoAsync()
    {
        return await _context.PlanosAcao
            .GroupBy(p => p.Situacao)
            .Select(g => new IndicadorResponse { Nome = g.Key, Valor = g.Count() })
            .ToListAsync();
    }

    public async Task<IndicadorResponse> TotalPlanosAsync()
    {
        var total = await _context.PlanosAcao.CountAsync();
        return new IndicadorResponse { Nome = "Total de Planos de Ação", Valor = total };
    }

    public async Task<IndicadorResponse> PlanosAtrasadosAsync()
    {
        var hoje = DateTime.Now.Date;
        var total = await _context.PlanosAcao.CountAsync(p => p.Prazo < hoje && p.Situacao != "Concluida" && p.Situacao != "Cancelada");
        return new IndicadorResponse { Nome = "Planos Atrasados", Valor = total };
    }

    public async Task<List<IndicadorResponse>> PlanosPorPrioridadeAsync()
    {
        return await _context.PlanosAcao
            .GroupBy(p => p.Prioridade)
            .Select(g => new IndicadorResponse { Nome = g.Key, Valor = g.Count() })
            .ToListAsync();
    }
}
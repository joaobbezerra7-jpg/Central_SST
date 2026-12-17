namespace CentralSST.Application.DTOs.Ocorrencias;

public class OcorrenciaResponse
{
    public int Id { get; set; }
    public int? ChamadoId { get; set; }
    public int SetorId { get; set; }
    public int TrabalhadorId { get; set; }
    public int? ProfissionalSstId { get; set; }
    public string OrigemTipo { get; set; } = string.Empty;
    public string? JustificativaOrigem { get; set; }
    public string Tipo { get; set; } = string.Empty;
    public string GravidadeReal { get; set; } = string.Empty;
    public string GravidadePotencial { get; set; } = string.Empty;
    public string Descricao { get; set; } = string.Empty;
    public string SituacaoAtual { get; set; } = string.Empty;
    public string? Conclusoes { get; set; }
    public string? JustificativaReabertura { get; set; }
    public string? Evidencia { get; set; }
    public string? Comentarios { get; set; }
    public DateTime DataComunicacao { get; set; }
    public DateTime? DataInicioInvestigacao { get; set; }
    public DateTime? DataEncerramento { get; set; }
}
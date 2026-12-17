namespace CentralSST.Application.DTOs.Riscos;

public class RiscoResponse
{
    public int Id { get; set; }
    public int SetorId { get; set; }
    public int CriadoPor { get; set; }
    public string OrigemTipo { get; set; } = string.Empty;
    public int? OrigemId { get; set; }
    public string? JustificativaOrigem { get; set; }
    public string SituacaoAtual { get; set; } = string.Empty;
    public string Perigo { get; set; } = string.Empty;
    public string PessoasExpostas { get; set; } = string.Empty;
    public string Consequencias { get; set; } = string.Empty;
    public string Probabilidade { get; set; } = string.Empty;
    public string Severidade { get; set; } = string.Empty;
    public string Classificacao { get; set; } = string.Empty;
    public string? JustificativaReabertura { get; set; }
    public string? Evidencia { get; set; }
    public string? Comentarios { get; set; }
    public DateTime? DataProximaReavaliacao { get; set; }
}
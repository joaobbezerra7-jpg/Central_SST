namespace CentralSST.Application.DTOs.MedidasControle;

public class MedidaControleResponse
{
    public int Id { get; set; }
    public int RiscoId { get; set; }
    public int ResponsavelId { get; set; }
    public string Descricao { get; set; } = string.Empty;
    public string Hierarquia { get; set; } = string.Empty;
    public DateTime Prazo { get; set; }
    public string Prioridade { get; set; } = string.Empty;
    public string Situacao { get; set; } = string.Empty;
    public string? Evidencia { get; set; }
    public string? ResultadoVerificacao { get; set; }
    public string? JustificativaVerificacao { get; set; }
    public string? JustificativaCancelamento { get; set; }
    public DateTime? DataVerificacao { get; set; }
    public DateTime? DataCancelamento { get; set; }
}
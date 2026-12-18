namespace CentralSST.Application.DTOs.PlanosAcao;

public class PlanoAcaoResponse
{
    public int Id { get; set; }
    public int OcorrenciaId { get; set; }
    public int ResponsavelId { get; set; }
    public string Descricao { get; set; } = string.Empty;
    public DateTime Prazo { get; set; }
    public string Prioridade { get; set; } = string.Empty;
    public string Situacao { get; set; } = string.Empty;
    public string? Evidencia { get; set; }
    public string? Resultado { get; set; }
}
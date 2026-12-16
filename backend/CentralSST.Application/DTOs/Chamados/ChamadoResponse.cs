namespace CentralSST.Application.DTOs.Chamados;

public class ChamadoResponse
{
    public int Id { get; set; }
    public int SetorId { get; set; }
    public int TrabalhadorId { get; set; }
    public int? ProfissionalSstId { get; set; }
    public string Local { get; set; } = string.Empty;
    public string Descricao { get; set; } = string.Empty;
    public string Tipo { get; set; } = string.Empty;
    public string Urgencia { get; set; } = string.Empty;
    public string SituacaoAtual { get; set; } = string.Empty;
    public string? Decisao { get; set; }
    public DateTime DataAbertura { get; set; }
    public DateTime? DataAvaliacao { get; set; }
    public DateTime? DataResolucao { get; set; }
    public DateTime? DataEncerramento { get; set; }
}
namespace CentralSST.Application.DTOs.Indicadores;

public class IndicadorResponse
{
    public string Nome { get; set; } = string.Empty;
    public int Valor { get; set; }
    public string? Detalhe { get; set; }
}
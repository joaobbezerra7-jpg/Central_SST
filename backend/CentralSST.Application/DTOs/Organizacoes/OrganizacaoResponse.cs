namespace CentralSST.Application.DTOs.Organizacoes;

public class OrganizacaoResponse
{
    public int Id { get; set; }
    public string Nome { get; set; } = string.Empty;
    public string Tipo { get; set; } = string.Empty;
    public string Cnpj { get; set; } = string.Empty;
    public bool Ativo { get; set; }
    public DateTime? CriadoEm { get; set; }
}
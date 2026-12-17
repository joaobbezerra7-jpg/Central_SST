namespace CentralSST.Application.DTOs.Setores;

public class SetorResponse
{
    public int Id { get; set; }
    public int OrganizacaoId { get; set; }
    public string Nome { get; set; } = string.Empty;
    public bool Ativo { get; set; }
    public DateTime? CriadoEm { get; set; }
}


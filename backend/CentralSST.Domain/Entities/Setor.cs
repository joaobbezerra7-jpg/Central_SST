namespace CentralSST.Domain.Entities;

/// <summary>
/// Setores da organização. Tabela: setor.
/// </summary>
public class Setor
{
    public int Id { get; set; }                       // INT AUTO_INCREMENT (PK)
    public int OrganizacaoId { get; set; }            // INT NOT NULL (FK organizacao)
    public string Nome { get; set; } = string.Empty;  // VARCHAR(100) NOT NULL
    public bool Ativo { get; set; } = true;           // BOOLEAN DEFAULT TRUE
    public DateTime? CriadoEm { get; set; }           // DATETIME
    public DateTime? AtualizadoEm { get; set; }       // DATETIME

    public Organizacao? Organizacao { get; set; }     // Navigation property
}
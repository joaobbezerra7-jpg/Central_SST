namespace CentralSST.Domain.Entities;

/// <summary>
/// Empresas (principal e parceiras). Tabela: organizacao.
/// </summary>
public class Organizacao
{
    public int Id { get; set; }                       // INT AUTO_INCREMENT (PK)
    public string Nome { get; set; } = string.Empty;  // VARCHAR(200) NOT NULL
    public string Tipo { get; set; } = string.Empty;  // ENUM('Principal','Parceira')
    public string Cnpj { get; set; } = string.Empty;  // VARCHAR(18) NOT NULL UNIQUE
    public bool Ativo { get; set; } = true;           // BOOLEAN DEFAULT TRUE
    public DateTime? CriadoEm { get; set; }           // DATETIME
    public DateTime? AtualizadoEm { get; set; }       // DATETIME
}
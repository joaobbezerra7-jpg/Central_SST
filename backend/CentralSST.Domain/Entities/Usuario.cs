namespace CentralSST.Domain.Entities;

/// <summary>
/// Usuários do sistema (3 perfis). Tabela: usuario.
/// </summary>
public class Usuario
{
    public int Id { get; set; }                       // INT AUTO_INCREMENT (PK)
    public int OrganizacaoId { get; set; }            // INT NOT NULL (FK organizacao)
    public int SetorId { get; set; }                  // INT NOT NULL (FK setor)
    public string Nome { get; set; } = string.Empty;  // VARCHAR(200) NOT NULL
    public string Email { get; set; } = string.Empty; // VARCHAR(200) NOT NULL UNIQUE
    public string SenhaHash { get; set; } = string.Empty; // VARCHAR(255) NOT NULL
    public string Tipo { get; set; } = string.Empty;  // ENUM('Interno','Externo')
    public string Perfil { get; set; } = string.Empty; // ENUM('Administrador','ProfissionalSST','Trabalhador')
    public bool Ativo { get; set; } = true;           // BOOLEAN DEFAULT TRUE
    public string? Descricao { get; set; }            // TEXT NULL
    public string? RegistroProfissional { get; set; } // VARCHAR(100) NULL
    public string? Especialidade { get; set; }        // VARCHAR(200) NULL
    public string? Cargo { get; set; }                // VARCHAR(150) NULL
    public DateTime? DataAdmissao { get; set; }       // DATE NULL
    public DateTime? CriadoEm { get; set; }           // DATETIME
    public DateTime? AtualizadoEm { get; set; }       // DATETIME

    public Organizacao? Organizacao { get; set; }
    public Setor? Setor { get; set; }
}
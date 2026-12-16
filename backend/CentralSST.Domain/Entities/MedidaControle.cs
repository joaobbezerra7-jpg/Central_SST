namespace CentralSST.Domain.Entities;

/// <summary>
/// Medidas de tratamento do risco. Tabela: medida_controle.
/// </summary>
public class MedidaControle
{
    public int Id { get; set; }                       // INT AUTO_INCREMENT (PK)
    public int RiscoId { get; set; }                  // INT NOT NULL (FK risco)
    public int ResponsavelId { get; set; }            // INT NOT NULL (FK usuario)
    public string Descricao { get; set; } = string.Empty; // TEXT NOT NULL
    public string Hierarquia { get; set; } = string.Empty; // ENUM('Eliminacao','Substituicao','Engenharia','Administrativa','EPI')
    public DateTime Prazo { get; set; }               // DATE NOT NULL
    public string Prioridade { get; set; } = string.Empty; // ENUM('Baixa','Media','Alta','Critica')
    public string Situacao { get; set; } = "Pendente"; // ENUM DEFAULT 'Pendente'
    public string? Evidencia { get; set; }            // TEXT NULL
    public string? ResultadoVerificacao { get; set; } // ENUM('Adequada','ParcialmenteAdequada','Inadequada') NULL
    public string? JustificativaVerificacao { get; set; } // TEXT NULL
    public string? JustificativaCancelamento { get; set; } // TEXT NULL
    public DateTime? DataVerificacao { get; set; }    // DATETIME NULL
    public DateTime? DataCancelamento { get; set; }   // DATETIME NULL
    public int Versao { get; set; } = 1;              // INT NOT NULL DEFAULT 1
    public DateTime? CriadoEm { get; set; }           // DATETIME
    public DateTime? AtualizadoEm { get; set; }       // DATETIME

    public Risco? Risco { get; set; }
    public Usuario? Responsavel { get; set; }
}
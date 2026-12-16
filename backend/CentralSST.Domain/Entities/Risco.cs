namespace CentralSST.Domain.Entities;

/// <summary>
/// Riscos (resultado da ocorrência ou manual). Tabela: risco.
/// </summary>
public class Risco
{
    public int Id { get; set; }                       // INT AUTO_INCREMENT (PK)
    public int SetorId { get; set; }                  // INT NOT NULL (FK setor)
    public int CriadoPor { get; set; }                // INT NOT NULL (FK usuario)
    public string OrigemTipo { get; set; } = string.Empty; // ENUM('Chamado','Ocorrencia','Manual')
    public int? OrigemId { get; set; }                // INT NULL
    public string? JustificativaOrigem { get; set; }  // TEXT NULL
    public string SituacaoAtual { get; set; } = "EmIdentificacao"; // ENUM DEFAULT 'EmIdentificacao'
    public string Perigo { get; set; } = string.Empty; // TEXT NOT NULL
    public string PessoasExpostas { get; set; } = string.Empty; // TEXT NOT NULL
    public string Consequencias { get; set; } = string.Empty; // TEXT NOT NULL
    public string Probabilidade { get; set; } = string.Empty; // ENUM('Baixa','Media','Alta','Critica')
    public string Severidade { get; set; } = string.Empty; // ENUM(...)
    public string Classificacao { get; set; } = string.Empty; // ENUM(...)
    public string? JustificativaReabertura { get; set; } // TEXT NULL
    public string? Evidencia { get; set; }            // TEXT NULL
    public string? Comentarios { get; set; }          // TEXT NULL
    public DateTime? DataProximaReavaliacao { get; set; } // DATE NULL
    public int Versao { get; set; } = 1;              // INT NOT NULL DEFAULT 1
    public DateTime? CriadoEm { get; set; }           // DATETIME
    public DateTime? AtualizadoEm { get; set; }       // DATETIME

    public Setor? Setor { get; set; }
    public Usuario? CriadoPorUsuario { get; set; }
}
namespace CentralSST.Domain.Entities;

/// <summary>
/// Ocorrências (resultado da avaliação/inspeção ou manual). Tabela: ocorrencia.
/// </summary>
public class Ocorrencia
{
    public int Id { get; set; }                       // INT AUTO_INCREMENT (PK)
    public int? ChamadoId { get; set; }               // INT NULL (FK chamado)
    public int SetorId { get; set; }                  // INT NOT NULL (FK setor)
    public int TrabalhadorId { get; set; }            // INT NOT NULL (FK usuario)
    public int? ProfissionalSstId { get; set; }       // INT NULL (FK usuario)
    public string OrigemTipo { get; set; } = string.Empty; // ENUM('Chamado','Manual')
    public string? JustificativaOrigem { get; set; }  // TEXT NULL
    public string Tipo { get; set; } = string.Empty;  // ENUM('Acidente','Incidente','QuaseAcidente','CondicaoInsegura','AtoInseguro')
    public string GravidadeReal { get; set; } = string.Empty; // ENUM('Baixa','Media','Alta','Critica')
    public string GravidadePotencial { get; set; } = string.Empty; // ENUM(...)
    public string Descricao { get; set; } = string.Empty; // TEXT NOT NULL
    public string SituacaoAtual { get; set; } = "Comunicada"; // ENUM DEFAULT 'Comunicada'
    public string? Conclusoes { get; set; }           // TEXT NULL
    public string? JustificativaReabertura { get; set; } // TEXT NULL
    public string? Evidencia { get; set; }            // TEXT NULL
    public string? Comentarios { get; set; }          // TEXT NULL
    public DateTime DataComunicacao { get; set; }     // DATETIME NOT NULL
    public DateTime? DataInicioInvestigacao { get; set; } // DATETIME NULL
    public DateTime? DataEncerramento { get; set; }   // DATETIME NULL
    public int Versao { get; set; } = 1;              // INT NOT NULL DEFAULT 1
    public DateTime? CriadoEm { get; set; }           // DATETIME
    public DateTime? AtualizadoEm { get; set; }       // DATETIME

    public Chamado? Chamado { get; set; }
    public Setor? Setor { get; set; }
    public Usuario? Trabalhador { get; set; }
    public Usuario? ProfissionalSst { get; set; }
}
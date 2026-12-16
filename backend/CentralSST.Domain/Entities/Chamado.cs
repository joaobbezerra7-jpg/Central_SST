namespace CentralSST.Domain.Entities;

/// <summary>
/// Chamados abertos pelo trabalhador. Tabela: chamado.
/// </summary>
public class Chamado
{
    public int Id { get; set; }                       // INT AUTO_INCREMENT (PK)
    public int SetorId { get; set; }                  // INT NOT NULL (FK setor)
    public int TrabalhadorId { get; set; }            // INT NOT NULL (FK usuario)
    public int? ProfissionalSstId { get; set; }       // INT NULL (FK usuario)
    public string Local { get; set; } = string.Empty; // VARCHAR(200) NOT NULL
    public string Descricao { get; set; } = string.Empty; // TEXT NOT NULL
    public string Tipo { get; set; } = string.Empty;  // ENUM('Momento','Protocolo_Programado','Protocolo_Nao_Programado')
    public string Urgencia { get; set; } = string.Empty; // ENUM('Baixa','Media','Alta','Critica')
    public string SituacaoAtual { get; set; } = "Aberto"; // ENUM DEFAULT 'Aberto'
    public string? Decisao { get; set; }              // ENUM('InspecaoFisica','AnaliseRemota') NULL
    public string? JustificativaAvaliacao { get; set; } // TEXT NULL
    public string? Evidencia { get; set; }            // TEXT NULL
    public string? Comentarios { get; set; }          // TEXT NULL
    public DateTime DataAbertura { get; set; }        // DATETIME NOT NULL
    public DateTime? DataAvaliacao { get; set; }      // DATETIME NULL
    public DateTime? DataResolucao { get; set; }      // DATETIME NULL
    public DateTime? DataEncerramento { get; set; }   // DATETIME NULL
    public int Versao { get; set; } = 1;              // INT NOT NULL DEFAULT 1
    public DateTime? CriadoEm { get; set; }           // DATETIME
    public DateTime? AtualizadoEm { get; set; }       // DATETIME

    public Setor? Setor { get; set; }
    public Usuario? Trabalhador { get; set; }
    public Usuario? ProfissionalSst { get; set; }
}
namespace CentralSST.Domain.Entities;

/// <summary>
/// Ações corretivas da ocorrência. Tabela: plano_acao_ocorrencia.
/// </summary>
public class PlanoAcaoOcorrencia
{
    public int Id { get; set; }                       // INT AUTO_INCREMENT (PK)
    public int OcorrenciaId { get; set; }             // INT NOT NULL (FK ocorrencia)
    public int ResponsavelId { get; set; }            // INT NOT NULL (FK usuario)
    public string Descricao { get; set; } = string.Empty; // TEXT NOT NULL
    public DateTime Prazo { get; set; }               // DATE NOT NULL
    public string Prioridade { get; set; } = string.Empty; // ENUM('Baixa','Media','Alta','Critica')
    public string Situacao { get; set; } = "Pendente"; // ENUM DEFAULT 'Pendente'
    public string? Evidencia { get; set; }            // TEXT NULL
    public string? Resultado { get; set; }            // TEXT NULL
    public DateTime? CriadoEm { get; set; }           // DATETIME
    public DateTime? AtualizadoEm { get; set; }       // DATETIME

    public Ocorrencia? Ocorrencia { get; set; }
    public Usuario? Responsavel { get; set; }
}
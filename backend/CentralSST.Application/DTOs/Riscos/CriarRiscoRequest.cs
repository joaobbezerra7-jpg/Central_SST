using System.ComponentModel.DataAnnotations;

namespace CentralSST.Application.DTOs.Riscos;

public class CriarRiscoRequest
{
    [Required(ErrorMessage = "O setor é obrigatório.")]
    public int SetorId { get; set; }

    [Required(ErrorMessage = "O criador é obrigatório.")]
    public int CriadoPor { get; set; }

    [Required(ErrorMessage = "A origem é obrigatória.")]
    public string OrigemTipo { get; set; } = string.Empty; // Chamado | Ocorrencia | Manual

    public int? OrigemId { get; set; } // Obrigatório se OrigemTipo != Manual

    public string? JustificativaOrigem { get; set; } // Obrigatório se OrigemTipo == Manual

    [Required(ErrorMessage = "O perigo é obrigatório.")]
    public string Perigo { get; set; } = string.Empty;

    [Required(ErrorMessage = "As pessoas expostas são obrigatórias.")]
    public string PessoasExpostas { get; set; } = string.Empty;

    [Required(ErrorMessage = "As consequências são obrigatórias.")]
    public string Consequencias { get; set; } = string.Empty;

    [Required(ErrorMessage = "A probabilidade é obrigatória.")]
    public string Probabilidade { get; set; } = string.Empty; // Baixa | Media | Alta | Critica

    [Required(ErrorMessage = "A severidade é obrigatória.")]
    public string Severidade { get; set; } = string.Empty; // Baixa | Media | Alta | Critica

    [Required(ErrorMessage = "A classificação é obrigatória.")]
    public string Classificacao { get; set; } = string.Empty; // Baixa | Media | Alta | Critica
}
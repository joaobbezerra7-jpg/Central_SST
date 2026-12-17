using System.ComponentModel.DataAnnotations;

namespace CentralSST.Application.DTOs.Ocorrencias;

public class CriarOcorrenciaRequest
{
    public int? ChamadoId { get; set; } // Origem (Chamado) — pode ser nulo se for manual

    [Required(ErrorMessage = "O setor é obrigatório.")]
    public int SetorId { get; set; }

    [Required(ErrorMessage = "O trabalhador é obrigatório.")]
    public int TrabalhadorId { get; set; }

    public int? ProfissionalSstId { get; set; }

    [Required(ErrorMessage = "A origem é obrigatória.")]
    public string OrigemTipo { get; set; } = string.Empty; // Chamado | Manual

    public string? JustificativaOrigem { get; set; } // Obrigatória se Manual

    [Required(ErrorMessage = "O tipo é obrigatório.")]
    public string Tipo { get; set; } = string.Empty; // Acidente | Incidente | QuaseAcidente | CondicaoInsegura | AtoInseguro

    [Required(ErrorMessage = "A gravidade real é obrigatória.")]
    public string GravidadeReal { get; set; } = string.Empty; // Baixa | Media | Alta | Critica

    [Required(ErrorMessage = "A gravidade potencial é obrigatória.")]
    public string GravidadePotencial { get; set; } = string.Empty; // Baixa | Media | Alta | Critica

    [Required(ErrorMessage = "A descrição é obrigatória.")]
    public string Descricao { get; set; } = string.Empty;
}
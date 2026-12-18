using System.ComponentModel.DataAnnotations;

namespace CentralSST.Application.DTOs.PlanosAcao;

public class CriarPlanoAcaoRequest
{
    [Required(ErrorMessage = "A ocorrência é obrigatória.")]
    public int OcorrenciaId { get; set; }

    [Required(ErrorMessage = "O responsável é obrigatório.")]
    public int ResponsavelId { get; set; }

    [Required(ErrorMessage = "A descrição é obrigatória.")]
    public string Descricao { get; set; } = string.Empty;

    [Required(ErrorMessage = "O prazo é obrigatório.")]
    public DateTime Prazo { get; set; }

    [Required(ErrorMessage = "A prioridade é obrigatória.")]
    public string Prioridade { get; set; } = string.Empty; // Baixa | Media | Alta | Critica
}
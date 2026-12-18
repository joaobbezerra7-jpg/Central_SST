using System.ComponentModel.DataAnnotations;

namespace CentralSST.Application.DTOs.MedidasControle;

public class CriarMedidaControleRequest
{
    [Required(ErrorMessage = "O risco é obrigatório.")]
    public int RiscoId { get; set; }

    [Required(ErrorMessage = "O responsável é obrigatório.")]
    public int ResponsavelId { get; set; }

    [Required(ErrorMessage = "A descrição é obrigatória.")]
    public string Descricao { get; set; } = string.Empty;

    [Required(ErrorMessage = "A hierarquia é obrigatória.")]
    public string Hierarquia { get; set; } = string.Empty; // Eliminacao | Substituicao | Engenharia | Administrativa | EPI

    [Required(ErrorMessage = "O prazo é obrigatório.")]
    public DateTime Prazo { get; set; }

    [Required(ErrorMessage = "A prioridade é obrigatória.")]
    public string Prioridade { get; set; } = string.Empty; // Baixa | Media | Alta | Critica
}
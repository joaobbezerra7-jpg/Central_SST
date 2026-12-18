using System.ComponentModel.DataAnnotations;

namespace CentralSST.Application.DTOs.MedidasControle;

public class TransicaoMedidaRequest
{
    [Required(ErrorMessage = "O novo status é obrigatório.")]
    public string NovoStatus { get; set; } = string.Empty;

    public string? Justificativa { get; set; }
}


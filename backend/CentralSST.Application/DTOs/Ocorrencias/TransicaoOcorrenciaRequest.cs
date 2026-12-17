using System.ComponentModel.DataAnnotations;

namespace CentralSST.Application.DTOs.Ocorrencias;

public class TransicaoOcorrenciaRequest
{
    [Required(ErrorMessage = "O novo status é obrigatório.")]
    public string NovoStatus { get; set; } = string.Empty;

    public string? Justificativa { get; set; }
}
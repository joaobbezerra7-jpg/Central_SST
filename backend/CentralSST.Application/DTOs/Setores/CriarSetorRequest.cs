using System.ComponentModel.DataAnnotations;

namespace CentralSST.Application.DTOs.Setores;

public class CriarSetorRequest
{
    [Required(ErrorMessage = "A organização é obrigatória.")]
    public int OrganizacaoId { get; set; }

    [Required(ErrorMessage = "O nome é obrigatório.")]
    [StringLength(100, ErrorMessage = "O nome deve ter no máximo 100 caracteres.")]
    public string Nome { get; set; } = string.Empty;
}


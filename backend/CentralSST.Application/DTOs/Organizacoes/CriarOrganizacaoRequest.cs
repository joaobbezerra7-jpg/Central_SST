using System.ComponentModel.DataAnnotations;

namespace CentralSST.Application.DTOs.Organizacoes;

public class CriarOrganizacaoRequest
{
    [Required(ErrorMessage = "O nome é obrigatório.")]
    [StringLength(200, ErrorMessage = "O nome deve ter no máximo 200 caracteres.")]
    public string Nome { get; set; } = string.Empty;

    [Required(ErrorMessage = "O tipo é obrigatório.")]
    public string Tipo { get; set; } = string.Empty; // Principal | Parceira

    [Required(ErrorMessage = "O CNPJ é obrigatório.")]
    [StringLength(18, ErrorMessage = "O CNPJ deve ter no máximo 18 caracteres.")]
    public string Cnpj { get; set; } = string.Empty;
}


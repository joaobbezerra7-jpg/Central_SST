using System.ComponentModel.DataAnnotations;

namespace CentralSST.Application.DTOs.Usuarios;

public class CriarUsuarioRequest
{
    [Required(ErrorMessage = "A organização é obrigatória.")]
    public int OrganizacaoId { get; set; }

    [Required(ErrorMessage = "O setor é obrigatório.")]
    public int SetorId { get; set; }

    [Required(ErrorMessage = "O nome é obrigatório.")]
    [StringLength(200, ErrorMessage = "O nome deve ter no máximo 200 caracteres.")]
    public string Nome { get; set; } = string.Empty;

    [Required(ErrorMessage = "O e-mail é obrigatório.")]
    [EmailAddress(ErrorMessage = "E-mail inválido.")]
    public string Email { get; set; } = string.Empty;

    [Required(ErrorMessage = "A senha é obrigatória.")]
    [StringLength(100, MinimumLength = 6, ErrorMessage = "A senha deve ter entre 6 e 100 caracteres.")]
    public string Senha { get; set; } = string.Empty;

    [Required(ErrorMessage = "O tipo é obrigatório.")]
    public string Tipo { get; set; } = string.Empty; // Interno | Externo

    [Required(ErrorMessage = "O perfil é obrigatório.")]
    public string Perfil { get; set; } = string.Empty; // Administrador | ProfissionalSST | Trabalhador

    public string? RegistroProfissional { get; set; }
    public string? Especialidade { get; set; }
    public string? Cargo { get; set; }
    public DateTime? DataAdmissao { get; set; }
}


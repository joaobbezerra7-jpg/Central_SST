namespace CentralSST.Application.DTOs.Usuarios;

public class UsuarioResponse
{
    public int Id { get; set; }
    public int OrganizacaoId { get; set; }
    public int SetorId { get; set; }
    public string Nome { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Tipo { get; set; } = string.Empty;
    public string Perfil { get; set; } = string.Empty;
    public bool Ativo { get; set; }
    public string? RegistroProfissional { get; set; }
    public string? Especialidade { get; set; }
    public string? Cargo { get; set; }
    public DateTime? DataAdmissao { get; set; }
    public DateTime? CriadoEm { get; set; }
}
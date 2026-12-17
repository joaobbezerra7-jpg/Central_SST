using System.ComponentModel.DataAnnotations;

namespace CentralSST.Application.DTOs.Chamados;

public class CriarChamadoRequest
{
    [Required(ErrorMessage = "O setor é obrigatório.")]
    public int SetorId { get; set; }

    [Required(ErrorMessage = "O local é obrigatório.")]
    [StringLength(200, ErrorMessage = "O local deve ter no máximo 200 caracteres.")]
    public string Local { get; set; } = string.Empty;

    [Required(ErrorMessage = "A descrição é obrigatória.")]
    public string Descricao { get; set; } = string.Empty;

    [Required(ErrorMessage = "O tipo é obrigatório.")]
    public string Tipo { get; set; } = string.Empty; // Momento | Protocolo_Programado | Protocolo_Nao_Programado

    [Required(ErrorMessage = "A urgência é obrigatória.")]
    public string Urgencia { get; set; } = string.Empty; // Baixa | Media | Alta | Critica
}
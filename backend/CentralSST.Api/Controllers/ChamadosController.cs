using CentralSST.Application.DTOs.Chamados;
using CentralSST.Application.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CentralSST.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize(Roles = "Administrador,ProfissionalSST,Trabalhador")]
public class ChamadosController : ControllerBase
{
    private readonly IChamadoService _chamadoService;

    public ChamadosController(IChamadoService chamadoService)
    {
        _chamadoService = chamadoService;
    }

    [HttpPost]
    public async Task<IActionResult> Criar([FromBody] CriarChamadoRequest request)
    {
        try
        {
            // Pega o ID do usuário do token JWT
            var usuarioId = int.Parse(User.FindFirst("sub")?.Value ?? "0");

            var chamado = await _chamadoService.CriarAsync(request, usuarioId);
            return CreatedAtAction(nameof(ObterPorId), new { id = chamado.Id }, chamado);
        }
        catch (ArgumentException ex)
        {
            return BadRequest(new { erro = ex.Message });
        }
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> ObterPorId(int id)
    {
        var chamado = await _chamadoService.ObterPorIdAsync(id);
        return chamado is null ? NotFound() : Ok(chamado);
    }

    [HttpGet]
    public async Task<IActionResult> Listar()
    {
        var chamados = await _chamadoService.ListarAsync();
        return Ok(chamados);
    }

    [HttpPatch("{id}/transicao")]
    public async Task<IActionResult> Transicionar(int id, [FromBody] TransicaoRequest request)
    {
        try
        {
            var chamado = await _chamadoService.TransicionarEstadoAsync(id, request.NovoStatus, request.Justificativa);
            return chamado is null ? NotFound() : Ok(chamado);
        }
        catch (ArgumentException ex)
        {
            return BadRequest(new { erro = ex.Message });
        }
        catch (InvalidOperationException ex)
        {
            return Conflict(new { erro = ex.Message });
        }
    }
}
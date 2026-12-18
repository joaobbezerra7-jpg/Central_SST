using CentralSST.Application.DTOs.PlanosAcao;
using CentralSST.Application.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CentralSST.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize(Roles = "Administrador,ProfissionalSST")]
public class PlanosAcaoController : ControllerBase
{
    private readonly IPlanoAcaoService _planoService;

    public PlanosAcaoController(IPlanoAcaoService planoService)
    {
        _planoService = planoService;
    }

    [HttpPost]
    public async Task<IActionResult> Criar([FromBody] CriarPlanoAcaoRequest request)
    {
        try
        {
            var plano = await _planoService.CriarAsync(request);
            return CreatedAtAction(nameof(ObterPorId), new { id = plano.Id }, plano);
        }
        catch (ArgumentException ex)
        {
            return BadRequest(new { erro = ex.Message });
        }
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> ObterPorId(int id)
    {
        var plano = await _planoService.ObterPorIdAsync(id);
        return plano is null ? NotFound() : Ok(plano);
    }

    [HttpGet]
    public async Task<IActionResult> Listar()
    {
        var planos = await _planoService.ListarAsync();
        return Ok(planos);
    }

    [HttpPatch("{id}/transicao")]
    public async Task<IActionResult> Transicionar(int id, [FromBody] TransicaoPlanoAcaoRequest request)
    {
        try
        {
            var plano = await _planoService.TransicionarEstadoAsync(id, request.NovoStatus, request.Justificativa);
            return plano is null ? NotFound() : Ok(plano);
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
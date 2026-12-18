using CentralSST.Application.DTOs.Riscos;
using CentralSST.Application.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;

namespace CentralSST.Api.Controllers;

[ApiController]  
[Route("api/[controller]")]
[Authorize(Roles = "Administrador,ProfissionalSST")]
public class RiscosController : ControllerBase
{
    private readonly IRiscoService _riscoService;

    public RiscosController(IRiscoService riscoService)
    {
        _riscoService = riscoService;
    }

    [HttpPost]
    public async Task<IActionResult> Criar([FromBody] CriarRiscoRequest request)
    {
        try
        {
            var risco = await _riscoService.CriarAsync(request);
            return CreatedAtAction(nameof(ObterPorId), new { id = risco.Id }, risco);
        }
        catch (ArgumentException ex)
        {
            return BadRequest(new { erro = ex.Message });
        }
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> ObterPorId(int id)
    {
        var risco = await _riscoService.ObterPorIdAsync(id);
        return risco is null ? NotFound() : Ok(risco);
    }

    [HttpGet]
    public async Task<IActionResult> Listar()
    {
        var riscos = await _riscoService.ListarAsync();
        return Ok(riscos);
    }

    [HttpPatch("{id}/transicao")]
    public async Task<IActionResult> Transicionar(int id, [FromBody] TransicaoRiscoRequest request)
    {
        try
        {
            var risco = await _riscoService.TransicionarEstadoAsync(id, request.NovoStatus, request.Justificativa);
            return risco is null ? NotFound() : Ok(risco);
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
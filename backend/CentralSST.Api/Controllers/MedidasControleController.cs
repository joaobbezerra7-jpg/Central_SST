using CentralSST.Application.DTOs.MedidasControle;
using CentralSST.Application.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CentralSST.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize(Roles = "Administrador,ProfissionalSST")]
public class MedidasControleController : ControllerBase
{
    private readonly IMedidaControleService _medidaService;

    public MedidasControleController(IMedidaControleService medidaService)
    {
        _medidaService = medidaService;
    }

    [HttpPost]
    public async Task<IActionResult> Criar([FromBody] CriarMedidaControleRequest request)
    {
        try
        {
            var medida = await _medidaService.CriarAsync(request);
            return CreatedAtAction(nameof(ObterPorId), new { id = medida.Id }, medida);
        }
        catch (ArgumentException ex)
        {
            return BadRequest(new { erro = ex.Message });
        }
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> ObterPorId(int id)
    {
        var medida = await _medidaService.ObterPorIdAsync(id);
        return medida is null ? NotFound() : Ok(medida);
    }

    [HttpGet]
    public async Task<IActionResult> Listar()
    {
        var medidas = await _medidaService.ListarAsync();
        return Ok(medidas);
    }

    [HttpPatch("{id}/transicao")]
    public async Task<IActionResult> Transicionar(int id, [FromBody] TransicaoMedidaRequest request)
    {
        try
        {
            var medida = await _medidaService.TransicionarEstadoAsync(id, request.NovoStatus, request.Justificativa);
            return medida is null ? NotFound() : Ok(medida);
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
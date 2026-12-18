using CentralSST.Application.DTOs.Ocorrencias;
using CentralSST.Application.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;

namespace CentralSST.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize(Roles = "Administrador,ProfissionalSST")]
public class OcorrenciasController : ControllerBase
{
    private readonly IOcorrenciaService _ocorrenciaService;

    public OcorrenciasController(IOcorrenciaService ocorrenciaService)
    {
        _ocorrenciaService = ocorrenciaService;
    }

    [HttpPost]
    public async Task<IActionResult> Criar([FromBody] CriarOcorrenciaRequest request)
    {
        try
        {
            var ocorrencia = await _ocorrenciaService.CriarAsync(request);
            return CreatedAtAction(nameof(ObterPorId), new { id = ocorrencia.Id }, ocorrencia);
        }
        catch (ArgumentException ex)
        {
            return BadRequest(new { erro = ex.Message });
        }
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> ObterPorId(int id)
    {
        var ocorrencia = await _ocorrenciaService.ObterPorIdAsync(id);
        return ocorrencia is null ? NotFound() : Ok(ocorrencia);
    }

    [HttpGet]
    public async Task<IActionResult> Listar()
    {
        var ocorrencias = await _ocorrenciaService.ListarAsync();
        return Ok(ocorrencias);
    }

    [HttpPatch("{id}/transicao")]
    public async Task<IActionResult> Transicionar(int id, [FromBody] TransicaoOcorrenciaRequest request)
    {
        try
        {
            var ocorrencia = await _ocorrenciaService.TransicionarEstadoAsync(id, request.NovoStatus, request.Justificativa);
            return ocorrencia is null ? NotFound() : Ok(ocorrencia);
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
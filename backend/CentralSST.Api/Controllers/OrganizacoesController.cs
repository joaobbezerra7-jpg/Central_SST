using CentralSST.Application.DTOs.Organizacoes;
using CentralSST.Application.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;

namespace CentralSST.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize(Roles = "Administrador")]
public class OrganizacoesController : ControllerBase
{
    private readonly IOrganizacaoService _organizacaoService;

    public OrganizacoesController(IOrganizacaoService organizacaoService)
    {
        _organizacaoService = organizacaoService;
    }

    [HttpPost]
    public async Task<IActionResult> Criar([FromBody] CriarOrganizacaoRequest request)
    {
        try
        {
            var organizacao = await _organizacaoService.CriarAsync(request);
            return CreatedAtAction(nameof(ObterPorId), new { id = organizacao.Id }, organizacao);
        }
        catch (ArgumentException ex)
        {
            return BadRequest(new { erro = ex.Message });
        }
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> ObterPorId(int id)
    {
        var organizacao = await _organizacaoService.ObterPorIdAsync(id);
        return organizacao is null ? NotFound() : Ok(organizacao);
    }

    [HttpGet]
    public async Task<IActionResult> Listar()
    {
        var organizacoes = await _organizacaoService.ListarAsync();
        return Ok(organizacoes);
    }
}
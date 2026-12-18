using CentralSST.Application.DTOs.Setores;
using CentralSST.Application.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;


namespace CentralSST.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize(Roles = "Administrador")]
public class SetoresController : ControllerBase
{
    private readonly ISetorService _setorService;

    public SetoresController(ISetorService setorService)
    {
        _setorService = setorService;
    }

    [HttpPost]
    public async Task<IActionResult> Criar([FromBody] CriarSetorRequest request)
    {
        try
        {
            var setor = await _setorService.CriarAsync(request);
            return CreatedAtAction(nameof(ObterPorId), new { id = setor.Id }, setor);
        }
        catch (ArgumentException ex)
        {
            return BadRequest(new { erro = ex.Message });
        }
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> ObterPorId(int id)
    {
        var setor = await _setorService.ObterPorIdAsync(id);
        return setor is null ? NotFound() : Ok(setor);
    }

    [HttpGet]
    public async Task<IActionResult> Listar()
    {
        var setores = await _setorService.ListarAsync();
        return Ok(setores);
    }
}
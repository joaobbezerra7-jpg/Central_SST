using CentralSST.Application.DTOs.Auth;
using CentralSST.Application.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace CentralSST.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
	private readonly IAppDbContext _context;
	private readonly IConfiguration _configuration;

	public AuthController(IAppDbContext context, IConfiguration configuration)
	{
		_context = context;
		_configuration = configuration;
	}

	[HttpPost("login")]
	public async Task<IActionResult> Login([FromBody] LoginRequest request)
	{
		// Busca o usuário pelo e-mail
		var usuario = await _context.Usuarios.FirstOrDefaultAsync(u => u.Email == request.Email);

		if (usuario is null)
			return Unauthorized(new { erro = "Credenciais inválidas." });

		// Verifica a senha (comparando o hash com BCrypt)
		if (!BCrypt.Net.BCrypt.Verify(request.Senha, usuario.SenhaHash))
			return Unauthorized(new { erro = "Credenciais inválidas." });

		// Gera o token JWT
		var token = GerarToken(usuario);

		return Ok(new LoginResponse
		{
			Token = token,
			UsuarioId = usuario.Id,
			Nome = usuario.Nome,
			Email = usuario.Email,
			Perfil = usuario.Perfil
		});
	}

	private string GerarToken(CentralSST.Domain.Entities.Usuario usuario)
	{
		var jwtSettings = _configuration.GetSection("Jwt");
		var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtSettings["Key"]!));
		var credentials = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

		var claims = new[]
		{
			new Claim(JwtRegisteredClaimNames.Sub, usuario.Id.ToString()),
			new Claim(JwtRegisteredClaimNames.Email, usuario.Email),
			new Claim("perfil", usuario.Perfil),
			new Claim("nome", usuario.Nome)
		};

		var token = new JwtSecurityToken(
			issuer: jwtSettings["Issuer"],
			audience: jwtSettings["Audience"],
			claims: claims,
			expires: DateTime.UtcNow.AddHours(8),
			signingCredentials: credentials
		);

		return new JwtSecurityTokenHandler().WriteToken(token);
	}
}
using CentralSST.Application.Services;
using CentralSST.Application.Services.Interfaces;
using CentralSST.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// 1. Configuração da conexão com o MySQL
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseMySql(connectionString, ServerVersion.AutoDetect(connectionString)));

// 2. Registra a interface IAppDbContext apontando para o AppDbContext
builder.Services.AddScoped<IAppDbContext>(provider => provider.GetRequiredService<AppDbContext>());

// 3. Registra o ChamadoService e a Máquina de Estados
builder.Services.AddScoped<IChamadoService, ChamadoService>();
builder.Services.AddScoped<ChamadoStateMachine>();

builder.Services.AddScoped<IChamadoService, ChamadoService>();
builder.Services.AddScoped<ChamadoStateMachine>();
builder.Services.AddScoped<IRiscoService, RiscoService>();
builder.Services.AddScoped<RiscoStateMachine>();

builder.Services.AddScoped<IOcorrenciaService, OcorrenciaService>();       
builder.Services.AddScoped<OcorrenciaStateMachine>();    


// 4. Configurações padrão da API
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseAuthorization();
app.MapControllers();

app.Run();

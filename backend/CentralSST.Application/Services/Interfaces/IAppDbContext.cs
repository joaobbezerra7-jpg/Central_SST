using CentralSST.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace CentralSST.Application.Services.Interfaces;

public interface IAppDbContext
{
    DbSet<Organizacao> Organizacoes { get; set; }
    DbSet<Setor> Setores { get; set; }
    DbSet<Usuario> Usuarios { get; set; }
    DbSet<Chamado> Chamados { get; set; }
    DbSet<Ocorrencia> Ocorrencias { get; set; }
    DbSet<PlanoAcaoOcorrencia> PlanosAcao { get; set; }
    DbSet<Risco> Riscos { get; set; }
    DbSet<MedidaControle> MedidasControle { get; set; }

    Task<int> SaveChangesAsync(CancellationToken cancellationToken = default);
}
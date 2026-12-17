using CentralSST.Application.Services.Interfaces;
using CentralSST.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace CentralSST.Infrastructure.Data;

/// <summary>
/// Contexto do banco de dados. Mapeia as 8 tabelas do DER.
/// </summary>
public class AppDbContext : DbContext, IAppDbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    public DbSet<Organizacao> Organizacoes { get; set; }
    public DbSet<Setor> Setores { get; set; }
    public DbSet<Usuario> Usuarios { get; set; }
    public DbSet<Chamado> Chamados { get; set; }
    public DbSet<Ocorrencia> Ocorrencias { get; set; }
    public DbSet<PlanoAcaoOcorrencia> PlanosAcao { get; set; }
    public DbSet<Risco> Riscos { get; set; }
    public DbSet<MedidaControle> MedidasControle { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // ============================================================
        // ORGANIZACAO
        // ============================================================
        modelBuilder.Entity<Organizacao>(entity =>
        {
            entity.ToTable("organizacao");
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Id).HasColumnName("id");
            entity.Property(e => e.Nome).HasColumnName("nome").HasMaxLength(200).IsRequired();
            entity.Property(e => e.Tipo).HasColumnName("tipo").HasMaxLength(20).IsRequired();
            entity.Property(e => e.Cnpj).HasColumnName("cnpj").HasMaxLength(18).IsRequired();
            entity.Property(e => e.Ativo).HasColumnName("ativo").HasDefaultValue(true);
            entity.Property(e => e.CriadoEm).HasColumnName("criado_em");
            entity.Property(e => e.AtualizadoEm).HasColumnName("atualizado_em");
            entity.HasIndex(e => e.Cnpj).IsUnique();
        });

        // ============================================================
        // SETOR
        // ============================================================
        modelBuilder.Entity<Setor>(entity =>
        {
            entity.ToTable("setor");
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Id).HasColumnName("id");
            entity.Property(e => e.OrganizacaoId).HasColumnName("organizacao_id").IsRequired();
            entity.Property(e => e.Nome).HasColumnName("nome").HasMaxLength(100).IsRequired();
            entity.Property(e => e.Ativo).HasColumnName("ativo").HasDefaultValue(true);
            entity.Property(e => e.CriadoEm).HasColumnName("criado_em");
            entity.Property(e => e.AtualizadoEm).HasColumnName("atualizado_em");

            entity.HasOne(e => e.Organizacao)
                  .WithMany()
                  .HasForeignKey(e => e.OrganizacaoId)
                  .HasConstraintName("fk_setor_organizacao");

            entity.HasIndex(e => new { e.OrganizacaoId, e.Nome }).IsUnique();
        });

        // ============================================================
        // USUARIO
        // ============================================================
        modelBuilder.Entity<Usuario>(entity =>
        {
            entity.ToTable("usuario");
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Id).HasColumnName("id");
            entity.Property(e => e.OrganizacaoId).HasColumnName("organizacao_id").IsRequired();
            entity.Property(e => e.SetorId).HasColumnName("setor_id").IsRequired();
            entity.Property(e => e.Nome).HasColumnName("nome").HasMaxLength(200).IsRequired();
            entity.Property(e => e.Email).HasColumnName("email").HasMaxLength(200).IsRequired();
            entity.Property(e => e.SenhaHash).HasColumnName("senha_hash").HasMaxLength(255).IsRequired();
            entity.Property(e => e.Tipo).HasColumnName("tipo").HasMaxLength(20).IsRequired();
            entity.Property(e => e.Perfil).HasColumnName("perfil").HasMaxLength(30).IsRequired();
            entity.Property(e => e.Ativo).HasColumnName("ativo").HasDefaultValue(true);
            entity.Property(e => e.Descricao).HasColumnName("descricao");
            entity.Property(e => e.RegistroProfissional).HasColumnName("registro_profissional").HasMaxLength(100);
            entity.Property(e => e.Especialidade).HasColumnName("especialidade").HasMaxLength(200);
            entity.Property(e => e.Cargo).HasColumnName("cargo").HasMaxLength(150);
            entity.Property(e => e.DataAdmissao).HasColumnName("data_admissao");
            entity.Property(e => e.CriadoEm).HasColumnName("criado_em");
            entity.Property(e => e.AtualizadoEm).HasColumnName("atualizado_em");

            entity.HasOne(e => e.Organizacao)
                  .WithMany()
                  .HasForeignKey(e => e.OrganizacaoId)
                  .HasConstraintName("fk_usuario_organizacao");

            entity.HasOne(e => e.Setor)
                  .WithMany()
                  .HasForeignKey(e => e.SetorId)
                  .HasConstraintName("fk_usuario_setor");

            entity.HasIndex(e => e.Email).IsUnique();
        });

        // ============================================================
        // CHAMADO
        // ============================================================
        modelBuilder.Entity<Chamado>(entity =>
        {
            entity.ToTable("chamado");
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Id).HasColumnName("id");
            entity.Property(e => e.SetorId).HasColumnName("setor_id").IsRequired();
            entity.Property(e => e.TrabalhadorId).HasColumnName("trabalhador_id").IsRequired();
            entity.Property(e => e.ProfissionalSstId).HasColumnName("profissional_sst_id");
            entity.Property(e => e.Local).HasColumnName("local").HasMaxLength(200).IsRequired();
            entity.Property(e => e.Descricao).HasColumnName("descricao").IsRequired();
            entity.Property(e => e.Tipo).HasColumnName("tipo").HasMaxLength(40).IsRequired();
            entity.Property(e => e.Urgencia).HasColumnName("urgencia").HasMaxLength(20).IsRequired();
            entity.Property(e => e.SituacaoAtual).HasColumnName("situacao_atual").HasMaxLength(40).IsRequired().HasDefaultValue("Aberto");
            entity.Property(e => e.Decisao).HasColumnName("decisao").HasMaxLength(30);
            entity.Property(e => e.JustificativaAvaliacao).HasColumnName("justificativa_avaliacao");
            entity.Property(e => e.Evidencia).HasColumnName("evidencia");
            entity.Property(e => e.Comentarios).HasColumnName("comentarios");
            entity.Property(e => e.DataAbertura).HasColumnName("data_abertura").IsRequired();
            entity.Property(e => e.DataAvaliacao).HasColumnName("data_avaliacao");
            entity.Property(e => e.DataResolucao).HasColumnName("data_resolucao");
            entity.Property(e => e.DataEncerramento).HasColumnName("data_encerramento");
            entity.Property(e => e.Versao).HasColumnName("versao").HasDefaultValue(1);
            entity.Property(e => e.CriadoEm).HasColumnName("criado_em");
            entity.Property(e => e.AtualizadoEm).HasColumnName("atualizado_em");

            entity.HasOne(e => e.Setor)
                  .WithMany()
                  .HasForeignKey(e => e.SetorId)
                  .HasConstraintName("fk_chamado_setor");

            entity.HasOne(e => e.Trabalhador)
                  .WithMany()
                  .HasForeignKey(e => e.TrabalhadorId)
                  .HasConstraintName("fk_chamado_trabalhador");

            entity.HasOne(e => e.ProfissionalSst)
                  .WithMany()
                  .HasForeignKey(e => e.ProfissionalSstId)
                  .HasConstraintName("fk_chamado_profissional");

            entity.HasIndex(e => new { e.SetorId, e.SituacaoAtual });
            entity.HasIndex(e => e.TrabalhadorId);
            entity.HasIndex(e => e.ProfissionalSstId);
            entity.HasIndex(e => e.DataAbertura);
        });

        // ============================================================
        // OCORRENCIA
        // ============================================================
        modelBuilder.Entity<Ocorrencia>(entity =>
        {
            entity.ToTable("ocorrencia");
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Id).HasColumnName("id");
            entity.Property(e => e.ChamadoId).HasColumnName("chamado_id");
            entity.Property(e => e.SetorId).HasColumnName("setor_id").IsRequired();
            entity.Property(e => e.TrabalhadorId).HasColumnName("trabalhador_id").IsRequired();
            entity.Property(e => e.ProfissionalSstId).HasColumnName("profissional_sst_id");
            entity.Property(e => e.OrigemTipo).HasColumnName("origem_tipo").HasMaxLength(20).IsRequired();
            entity.Property(e => e.JustificativaOrigem).HasColumnName("justificativa_origem");
            entity.Property(e => e.Tipo).HasColumnName("tipo").HasMaxLength(30).IsRequired();
            entity.Property(e => e.GravidadeReal).HasColumnName("gravidade_real").HasMaxLength(20).IsRequired();
            entity.Property(e => e.GravidadePotencial).HasColumnName("gravidade_potencial").HasMaxLength(20).IsRequired();
            entity.Property(e => e.Descricao).HasColumnName("descricao").IsRequired();
            entity.Property(e => e.SituacaoAtual).HasColumnName("situacao_atual").HasMaxLength(30).IsRequired().HasDefaultValue("Comunicada");
            entity.Property(e => e.Conclusoes).HasColumnName("conclusoes");
            entity.Property(e => e.JustificativaReabertura).HasColumnName("justificativa_reabertura");
            entity.Property(e => e.Evidencia).HasColumnName("evidencia");
            entity.Property(e => e.Comentarios).HasColumnName("comentarios");
            entity.Property(e => e.DataComunicacao).HasColumnName("data_comunicacao").IsRequired();
            entity.Property(e => e.DataInicioInvestigacao).HasColumnName("data_inicio_investigacao");
            entity.Property(e => e.DataEncerramento).HasColumnName("data_encerramento");
            entity.Property(e => e.Versao).HasColumnName("versao").HasDefaultValue(1);
            entity.Property(e => e.CriadoEm).HasColumnName("criado_em");
            entity.Property(e => e.AtualizadoEm).HasColumnName("atualizado_em");

            entity.HasOne(e => e.Chamado)
                  .WithMany()
                  .HasForeignKey(e => e.ChamadoId)
                  .HasConstraintName("fk_ocorrencia_chamado");

            entity.HasOne(e => e.Setor)
                  .WithMany()
                  .HasForeignKey(e => e.SetorId)
                  .HasConstraintName("fk_ocorrencia_setor");

            entity.HasOne(e => e.Trabalhador)
                  .WithMany()
                  .HasForeignKey(e => e.TrabalhadorId)
                  .HasConstraintName("fk_ocorrencia_trabalhador");

            entity.HasOne(e => e.ProfissionalSst)
                  .WithMany()
                  .HasForeignKey(e => e.ProfissionalSstId)
                  .HasConstraintName("fk_ocorrencia_profissional");

            entity.HasIndex(e => new { e.SetorId, e.SituacaoAtual });
            entity.HasIndex(e => e.TrabalhadorId);
            entity.HasIndex(e => e.ProfissionalSstId);
            entity.HasIndex(e => e.DataComunicacao);

            entity.ToTable(t => t.HasCheckConstraint(
                "chk_ocorrencia_origem",
                "origem_tipo = 'Manual' OR chamado_id IS NOT NULL"));
        });

        // ============================================================
        // PLANO_ACAO_OCORRENCIA
        // ============================================================
        modelBuilder.Entity<PlanoAcaoOcorrencia>(entity =>
        {
            entity.ToTable("plano_acao_ocorrencia");
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Id).HasColumnName("id");
            entity.Property(e => e.OcorrenciaId).HasColumnName("ocorrencia_id").IsRequired();
            entity.Property(e => e.ResponsavelId).HasColumnName("responsavel_id").IsRequired();
            entity.Property(e => e.Descricao).HasColumnName("descricao").IsRequired();
            entity.Property(e => e.Prazo).HasColumnName("prazo").IsRequired();
            entity.Property(e => e.Prioridade).HasColumnName("prioridade").HasMaxLength(20).IsRequired();
            entity.Property(e => e.Situacao).HasColumnName("situacao").HasMaxLength(20).IsRequired().HasDefaultValue("Pendente");
            entity.Property(e => e.Evidencia).HasColumnName("evidencia");
            entity.Property(e => e.Resultado).HasColumnName("resultado");
            entity.Property(e => e.CriadoEm).HasColumnName("criado_em");
            entity.Property(e => e.AtualizadoEm).HasColumnName("atualizado_em");

            entity.HasOne(e => e.Ocorrencia)
                  .WithMany()
                  .HasForeignKey(e => e.OcorrenciaId)
                  .HasConstraintName("fk_plano_ocorrencia");

            entity.HasOne(e => e.Responsavel)
                  .WithMany()
                  .HasForeignKey(e => e.ResponsavelId)
                  .HasConstraintName("fk_plano_responsavel");

            entity.HasIndex(e => new { e.OcorrenciaId, e.Situacao });
            entity.HasIndex(e => e.ResponsavelId);
            entity.HasIndex(e => e.Prazo);
        });

        // ============================================================
        // RISCO
        // ============================================================
        modelBuilder.Entity<Risco>(entity =>
        {
            entity.ToTable("risco");
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Id).HasColumnName("id");
            entity.Property(e => e.SetorId).HasColumnName("setor_id").IsRequired();
            entity.Property(e => e.CriadoPor).HasColumnName("criado_por").IsRequired();
            entity.Property(e => e.OrigemTipo).HasColumnName("origem_tipo").HasMaxLength(20).IsRequired();
            entity.Property(e => e.OrigemId).HasColumnName("origem_id");
            entity.Property(e => e.JustificativaOrigem).HasColumnName("justificativa_origem");
            entity.Property(e => e.SituacaoAtual).HasColumnName("situacao_atual").HasMaxLength(30).IsRequired().HasDefaultValue("EmIdentificacao");
            entity.Property(e => e.Perigo).HasColumnName("perigo").IsRequired();
            entity.Property(e => e.PessoasExpostas).HasColumnName("pessoas_expostas").IsRequired();
            entity.Property(e => e.Consequencias).HasColumnName("consequencias").IsRequired();
            entity.Property(e => e.Probabilidade).HasColumnName("probabilidade").HasMaxLength(20).IsRequired();
            entity.Property(e => e.Severidade).HasColumnName("severidade").HasMaxLength(20).IsRequired();
            entity.Property(e => e.Classificacao).HasColumnName("classificacao").HasMaxLength(20).IsRequired();
            entity.Property(e => e.JustificativaReabertura).HasColumnName("justificativa_reabertura");
            entity.Property(e => e.Evidencia).HasColumnName("evidencia");
            entity.Property(e => e.Comentarios).HasColumnName("comentarios");
            entity.Property(e => e.DataProximaReavaliacao).HasColumnName("data_proxima_reavaliacao");
            entity.Property(e => e.Versao).HasColumnName("versao").HasDefaultValue(1);
            entity.Property(e => e.CriadoEm).HasColumnName("criado_em");
            entity.Property(e => e.AtualizadoEm).HasColumnName("atualizado_em");

            entity.HasOne(e => e.Setor)
                  .WithMany()
                  .HasForeignKey(e => e.SetorId)
                  .HasConstraintName("fk_risco_setor");

            entity.HasOne(e => e.CriadoPorUsuario)
                  .WithMany()
                  .HasForeignKey(e => e.CriadoPor)
                  .HasConstraintName("fk_risco_criado_por");

            entity.HasIndex(e => new { e.SetorId, e.SituacaoAtual });
            entity.HasIndex(e => e.CriadoPor);
            entity.HasIndex(e => e.DataProximaReavaliacao);

            entity.ToTable(t => t.HasCheckConstraint(
                "chk_risco_origem",
                "(origem_tipo = 'Manual' AND origem_id IS NULL AND justificativa_origem IS NOT NULL) OR (origem_tipo IN ('Chamado', 'Ocorrencia') AND origem_id IS NOT NULL)"));
        });

        // ============================================================
        // MEDIDA_CONTROLE
        // ============================================================
        modelBuilder.Entity<MedidaControle>(entity =>
        {
            entity.ToTable("medida_controle");
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Id).HasColumnName("id");
            entity.Property(e => e.RiscoId).HasColumnName("risco_id").IsRequired();
            entity.Property(e => e.ResponsavelId).HasColumnName("responsavel_id").IsRequired();
            entity.Property(e => e.Descricao).HasColumnName("descricao").IsRequired();
            entity.Property(e => e.Hierarquia).HasColumnName("hierarquia").HasMaxLength(30).IsRequired();
            entity.Property(e => e.Prazo).HasColumnName("prazo").IsRequired();
            entity.Property(e => e.Prioridade).HasColumnName("prioridade").HasMaxLength(20).IsRequired();
            entity.Property(e => e.Situacao).HasColumnName("situacao").HasMaxLength(20).IsRequired().HasDefaultValue("Pendente");
            entity.Property(e => e.Evidencia).HasColumnName("evidencia");
            entity.Property(e => e.ResultadoVerificacao).HasColumnName("resultado_verificacao").HasMaxLength(30);
            entity.Property(e => e.JustificativaVerificacao).HasColumnName("justificativa_verificacao");
            entity.Property(e => e.JustificativaCancelamento).HasColumnName("justificativa_cancelamento");
            entity.Property(e => e.DataVerificacao).HasColumnName("data_verificacao");
            entity.Property(e => e.DataCancelamento).HasColumnName("data_cancelamento");
            entity.Property(e => e.Versao).HasColumnName("versao").HasDefaultValue(1);
            entity.Property(e => e.CriadoEm).HasColumnName("criado_em");
            entity.Property(e => e.AtualizadoEm).HasColumnName("atualizado_em");

            entity.HasOne(e => e.Risco)
                  .WithMany()
                  .HasForeignKey(e => e.RiscoId)
                  .HasConstraintName("fk_medida_risco");

            entity.HasOne(e => e.Responsavel)
                  .WithMany()
                  .HasForeignKey(e => e.ResponsavelId)
                  .HasConstraintName("fk_medida_responsavel");

            entity.HasIndex(e => new { e.RiscoId, e.Situacao });
            entity.HasIndex(e => e.ResponsavelId);
            entity.HasIndex(e => e.Prazo);
        });
    }
}
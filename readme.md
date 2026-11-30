# Central SST

Plataforma Integrada de Gestão de Segurança do Trabalho.

## Sobre o projeto

O Central SST é uma plataforma digital que integra processos,
organizações e informações de Segurança do Trabalho, utilizando
indicadores, análises e recursos de inteligência artificial para
apoiar a gestão e a tomada de decisão.

**Projeto Integrador acadêmico** — não representa sistema oficial,
contratado, homologado ou integrado a qualquer empresa específica.

## Fluxo principal

Trabalhador → Chamado → Avaliação do Profissional SST →
Inspeção (física ou remota) → Ocorrência → Risco → Plano de Ação.

## Stack tecnológica

| Camada | Tecnologia |
|---|---|
| Frontend | Angular + TypeScript |
| Backend | ASP.NET Core (C#) + .NET 10 LTS |
| ORM | Entity Framework Core |
| Banco de dados | MySQL 8.4 LTS |
| IA | Python + FastAPI |
| Comunicação | API REST / JSON |
| Documentação | Swagger / OpenAPI |
| Versionamento | Git + GitHub |
| Gestão de tarefas | Trello |
| Testes | xUnit |

## Estrutura do repositório
central-sst/
├── docs/ # ADRs, arquitetura, especificações
├── backend/ # API em ASP.NET Core
├── frontend/ # Aplicação Angular
├── ia/ # Serviço Python (FastAPI)
└── database/ # Scripts SQL (criação, seed)


## Documentação

- **ADRs:** `docs/adr/` (decisões arquiteturais)
- **Arquitetura:** `docs/arquitetura/` (diagramas, modelo de dados)
- **Especificações:** `docs/especificacoes/` (módulos, fluxos)

## Equipe

| Integrante | Responsabilidade |
|---|---|
| João | Arquitetura, integração, coordenação técnica |
| Daniel | Frontend, Angular, UX/UI, dashboards |
| Grazielle | Python, IA, análises |
| Ana Vital | C#, ASP.NET Core, backend/API |
| Rute | Banco de dados, modelagem, SQL |

## Licença

Projeto acadêmico — uso restrito ao contexto do Projeto Integrador.

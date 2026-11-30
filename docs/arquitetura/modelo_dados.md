# Modelo de Dados — Central SST (MVP)

## Visão geral

O MVP do Central SST utiliza **8 tabelas**:

| # | Tabela | O que representa |
|---|---|---|
| 1 | `organizacao` | Empresas (principal + parceiras) |
| 2 | `setor` | Setores (substitui unidade) |
| 3 | `usuario` | Usuários (3 perfis) |
| 4 | `chamado` | Chamados (trabalhador → profissional SST) |
| 5 | `ocorrencia` | Ocorrências (com investigação embutida) |
| 6 | `plano_acao_ocorrencia` | Ações do plano de ação da ocorrência |
| 7 | `risco` | Riscos (com avaliação embutida) |
| 8 | `medida_controle` | Medidas de controle do risco |

## Diagrama de relacionamentos
organizacao (1) ──── (N) setor
│ │
▼ ▼
usuario (1) ──── (N) chamado
│ │
│ ▼
│ ocorrencia (1) ──── (N) plano_acao_ocorrencia
│ │
│ ▼
│ risco (1) ──── (N) medida_controle
│
└─── (N) medida_controle (responsável)
└─── (N) plano_acao_ocorrencia (responsável)


## Detalhamento das tabelas

> (em construção — será preenchido na etapa de modelagem)

## Decisões relacionadas

- ADR-0029 (Modelo de dados simplificado)
- ADR-0026 (Vínculos simplificados)
- ADR-0017 (Permissões)

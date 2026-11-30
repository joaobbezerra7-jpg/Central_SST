# ADR-0000 — Adoção do formato ADR

**Status:** Aceito
**Data:** 29/11/2026
**Decisores:** João

## Contexto

O projeto Central SST precisa registrar decisões técnicas de forma
estável, rastreável e auditável (Documento Oficial, seções 12.3,
18.3 e 22). Inicialmente foi proposta a nomenclatura "RDT —
Registro de Decisões Técnicas". Durante a estruturação do Módulo
de Riscos, identificou-se que o conteúdo já seguia, na prática, o
padrão ADR (Architecture Decision Record).

## Decisão

Adotar ADR como formato oficial de registro de decisões técnicas
do projeto, a partir da data desta aprovação.

- Nomenclatura: `ADR-NNNN — Título`
- Numeração sequencial a partir de 0000.
- Um ADR por decisão.
- ADR aceito é imutável: alterações geram novo ADR que substitui
  o anterior (campo "Substituído por ADR-XXXX").
- Local atual: Trello (lista "ADRs — Decisões de Arquitetura").
- Local futuro: repositório GitHub, pasta `/docs/adr`, em Markdown,
  no padrão `NNNN-titulo.md`.

## Alternativas consideradas

- Manter "RDT" — descartado: menos aderente ao padrão de mercado.
- ADR apenas no GitHub desde já — descartado: cria atrito
  desnecessário no momento.
- ADR no Trello agora + migração futura — **adotado**.

## Consequências

**Positivas:**
- Alinhamento com prática consolidada de mercado.
- Migração suave para GitHub.
- Rastreabilidade e imutabilidade formalizadas.

**Negativas / custos:**
- Necessidade de reemitir os cartões anteriores como ADRs.
- Disciplina de numeração e status a manter.

**Técnicas:**
- Nenhum impacto em código, banco ou API. Impacto apenas
  documental/organizacional.

## Referências

- Documento Oficial v1.1, seções 12.3, 18.3, 22.
- ADR-0001 a ADR-0029 (Módulos e decisões transversais).

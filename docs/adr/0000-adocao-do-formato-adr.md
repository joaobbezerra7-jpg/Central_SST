ADR-0000 — Adoção do formato ADR

Status: Aceito
Data: 22/11/2026
Decisores: João

──────────────────────────────
CONTEXTO
──────────────────────────────
O projeto Central SST precisa registrar decisões técnicas de forma
estável, rastreável e auditável (Documento Oficial, seções 12.3,
18.3 e 22). Inicialmente foi proposta a nomenclatura "RDT —
Registro de Decisões Técnicas". Durante a estruturação do Módulo
de Riscos, identificou-se que o conteúdo já seguia, na prática, o
padrão ADR (Architecture Decision Record).

──────────────────────────────
DECISÃO
──────────────────────────────
Adotar ADR como formato oficial de registro de decisões técnicas
do projeto, a partir da data desta aprovação.

• Nomenclatura: ADR-NNNN — Título
• Numeração sequencial a partir de 0000.
• Um ADR por decisão.
• ADR aceito é imutável: alterações geram novo ADR que substitui
o anterior (campo "Substituído por ADR-XXXX").
• Local atual: Trello (lista "ADRs — Decisões de Arquitetura").
• Local futuro: repositório GitHub, pasta /docs/adr, em Markdown,
no padrão NNNN-titulo.md.

──────────────────────────────
ALTERNATIVAS CONSIDERADAS
──────────────────────────────

Manter "RDT" — descartado: menos aderente ao padrão de mercado,
dificulta migração futura para GitHub.

ADR apenas no GitHub desde já — descartado: cria atrito
desnecessário no momento; equipe prefere Trello no dia a dia.

ADR no Trello agora + migração futura — ADOTADO.

──────────────────────────────
CONSEQUÊNCIAS
──────────────────────────────
Positivas:
• Alinhamento com prática consolidada de mercado.
• Migração suave para GitHub (conteúdo já pronto).
• Rastreabilidade e imutabilidade formalizadas.

Negativas / custos:
• Necessidade de reemitir os 6 cartões anteriores como ADR-0001
a ADR-0006 (feito no mesmo dia).
• Disciplina de numeração e status a manter.

Técnicas:
• Nenhum impacto em código, banco ou API. Impacto apenas
documental/organizacional.

──────────────────────────────
REFERÊNCIAS
──────────────────────────────
• Documento Oficial v1.1, seções 12.3, 18.3, 22.
• ADR-0001 a ADR-0006 (Módulo de Riscos).

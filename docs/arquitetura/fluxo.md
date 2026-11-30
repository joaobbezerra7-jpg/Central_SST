# Fluxo do Sistema — Central SST (MVP)

## Fluxo principal

Trabalhador → Chamado → Avaliação do Profissional SST →
Inspeção (física ou remota) → Ocorrência → Risco → Plano de Ação


## Etapas

### 1. Chamado
- Trabalhador abre chamado (tipo, urgência, local, descrição,
  evidência).
- Chamado nasce em `Aberto`.

### 2. Avaliação do Chamado
- Profissional SST analisa o chamado.
- Decide: resolução online ou inspeção física.
- Se online: chamado vai para `Resolvido` (pode criar ocorrência).
- Se inspeção: chamado vai para `AguardandoInspecao`.

### 3. Inspeção Física (se aplicável)
- Profissional SST vai ao local, inspeciona, registra achados.
- Chamado vai para `EmInspecao` → `Concluída`.
- Pode criar ocorrência.

### 4. Ocorrência
- Resultado da avaliação/inspeção (ou manual).
- Profissional SST investiga, define plano de ação, encerra.

### 5. Risco
- Criado a partir da ocorrência (ou manual).
- Profissional SST avalia, define medidas de controle.

### 6. Plano de Ação (Medida de Controle)
- Criado para cada risco.
- Acompanhado pelo profissional SST.
- Verificação de eficácia move o risco para `Controlado`.

## Decisões relacionadas

- ADR-0015 (Reformulação do fluxo)
- ADR-0018 (Máquina de estados do chamado)
- ADR-0020 (Máquina de estados da ocorrência)
- ADR-0001 (Máquina de estados do risco)

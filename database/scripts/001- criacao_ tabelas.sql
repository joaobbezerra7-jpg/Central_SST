CREATE DATABASE central_sst;

USE central_sst;

-- =========================================
-- 1. TABELA: ORGANIZACAO
-- =========================================

CREATE TABLE organizacao (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(200) NOT NULL,
    tipo ENUM('Principal', 'Parceira') NOT NULL,
    cnpj VARCHAR(18) NOT NULL UNIQUE,
    ativo BOOLEAN DEFAULT TRUE,
    criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
    atualizado_em DATETIME DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;


-- =========================================
-- 2. TABELA: SETOR
-- =========================================

CREATE TABLE setor (
    id INT AUTO_INCREMENT PRIMARY KEY,
    organizacao_id INT NOT NULL,
    nome VARCHAR(100) NOT NULL,
    ativo BOOLEAN DEFAULT TRUE,
    criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
    atualizado_em DATETIME DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_setor_organizacao
        FOREIGN KEY (organizacao_id)
        REFERENCES organizacao(id),

    CONSTRAINT uk_setor_organizacao_nome
        UNIQUE (organizacao_id, nome)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;


-- =========================================
-- 3. TABELA: USUARIO
-- =========================================

CREATE TABLE usuario (
    id INT AUTO_INCREMENT PRIMARY KEY,
    organizacao_id INT NOT NULL,
    setor_id INT NULL,
    nome VARCHAR(200) NOT NULL,
    email VARCHAR(200) NOT NULL UNIQUE,
    senha_hash VARCHAR(255) NOT NULL,
    tipo ENUM('Interno', 'Externo') NOT NULL,
    perfil ENUM(
        'Administrador',
        'ProfissionalSST',
        'Trabalhador'
    ) NOT NULL,
    ativo BOOLEAN DEFAULT TRUE,
    descricao TEXT NULL,
    registro_profissional VARCHAR(100) NULL,
    especialidade VARCHAR(200) NULL,
    cargo VARCHAR(150) NULL,
    data_admissao DATE NULL,
    criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
    atualizado_em DATETIME DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_usuario_organizacao
        FOREIGN KEY (organizacao_id)
        REFERENCES organizacao(id),

    CONSTRAINT fk_usuario_setor
        FOREIGN KEY (setor_id)
        REFERENCES setor(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;


-- =========================================
-- 4. TABELA: CHAMADO
-- =========================================

CREATE TABLE chamado (
    id INT AUTO_INCREMENT PRIMARY KEY,
    organizacao_id INT NOT NULL,
    setor_id INT NOT NULL,
    trabalhador_id INT NOT NULL,
    profissional_sst_id INT NULL,

    local VARCHAR(200) NOT NULL,
    descricao TEXT NOT NULL,

    tipo ENUM(
        'Momento',
        'Protocolo_Programado',
        'Protocolo_Nao_Programado'
    ) NOT NULL,

    urgencia ENUM(
        'Baixa', 'Media', 'Alta', 'Critica'
    ) NOT NULL,

    situacao_atual ENUM(
        'Aberto',
        'EmAvaliacao',
        'AguardandoInspecao',
        'EmInspecao',
        'Resolvido',
        'ConvertidoEmOcorrencia',
        'Cancelado'
    ) NOT NULL DEFAULT 'Aberto',

    decisao ENUM(
        'InspecaoFisica',
        'AnaliseRemota'
    ) NULL,

    justificativa_avaliacao TEXT NULL,
    evidencia TEXT NULL,
    comentarios TEXT NULL,

    data_abertura DATETIME NOT NULL,
    data_avaliacao DATETIME NULL,
    data_resolucao DATETIME NULL,
    data_encerramento DATETIME NULL,

    versao INT NOT NULL DEFAULT 1,
    criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
    atualizado_em DATETIME DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_chamado_organizacao
        FOREIGN KEY (organizacao_id)
        REFERENCES organizacao(id),

    CONSTRAINT fk_chamado_setor
        FOREIGN KEY (setor_id)
        REFERENCES setor(id),

    CONSTRAINT fk_chamado_trabalhador
        FOREIGN KEY (trabalhador_id)
        REFERENCES usuario(id),

    CONSTRAINT fk_chamado_profissional
        FOREIGN KEY (profissional_sst_id)
        REFERENCES usuario(id),

    INDEX idx_chamado_org_situacao
        (organizacao_id, situacao_atual),

    INDEX idx_chamado_trabalhador (trabalhador_id),
    INDEX idx_chamado_profissional (profissional_sst_id),
    INDEX idx_chamado_data_abertura (data_abertura)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;


-- =========================================
-- 5. TABELA: OCORRENCIA
-- =========================================

CREATE TABLE ocorrencia (
    id INT AUTO_INCREMENT PRIMARY KEY,
    chamado_id INT NULL,
    organizacao_id INT NOT NULL,
    setor_id INT NOT NULL,
    trabalhador_id INT NOT NULL,
    profissional_sst_id INT NULL,

    origem_tipo ENUM('Chamado', 'Manual') NOT NULL,
    justificativa_origem TEXT NULL,

    tipo ENUM(
        'Acidente',
        'Incidente',
        'QuaseAcidente',
        'CondicaoInsegura',
        'AtoInseguro'
    ) NOT NULL,

    gravidade_real ENUM(
        'Baixa', 'Media', 'Alta', 'Critica'
    ) NOT NULL,

    gravidade_potencial ENUM(
        'Baixa', 'Media', 'Alta', 'Critica'
    ) NOT NULL,

    descricao TEXT NOT NULL,

    situacao_atual ENUM(
        'Comunicada',
        'EmTriagem',
        'EmInvestigacao',
        'Encerrada',
        'Reaberta'
    ) NOT NULL DEFAULT 'Comunicada',

    conclusoes TEXT NULL,
    justificativa_reabertura TEXT NULL,
    evidencia TEXT NULL,
    comentarios TEXT NULL,

    data_comunicacao DATETIME NOT NULL,
    data_inicio_investigacao DATETIME NULL,
    data_encerramento DATETIME NULL,

    versao INT NOT NULL DEFAULT 1,
    criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
    atualizado_em DATETIME DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_ocorrencia_chamado
        FOREIGN KEY (chamado_id)
        REFERENCES chamado(id),

    CONSTRAINT fk_ocorrencia_organizacao
        FOREIGN KEY (organizacao_id)
        REFERENCES organizacao(id),

    CONSTRAINT fk_ocorrencia_setor
        FOREIGN KEY (setor_id)
        REFERENCES setor(id),

    CONSTRAINT fk_ocorrencia_trabalhador
        FOREIGN KEY (trabalhador_id)
        REFERENCES usuario(id),

    CONSTRAINT fk_ocorrencia_profissional
        FOREIGN KEY (profissional_sst_id)
        REFERENCES usuario(id),

    CONSTRAINT chk_ocorrencia_origem
        CHECK (
            origem_tipo = 'Manual'
            OR chamado_id IS NOT NULL
        ),

    INDEX idx_ocorrencia_org_situacao
        (organizacao_id, situacao_atual),

    INDEX idx_ocorrencia_trabalhador (trabalhador_id),
    INDEX idx_ocorrencia_profissional (profissional_sst_id),
    INDEX idx_ocorrencia_data_comunicacao (data_comunicacao)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;


-- =========================================
-- 6. TABELA: PLANO_ACAO_OCORRENCIA
-- =========================================

CREATE TABLE plano_acao_ocorrencia (
    id INT AUTO_INCREMENT PRIMARY KEY,
    ocorrencia_id INT NOT NULL,
    responsavel_id INT NOT NULL,

    descricao TEXT NOT NULL,
    prazo DATE NOT NULL,

    prioridade ENUM(
        'Baixa', 'Media', 'Alta', 'Critica'
    ) NOT NULL,

    situacao ENUM(
        'Pendente',
        'EmAndamento',
        'Concluida',
        'Cancelada'
    ) NOT NULL DEFAULT 'Pendente',

    evidencia TEXT NULL,
    resultado TEXT NULL,

    criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
    atualizado_em DATETIME DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_plano_ocorrencia
        FOREIGN KEY (ocorrencia_id)
        REFERENCES ocorrencia(id),

    CONSTRAINT fk_plano_responsavel
        FOREIGN KEY (responsavel_id)
        REFERENCES usuario(id),

    INDEX idx_plano_ocorrencia_situacao
        (ocorrencia_id, situacao),

    INDEX idx_plano_responsavel (responsavel_id),
    INDEX idx_plano_prazo (prazo)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;


-- =========================================
-- 7. TABELA: RISCO
-- =========================================

CREATE TABLE risco (
    id INT AUTO_INCREMENT PRIMARY KEY,
    organizacao_id INT NOT NULL,
    setor_id INT NOT NULL,
    criado_por INT NOT NULL,

    origem_tipo ENUM(
        'Chamado',
        'Ocorrencia',
        'Manual'
    ) NOT NULL,

    origem_id INT NULL,
    justificativa_origem TEXT NULL,

    situacao_atual ENUM(
        'EmIdentificacao',
        'EmAvaliacao',
        'Ativo',
        'EmTratamento',
        'Controlado',
        'ReavaliacaoNecessaria',
        'Inativado',
        'Encerrado'
    ) NOT NULL DEFAULT 'EmIdentificacao',

    perigo TEXT NOT NULL,
    pessoas_expostas TEXT NOT NULL,
    consequencias TEXT NOT NULL,

    probabilidade ENUM(
        'Baixa', 'Media', 'Alta', 'Critica'
    ) NOT NULL,

    severidade ENUM(
        'Baixa', 'Media', 'Alta', 'Critica'
    ) NOT NULL,

    classificacao ENUM(
        'Baixa', 'Media', 'Alta', 'Critica'
    ) NOT NULL,

    justificativa_reabertura TEXT NULL,
    evidencia TEXT NULL,
    comentarios TEXT NULL,

    data_proxima_reavaliacao DATE NULL,

    versao INT NOT NULL DEFAULT 1,
    criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
    atualizado_em DATETIME DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_risco_organizacao
        FOREIGN KEY (organizacao_id)
        REFERENCES organizacao(id),

    CONSTRAINT fk_risco_setor
        FOREIGN KEY (setor_id)
        REFERENCES setor(id),

    CONSTRAINT fk_risco_criado_por
        FOREIGN KEY (criado_por)
        REFERENCES usuario(id),

    CONSTRAINT chk_risco_origem
        CHECK (
            (origem_tipo = 'Manual'
                AND origem_id IS NULL
                AND justificativa_origem IS NOT NULL)
            OR
            (origem_tipo IN ('Chamado', 'Ocorrencia')
                AND origem_id IS NOT NULL)
        ),

    INDEX idx_risco_org_situacao
        (organizacao_id, situacao_atual),

    INDEX idx_risco_setor (setor_id),
    INDEX idx_risco_criado_por (criado_por),
    INDEX idx_risco_reavaliacao (data_proxima_reavaliacao)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;


-- =========================================
-- 8. TABELA: MEDIDA_CONTROLE
-- =========================================

CREATE TABLE medida_controle (
    id INT AUTO_INCREMENT PRIMARY KEY,
    risco_id INT NOT NULL,
    responsavel_id INT NOT NULL,

    descricao TEXT NOT NULL,

    hierarquia ENUM(
        'Eliminacao',
        'Substituicao',
        'Engenharia',
        'Administrativa',
        'EPI'
    ) NOT NULL,

    prazo DATE NOT NULL,

    prioridade ENUM(
        'Baixa', 'Media', 'Alta', 'Critica'
    ) NOT NULL,

    situacao ENUM(
        'Pendente',
        'EmAndamento',
        'Concluida',
        'Verificada',
        'Cancelada'
    ) NOT NULL DEFAULT 'Pendente',

    evidencia TEXT NULL,

    resultado_verificacao ENUM(
        'Adequada',
        'ParcialmenteAdequada',
        'Inadequada'
    ) NULL,

    justificativa_verificacao TEXT NULL,
    justificativa_cancelamento TEXT NULL,

    data_verificacao DATETIME NULL,
    data_cancelamento DATETIME NULL,

    versao INT NOT NULL DEFAULT 1,
    criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
    atualizado_em DATETIME DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_medida_risco
        FOREIGN KEY (risco_id)
        REFERENCES risco(id),

    CONSTRAINT fk_medida_responsavel
        FOREIGN KEY (responsavel_id)
        REFERENCES usuario(id),

    INDEX idx_medida_risco_situacao
        (risco_id, situacao),

    INDEX idx_medida_responsavel (responsavel_id),
    INDEX idx_medida_prazo (prazo)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;


-- =========================================
-- FIM DA CRIACAO DAS 8 TABELAS
-- =========================================


-- ============================================================
-- CENTRAL SST — Script de criação do banco (MVP)
-- Alinhado ao DER revisado (8 tabelas)
-- Data: 14/12/2026
-- ============================================================

SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0;
SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0;
SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION';

-- ============================================================
-- SCHEMA
-- ============================================================
CREATE SCHEMA IF NOT EXISTS `central_sst` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
USE `central_sst`;

-- ============================================================
-- 1. ORGANIZACAO
-- ============================================================
CREATE TABLE IF NOT EXISTS `organizacao` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `nome` VARCHAR(200) NOT NULL,
  `tipo` ENUM('Principal', 'Parceira') NOT NULL,
  `cnpj` VARCHAR(18) NOT NULL,
  `ativo` TINYINT(1) NULL DEFAULT 1,
  `criado_em` DATETIME NULL DEFAULT CURRENT_TIMESTAMP,
  `atualizado_em` DATETIME NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE INDEX `cnpj` (`cnpj` ASC)
) ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;

-- ============================================================
-- 2. SETOR
-- ============================================================
CREATE TABLE IF NOT EXISTS `setor` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `id_organizacao` INT NOT NULL,
  `nome` VARCHAR(100) NOT NULL,
  `ativo` TINYINT(1) NULL DEFAULT 1,
  `criado_em` DATETIME NULL DEFAULT CURRENT_TIMESTAMP,
  `atualizado_em` DATETIME NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE INDEX `uk_setor_organizacao_nome` (`id_organizacao` ASC, `nome` ASC),
  INDEX `fk_setor_organizacao_idx` (`id_organizacao` ASC),
  CONSTRAINT `fk_setor_organizacao`
    FOREIGN KEY (`id_organizacao`)
    REFERENCES `organizacao` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION
) ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;

-- ============================================================
-- 3. USUARIO
-- ============================================================
CREATE TABLE IF NOT EXISTS `usuario` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `id_setor` INT NOT NULL,
  `nome` VARCHAR(200) NOT NULL,
  `email` VARCHAR(200) NOT NULL,
  `senha_hash` VARCHAR(255) NOT NULL,
  `tipo` ENUM('Interno', 'Externo') NOT NULL,
  `perfil` ENUM('Administrador', 'ProfissionalSST', 'Trabalhador') NOT NULL,
  `ativo` TINYINT(1) NULL DEFAULT 1,
  `descricao` TEXT NULL DEFAULT NULL,
  `registro_profissional` VARCHAR(100) NULL DEFAULT NULL,
  `especialidade` VARCHAR(200) NULL DEFAULT NULL,
  `cargo` VARCHAR(150) NULL DEFAULT NULL,
  `data_admissao` DATE NULL DEFAULT NULL,
  `criado_em` DATETIME NULL DEFAULT CURRENT_TIMESTAMP,
  `atualizado_em` DATETIME NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE INDEX `email` (`email` ASC),
  INDEX `fk_usuario_setor_idx` (`id_setor` ASC),
  INDEX `idx_usuario_perfil` (`perfil` ASC),
  CONSTRAINT `fk_usuario_setor`
    FOREIGN KEY (`id_setor`)
    REFERENCES `setor` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION
) ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;

-- ============================================================
-- 4. CHAMADO
-- ============================================================
CREATE TABLE IF NOT EXISTS `chamado` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `id_usuario` INT NOT NULL,
  `id_setor` INT NOT NULL,
  `id_profissional_sst` INT NULL DEFAULT NULL,
  `local` VARCHAR(200) NOT NULL,
  `descricao` TEXT NOT NULL,
  `tipo` ENUM('Momento', 'Protocolo_Programado', 'Protocolo_Nao_Programado') NOT NULL,
  `urgencia` ENUM('Baixa', 'Media', 'Alta', 'Critica') NOT NULL,
  `situacao_atual` ENUM('Aberto', 'EmAvaliacao', 'AguardandoInspecao', 'EmInspecao', 'Resolvido', 'ConvertidoEmOcorrencia', 'Cancelado') NOT NULL DEFAULT 'Aberto',
  `decisao` ENUM('InspecaoFisica', 'AnaliseRemota') NULL DEFAULT NULL,
  `justificativa_avaliacao` TEXT NULL DEFAULT NULL,
  `evidencia` TEXT NULL DEFAULT NULL,
  `comentarios` TEXT NULL DEFAULT NULL,
  `data_abertura` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `data_avaliacao` DATETIME NULL DEFAULT NULL,
  `data_resolucao` DATETIME NULL DEFAULT NULL,
  `data_encerramento` DATETIME NULL DEFAULT NULL,
  `versao` INT NOT NULL DEFAULT 1,
  `criado_em` DATETIME NULL DEFAULT CURRENT_TIMESTAMP,
  `atualizado_em` DATETIME NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_chamado_setor_situacao` (`id_setor` ASC, `situacao_atual` ASC),
  INDEX `idx_chamado_usuario` (`id_usuario` ASC),
  INDEX `idx_chamado_profissional` (`id_profissional_sst` ASC),
  INDEX `idx_chamado_data_abertura` (`data_abertura` ASC),
  CONSTRAINT `fk_chamado_usuario`
    FOREIGN KEY (`id_usuario`)
    REFERENCES `usuario` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_chamado_setor`
    FOREIGN KEY (`id_setor`)
    REFERENCES `setor` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_chamado_profissional`
    FOREIGN KEY (`id_profissional_sst`)
    REFERENCES `usuario` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION
) ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;

-- ============================================================
-- 5. OCORRENCIA
-- ============================================================
CREATE TABLE IF NOT EXISTS `ocorrencia` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `id_chamado` INT NULL DEFAULT NULL,
  `id_trabalhador` INT NOT NULL,
  `id_profissional_sst` INT NULL DEFAULT NULL,
  `id_setor` INT NOT NULL,
  `origem_tipo` ENUM('Chamado', 'Manual') NOT NULL,
  `justificativa_origem` TEXT NULL DEFAULT NULL,
  `tipo` ENUM('Acidente', 'Incidente', 'QuaseAcidente', 'CondicaoInsegura', 'AtoInseguro') NOT NULL,
  `gravidade_real` ENUM('Baixa', 'Media', 'Alta', 'Critica') NOT NULL,
  `gravidade_potencial` ENUM('Baixa', 'Media', 'Alta', 'Critica') NOT NULL,
  `descricao` TEXT NOT NULL,
  `situacao_atual` ENUM('Comunicada', 'EmTriagem', 'EmInvestigacao', 'Encerrada', 'Reaberta') NOT NULL DEFAULT 'Comunicada',
  `conclusoes` TEXT NULL DEFAULT NULL,
  `justificativa_reabertura` TEXT NULL DEFAULT NULL,
  `evidencia` TEXT NULL DEFAULT NULL,
  `comentarios` TEXT NULL DEFAULT NULL,
  `data_comunicacao` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `data_inicio_investigacao` DATETIME NULL DEFAULT NULL,
  `data_encerramento` DATETIME NULL DEFAULT NULL,
  `versao` INT NOT NULL DEFAULT 1,
  `criado_em` DATETIME NULL DEFAULT CURRENT_TIMESTAMP,
  `atualizado_em` DATETIME NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_ocorrencia_setor_situacao` (`id_setor` ASC, `situacao_atual` ASC),
  INDEX `idx_ocorrencia_trabalhador` (`id_trabalhador` ASC),
  INDEX `idx_ocorrencia_profissional` (`id_profissional_sst` ASC),
  INDEX `idx_ocorrencia_chamado` (`id_chamado` ASC),
  INDEX `idx_ocorrencia_data_comunicacao` (`data_comunicacao` ASC),
  CONSTRAINT `fk_ocorrencia_chamado`
    FOREIGN KEY (`id_chamado`)
    REFERENCES `chamado` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_ocorrencia_trabalhador`
    FOREIGN KEY (`id_trabalhador`)
    REFERENCES `usuario` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_ocorrencia_profissional`
    FOREIGN KEY (`id_profissional_sst`)
    REFERENCES `usuario` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_ocorrencia_setor`
    FOREIGN KEY (`id_setor`)
    REFERENCES `setor` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `chk_ocorrencia_origem`
    CHECK (`origem_tipo` = 'Manual' OR `id_chamado` IS NOT NULL)
) ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;

-- ============================================================
-- 6. PLANO_ACAO_OCORRENCIA
-- ============================================================
CREATE TABLE IF NOT EXISTS `plano_acao_ocorrencia` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `id_ocorrencia` INT NOT NULL,
  `id_responsavel` INT NOT NULL,
  `descricao` TEXT NOT NULL,
  `prazo` DATE NOT NULL,
  `prioridade` ENUM('Baixa', 'Media', 'Alta', 'Critica') NOT NULL,
  `situacao` ENUM('Pendente', 'EmAndamento', 'Concluida', 'Cancelada') NOT NULL DEFAULT 'Pendente',
  `evidencia` TEXT NULL DEFAULT NULL,
  `resultado` TEXT NULL DEFAULT NULL,
  `criado_em` DATETIME NULL DEFAULT CURRENT_TIMESTAMP,
  `atualizado_em` DATETIME NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_plano_ocorrencia_situacao` (`id_ocorrencia` ASC, `situacao` ASC),
  INDEX `idx_plano_responsavel` (`id_responsavel` ASC),
  INDEX `idx_plano_prazo` (`prazo` ASC),
  CONSTRAINT `fk_plano_ocorrencia`
    FOREIGN KEY (`id_ocorrencia`)
    REFERENCES `ocorrencia` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_plano_responsavel`
    FOREIGN KEY (`id_responsavel`)
    REFERENCES `usuario` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION
) ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;

-- ============================================================
-- 7. RISCO
-- ============================================================
CREATE TABLE IF NOT EXISTS `risco` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `id_setor` INT NOT NULL,
  `id_criado_por` INT NOT NULL,
  `origem_tipo` ENUM('Chamado', 'Ocorrencia', 'Manual') NOT NULL,
  `origem_id` INT NULL DEFAULT NULL,
  `justificativa_origem` TEXT NULL DEFAULT NULL,
  `situacao_atual` ENUM('EmIdentificacao', 'EmAvaliacao', 'Ativo', 'EmTratamento', 'Controlado', 'ReavaliacaoNecessaria', 'Inativado', 'Encerrado') NOT NULL DEFAULT 'EmIdentificacao',
  `perigo` TEXT NOT NULL,
  `pessoas_expostas` TEXT NOT NULL,
  `consequencias` TEXT NOT NULL,
  `probabilidade` ENUM('Baixa', 'Media', 'Alta', 'Critica') NOT NULL,
  `severidade` ENUM('Baixa', 'Media', 'Alta', 'Critica') NOT NULL,
  `classificacao` ENUM('Baixa', 'Media', 'Alta', 'Critica') NOT NULL,
  `justificativa_reabertura` TEXT NULL DEFAULT NULL,
  `evidencia` TEXT NULL DEFAULT NULL,
  `comentarios` TEXT NULL DEFAULT NULL,
  `data_proxima_reavaliacao` DATE NULL DEFAULT NULL,
  `versao` INT NOT NULL DEFAULT 1,
  `criado_em` DATETIME NULL DEFAULT CURRENT_TIMESTAMP,
  `atualizado_em` DATETIME NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_risco_setor_situacao` (`id_setor` ASC, `situacao_atual` ASC),
  INDEX `idx_risco_origem` (`origem_tipo` ASC, `origem_id` ASC),
  INDEX `idx_risco_reavaliacao` (`data_proxima_reavaliacao` ASC),
  INDEX `idx_risco_criado_por` (`id_criado_por` ASC),
  CONSTRAINT `fk_risco_setor`
    FOREIGN KEY (`id_setor`)
    REFERENCES `setor` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_risco_criado_por`
    FOREIGN KEY (`id_criado_por`)
    REFERENCES `usuario` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `chk_risco_origem`
    CHECK (`origem_tipo` = 'Manual' OR `origem_id` IS NOT NULL)
) ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;

-- ============================================================
-- 8. MEDIDA_CONTROLE
-- ============================================================
CREATE TABLE IF NOT EXISTS `medida_controle` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `id_risco` INT NOT NULL,
  `id_responsavel` INT NOT NULL,
  `descricao` TEXT NOT NULL,
  `hierarquia` ENUM('Eliminacao', 'Substituicao', 'Engenharia', 'Administrativa', 'EPI') NOT NULL,
  `prazo` DATE NOT NULL,
  `prioridade` ENUM('Baixa', 'Media', 'Alta', 'Critica') NOT NULL,
  `situacao` ENUM('Pendente', 'EmAndamento', 'Concluida', 'Verificada', 'Cancelada') NOT NULL DEFAULT 'Pendente',
  `evidencia` TEXT NULL DEFAULT NULL,
  `resultado_verificacao` ENUM('Adequada', 'ParcialmenteAdequada', 'Inadequada') NULL DEFAULT NULL,
  `justificativa_verificacao` TEXT NULL DEFAULT NULL,
  `justificativa_cancelamento` TEXT NULL DEFAULT NULL,
  `data_verificacao` DATETIME NULL DEFAULT NULL,
  `data_cancelamento` DATETIME NULL DEFAULT NULL,
  `versao` INT NOT NULL DEFAULT 1,
  `criado_em` DATETIME NULL DEFAULT CURRENT_TIMESTAMP,
  `atualizado_em` DATETIME NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_medida_risco_situacao` (`id_risco` ASC, `situacao` ASC),
  INDEX `idx_medida_responsavel` (`id_responsavel` ASC),
  INDEX `idx_medida_prazo` (`prazo` ASC),
  CONSTRAINT `fk_medida_risco`
    FOREIGN KEY (`id_risco`)
    REFERENCES `risco` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_medida_responsavel`
    FOREIGN KEY (`id_responsavel`)
    REFERENCES `usuario` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION
) ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;

-- ============================================================
-- FIM DO SCRIPT
-- ============================================================
SET SQL_MODE=@OLD_SQL_MODE;
SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS;
SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS;
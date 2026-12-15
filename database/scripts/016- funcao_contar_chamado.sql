
-- ============================================================
-- CENTRAL SST - Função para contar chamados por situação
-- ============================================================

DELIMITER //

CREATE FUNCTION contar_chamados_por_situacao(
    p_situacao VARCHAR(30)
)
RETURNS INT
READS SQL DATA
BEGIN
    DECLARE total INT DEFAULT 0;

    SELECT COUNT(*)
    INTO total
    FROM chamado
    WHERE situacao_atual = p_situacao;

    RETURN total;
END //

DELIMITER ;

-- Teste da função
SELECT contar_chamados_por_situacao('Aberto');

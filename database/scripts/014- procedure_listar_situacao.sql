
-- ============================================================
-- CENTRAL SST - Procedure para listar chamados por situação
-- ============================================================

DELIMITER //

CREATE PROCEDURE listar_chamados_por_situacao(
    IN p_situacao VARCHAR(30)
)
BEGIN
    SELECT *
    FROM chamado
    WHERE situacao_atual = p_situacao;
END //

DELIMITER ;

-- Teste da procedure
CALL listar_chamados_por_situacao('Aberto');

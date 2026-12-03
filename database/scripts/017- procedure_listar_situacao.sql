/*listar chamados de uma situação específica.*/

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

CALL listar_chamados_por_situacao('Aberto');
DELIMITER //

CREATE FUNCTION contar_chamados_por_situacao(
    p_situacao VARCHAR(30)
)
RETURNS INT
DETERMINISTIC
BEGIN
    DECLARE total INT;

    SELECT COUNT(*)
    INTO total
    FROM chamado
    WHERE situacao_atual = p_situacao;

    RETURN total;
END //

DELIMITER ;

SELECT contar_chamados_por_situacao('Aberto');
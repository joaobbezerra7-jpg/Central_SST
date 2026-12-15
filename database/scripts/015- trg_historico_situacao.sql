/*Histórico de alterações*/

DELIMITER //

CREATE TRIGGER trg_historico_situacao_chamado
AFTER UPDATE ON chamado
FOR EACH ROW
BEGIN
    IF OLD.situacao_atual <> NEW.situacao_atual THEN
        INSERT INTO historico_chamado (
            chamado_id,
            situacao_anterior,
            situacao_nova
        )
        VALUES (
            OLD.id,
            OLD.situacao_atual,
            NEW.situacao_atual
        );
    END IF;
END //

DELIMITER ;



SELECT id, situacao_atual
FROM chamado
WHERE id = 1;

SELECT *
FROM historico_chamado;

SHOW COLUMNS FROM chamado LIKE 'situacao_atual';

UPDATE chamado
SET situacao_atual = 'EmAvaliacao'
WHERE id = 1;
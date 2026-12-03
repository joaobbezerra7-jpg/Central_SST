CREATE INDEX idx_chamado_situacao
ON chamado (situacao_atual);

SHOW INDEX FROM chamado;
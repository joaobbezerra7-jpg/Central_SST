SELECT * FROM chamado;

INSERT INTO chamado (
    organizacao_id,
    setor_id,
    trabalhador_id,
    profissional_sst_id,
    local,
    descricao,
    tipo,
    urgencia,
    data_abertura
)
VALUES (
    1,
    1,
    2,
    3,
    'Area administrativa',
    'Relato de um problema na instalacao eletrica.',
    'Momento',
    'Alta',
    NOW()
);

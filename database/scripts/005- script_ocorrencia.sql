select*from ocorrencia;

INSERT INTO ocorrencia (
    chamado_id,
    organizacao_id,
    setor_id,
    trabalhador_id,
    profissional_sst_id,
    origem_tipo,
    tipo,
    gravidade_real,
    gravidade_potencial,
    descricao,
    data_comunicacao
)
VALUES (
    1,
    1,
    1,
    2,
    3,
    'Chamado',
    'CondicaoInsegura',
    'Media',
    'Alta',
    'Foi identificada uma condicao insegura na instalacao eletrica.',
    NOW()
);

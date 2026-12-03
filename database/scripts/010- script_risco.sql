select*from risco;

INSERT INTO risco (
    organizacao_id,
    setor_id,
    criado_por,
    origem_tipo,
    origem_id,
    perigo,
    pessoas_expostas,
    consequencias,
    probabilidade,
    severidade,
    classificacao
)
VALUES (
    1,
    1,
    3,
    'Ocorrencia',
    1,
    'Instalacao eletrica com possivel falha.',
    'Trabalhadores da area administrativa.',
    'Choque eletrico ou queimaduras.',
    'Media',
    'Alta',
    'Alta'
);
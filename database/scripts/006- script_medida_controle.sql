select*from medida_controle;

INSERT INTO medida_controle (
    risco_id,
    responsavel_id,
    descricao,
    hierarquia,
    prazo,
    prioridade
)
VALUES (
    1,
    3,
    'Solicitar avaliacao tecnica da instalacao eletrica.',
    'Engenharia',
    '2026-12-15',
    'Alta'
);
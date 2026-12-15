CREATE VIEW vw_chamados_detalhados AS

SELECT
    chamado.id AS id_chamado,
    organizacao.nome AS organizacao,
    setor.nome AS setor,
    trabalhador.nome AS trabalhador,
    profissional.nome AS profissional_sst,
    chamado.descricao,
    chamado.urgencia,
    chamado.situacao_atual

FROM chamado

INNER JOIN organizacao
    ON chamado.organizacao_id = organizacao.id

INNER JOIN setor
    ON chamado.setor_id = setor.id

INNER JOIN usuario AS trabalhador
    ON chamado.trabalhador_id = trabalhador.id

LEFT JOIN usuario AS profissional
    ON chamado.profissional_sst_id = profissional.id;
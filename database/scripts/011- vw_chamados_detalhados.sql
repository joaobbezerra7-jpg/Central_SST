
CREATE OR REPLACE VIEW vw_chamados_detalhados AS

SELECT
    chamado.id AS id_chamado,
    organizacao.nome AS organizacao,
    setor.nome AS setor,
    trabalhador.nome AS usuario,
    profissional.nome AS profissional_sst,
    chamado.descricao,
    chamado.urgencia,
    chamado.situacao_atual

FROM chamado

INNER JOIN setor
    ON chamado.id_setor = setor.id

INNER JOIN organizacao
    ON setor.id_organizacao = organizacao.id

INNER JOIN usuario AS trabalhador
    ON chamado.id_usuario = trabalhador.id

LEFT JOIN usuario AS profissional
    ON chamado.id_profissional_sst = profissional.id;

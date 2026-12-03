SELECT
    chamado.id,
    organizacao.nome AS organizacao,
    setor.nome AS setor,
    trabalhador.nome AS trabalhador,
    profissional.nome AS profissional_sst,
    chamado.descricao,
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
    
    
/*Essa consulta mostra os chamados e seus respectivos profissionais, quando houver.*/
   
   SELECT
    chamado.id,
    chamado.descricao,
    chamado.profissional_sst_id,
    profissional.nome AS profissional_sst

FROM chamado

LEFT JOIN usuario AS profissional
    ON chamado.profissional_sst_id = profissional.id;
    
    SELECT
    id,
    trabalhador_id,
    profissional_sst_id,
    situacao_atual
FROM chamado
WHERE id = 1;
    
    
    UPDATE chamado
SET profissional_sst_id = NULL
WHERE id = 1;

UPDATE chamado
SET profissional_sst_id = 3
WHERE id = 1;
select*from usuario;

SELECT id, nome, perfil, cargo, data_admissao
FROM usuario;

SELECT id, nome, perfil, registro_profissional, especialidade, cargo
FROM usuario;

INSERT INTO usuario (
    organizacao_id,
    setor_id,
    nome,
    email,
    senha_hash,
    tipo,
    perfil
)
VALUES (
    1,
    1,
    'Administrador Teste',
    'admin@centralss.test',
    'hash_ficticio_teste',
    'Interno',
    'Administrador'
);

/*cadastro de trabalhador*/

INSERT INTO usuario (
    organizacao_id,
    setor_id,
    nome,
    email,
    senha_hash,
    tipo,
    perfil,
    cargo,
    data_admissao
)
VALUES (
    1,
    1,
    'Joao Trabalhador',
    'joao@centralss.test',
    'hash_ficticio_teste',
    'Interno',
    'Trabalhador',
    'Auxiliar',
    '2026-01-10'
);


/*cadastro de profissional stt*/
INSERT INTO usuario (
    organizacao_id,
    setor_id,
    nome,
    email,
    senha_hash,
    tipo,
    perfil,
    registro_profissional,
    especialidade
)
VALUES (
    1,
    1,
    'Maria Profissional',
    'maria@centralss.test',
    'hash_ficticio_teste',
    'Interno',
    'ProfissionalSST',
    'REG-12345',
    'Seguranca do Trabalho'
);

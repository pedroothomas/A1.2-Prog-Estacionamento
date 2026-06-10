CREATE TABLE categoria (
    idcategoria BIGSERIAL PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    valorhora FLOAT NOT NULL
);

CREATE TABLE estacionamento (
    idestacionamento BIGSERIAL PRIMARY KEY,
    placa VARCHAR(255) NOT NULL,
    condutor VARCHAR(255) NOT NULL,
    entrada TIMESTAMP NOT NULL,
    saida TIMESTAMP,
    tempohoras FLOAT,
    valortotal FLOAT,
    idcategoria INTEGER NOT NULL,

    CONSTRAINT fk_categoria
    FOREIGN KEY (idcategoria)
    REFERENCES categoria(idcategoria)
);

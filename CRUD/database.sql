CREATE TABLE usuario (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  senha TEXT NOT NULL
);

CREATE TABLE continente (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  descricao TEXT,
  usuario_id INT REFERENCES usuario(id)
);

CREATE TABLE pais (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  populacao BIGINT,
  idioma_oficial VARCHAR(100),
  moeda VARCHAR(100),
  continente_id INT REFERENCES continente(id) ON DELETE CASCADE,
  bandeira TEXT,
  usuario_id INT REFERENCES usuario(id)
);

CREATE TABLE cidade (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  populacao BIGINT,
  latitude NUMERIC(10,6),
  longitude NUMERIC(10,6),
  pais_id INT REFERENCES pais(id) ON DELETE CASCADE,
  usuario_id INT REFERENCES usuario(id)
);

CREATE EXTENSION IF NOT EXISTS pg_trgm;


DROP TABLE IF EXISTS "Pessoas";

CREATE TABLE "Pessoas" (
    id UUID PRIMARY KEY,
    apelido VARCHAR(32) NOT NULL UNIQUE,
    nome VARCHAR(100) NOT NULL,
    nascimento CHAR(10) NOT NULL,
    stack TEXT,
    busca TEXT NOT NULL
);


CREATE INDEX idx_pessoas_busca_gist
ON "Pessoas"
USING gist (busca gist_trgm_ops(siglen = 64));


ALTER TABLE "Pessoas" SET (
    autovacuum_enabled = true
);

CREATE DATABASE db_usando_mysql2;

USE db_usando_mysql2;

CREATE TABLE tb_usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(20) NOT NULL,
    email VARCHAR(40) NOT NULL UNIQUE
);

CREATE TABLE tb_produtos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(20) NOT NULL,
    valor DECIMAL(5,2) NOT NULL
)

INSERT INTO tb_usuarios (nome, email)
VALUES ('Joaquim da Silva', 'joaquim@email.com');

INSERT INTO tb_usuarios (nome, email)
VALUES ('Maria Chiquima', 'maria@email.com');
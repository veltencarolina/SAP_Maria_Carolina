CREATE DATABASE PetShop;
USE PetShop;

create table tb_usuario(
id_usuario INT PRIMARY KEY AUTO_INCREMENT,
cpf VARCHAR(100),
nome VARCHAR(100) NOT NULL,
email VARCHAR(100),
senha VARCHAR(100),
telefone VARCHAR(100),
endereco VARCHAR(100)
);

create table tb_pet(
id_pet INT PRIMARY KEY AUTO_INCREMENT,
nome VARCHAR(100) NOT NULL,
raca VARCHAR(100),
id_usuario VARCHAR(100),
FOREIGN KEY(id_usuario) REFERENCES tb_usuario(id_usuario)
);

create table tb_agendamento(
dia VARCHAR(100),
dt date,
horario time,
id_pet INT,
id_usuario INT,
FOREIGN KEY(id_usuario) REFERENCES tb_usuario(id_usuario),
FOREIGN KEY(id_pet) REFERENCES tb_pet(id_pet)
);
-- usuario
insert into tb_usuario(nome, email, cpf, telefone, enderenco)
values
("laura", "laurinha8@gmail.com", "333-777-55","99999666", "rua limoeiro"),
("Pedro", "pedro7@gmail.com", "888-999-555","995553332", "rua ABC");


-- pet
insert into tb_pet(nome, raca)
values
("feijao", "pastor alemão"),
("xuxu", "vira lata");

-- agendamento
insert into tb_agendamento(dia, dt, horario)
values
("segunda-feira","25/11/26","14:40"),
("quarta-feira","17/10/26", "16:00");

-- DROP TABLE tb_usuario
-- DROP TABLE tb_pet
-- DROP TABLE tb_agendamento

select * from tb_usuario as usu
join tb_pet as p
on usu.p = p.id_pet

join tb_agendamento as ag
on usu.pet = ag.id_pet 
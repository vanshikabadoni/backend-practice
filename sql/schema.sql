CREATE TABLE user(
    id Varchar(50) primary key,
    username VARCHAR(50) unique,
    email varchar(50) unique not null,
    password varchar(50) not null
);
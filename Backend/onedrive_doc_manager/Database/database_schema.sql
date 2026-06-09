CREATE DATABASE onedrive_db;

show tables;

CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);

select * from user;

delete from user where id=3;

CREATE TABLE file_data (
 id BIGINT AUTO_INCREMENT PRIMARY KEY,
 file_name VARCHAR(255),
 file_type VARCHAR(255),
 file_path VARCHAR(500),
 tags VARCHAR(255)
);

select * from file_data;

delete from file_data;

ALTER TABLE file_data
ADD COLUMN tags VARCHAR(255);

CREATE TABLE audit_log (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    action_type VARCHAR(100),
    file_name VARCHAR(255),
    status VARCHAR(50),
    action_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

select * from audit_log;

delete from audit_log;

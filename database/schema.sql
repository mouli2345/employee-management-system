CREATE DATABASE IF NOT EXISTS employee_db;
USE employee_db;

CREATE TABLE IF NOT EXISTS employees (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    department VARCHAR(100) NOT NULL,
    salary DECIMAL(12,2) NOT NULL CHECK (salary > 0)
);

INSERT INTO employees (name, email, department, salary) VALUES
('Asha Reddy', 'asha.reddy@example.com', 'Engineering', 80000.00),
('Rahul Verma', 'rahul.verma@example.com', 'HR', 50000.00),
('Priya Nair', 'priya.nair@example.com', 'Finance', 65000.00);

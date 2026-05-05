-- create the database
CREATE DATABASE walletsave;

-- create a table for users
CREATE TABLE users
(
    user_id SERIAL PRIMARY KEY,
    firstname VARCHAR(50) NOT NULL,
    lastname VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone BIGINT NOT NULL,
    password VARCHAR(200) NOT NULL
);

-- create a table for categories
CREATE TABLE categories
(
    category_id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(user_id),
    name VARCHAR(50) NOT NULL,
    type VARCHAR(10) NOT NULL CHECK (type IN ('income', 'expense')),
    icon VARCHAR(50),
    color VARCHAR(7),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, name, type)
);

-- create a table for transactions
CREATE TABLE transactions
(
    transaction_id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(user_id),
    category_id INTEGER REFERENCES categories(category_id),
    amount DECIMAL(12,2) NOT NULL,
    type VARCHAR(10) NOT NULL CHECK (type IN ('income', 'expense')),
    description TEXT,
    date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- create default categories
INSERT INTO categories (name, type, icon, color) VALUES
('Salario', 'income', 'money', '#4CAF50'),
('Inversiones', 'income', 'line-chart', '#2196F3'),
('Comida', 'expense', 'cutlery', '#FF5722'),
('Transporte', 'expense', 'car', '#795548'),
('Servicios', 'expense', 'home', '#607D8B'),
('Entretenimiento', 'expense', 'film', '#9C27B0'),
('Salud', 'expense', 'medkit', '#F44336'),
('Educación', 'expense', 'graduation-cap', '#FF9800');
-- Actualizar las categorías existentes con los nombres de iconos correctos de FontAwesome
UPDATE categories SET icon = 'money' WHERE name = 'Salario';
UPDATE categories SET icon = 'line-chart' WHERE name = 'Inversiones';
UPDATE categories SET icon = 'cutlery' WHERE name = 'Comida';
UPDATE categories SET icon = 'car' WHERE name = 'Transporte';
UPDATE categories SET icon = 'home' WHERE name = 'Servicios';
UPDATE categories SET icon = 'film' WHERE name = 'Entretenimiento';
UPDATE categories SET icon = 'medkit' WHERE name = 'Salud';
UPDATE categories SET icon = 'graduation-cap' WHERE name = 'Educación';

-- Actualizar las categorías predefinidas
DELETE FROM categories WHERE user_id IS NULL;

INSERT INTO categories (name, type, icon, color) VALUES
('Salario', 'income', 'money', '#4CAF50'),
('Inversiones', 'income', 'line-chart', '#2196F3'),
('Comida', 'expense', 'cutlery', '#FF5722'),
('Transporte', 'expense', 'car', '#795548'),
('Servicios', 'expense', 'home', '#607D8B'),
('Entretenimiento', 'expense', 'film', '#9C27B0'),
('Salud', 'expense', 'medkit', '#F44336'),
('Educación', 'expense', 'graduation-cap', '#FF9800'); 
-- 1️⃣ Crear la base de datos si no existe
CREATE DATABASE IF NOT EXISTS tienda_db;
USE tienda_db;

-- 2️⃣ Crear la tabla de productos (si no la crea Hibernate antes)
CREATE TABLE IF NOT EXISTS producto (
  id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(255) NOT NULL,
  descripcion VARCHAR(1000),
  precio DOUBLE
);

-- 3️⃣ Insertar datos de ejemplo
INSERT INTO producto (nombre, descripcion, precio) VALUES
('Teclado Mecánico', 'Teclado con retroiluminación RGB', 49.99),
('Mouse Gamer', 'Sensor óptico de alta precisión', 29.99),
('Monitor LED 24 pulgadas', 'Full HD 1080p', 179.99);

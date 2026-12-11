CREATE DATABASE IF NOT EXISTS mezcaleria_db;
USE mezcaleria_db;

-- 1 tabla productos
CREATE TABLE productos (
    id_producto INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    tipo_agave VARCHAR(80) NOT NULL,
    grados_alcohol DECIMAL(4,1) NOT NULL,
    volumen_ml INT NOT NULL DEFAULT 750,
    precio DECIMAL(10,2) NOT NULL,
    stock INT NOT NULL DEFAULT 0
);

-- 2 tabla clientes
CREATE TABLE clientes (
    id_cliente INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    correo VARCHAR(120) UNIQUE NOT NULL,
    telefono VARCHAR(20),
    direccion VARCHAR(200)
);

-- 3 tabla pedidos
CREATE TABLE pedidos (
    id_pedido INT AUTO_INCREMENT PRIMARY KEY,
    id_cliente INT NOT NULL,
    id_producto INT NOT NULL,
    cantidad INT NOT NULL,
    total DECIMAL(10,2) NOT NULL,
    estado VARCHAR(30) DEFAULT 'Pendiente',
    fecha_pedido TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_cliente) REFERENCES clientes(id_cliente),
    FOREIGN KEY (id_producto) REFERENCES productos(id_producto)
);

-- registros iniciales
INSERT INTO productos (nombre, tipo_agave, grados_alcohol, volumen_ml, precio, stock) VALUES
('Mezcal Artesanal Cenizo', 'Agave Durangensis (Cenizo)', 45.0, 750, 680.00, 25),
('Mezcal Joven Espadín', 'Agave Angustifolia (Espadín)', 42.5, 750, 520.00, 40),
('Mezcal Silvestre Tobalá', 'Agave Potatorum (Tobalá)', 46.0, 750, 950.00, 12);

INSERT INTO clientes (nombre, correo, telefono, direccion) VALUES
('Carlos Méndez', 'carlos@correo.com', '6181234567', 'Av. 20 de Noviembre #402'),
('Sofía Herrera', 'sofia@correo.com', '6189876543', 'Calle Constitución #115');

INSERT INTO pedidos (id_cliente, id_producto, cantidad, total, estado) VALUES
(1, 1, 2, 1360.00, 'Pagado');
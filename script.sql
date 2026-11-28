
-- CREACION DE TABLAS

-- 1. TABLA SALAS
CREATE TABLE salas (
    id_sala SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    capacidad INTEGER NOT NULL,
    tipo VARCHAR(20) NOT NULL,
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    actualizado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    eliminado_en TIMESTAMP NULL
);

-- 2. TABLA GENEROS
CREATE TABLE generos (
    id_genero SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    actualizado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    eliminado_en TIMESTAMP NULL
);

-- 3. TABLA PELICULAS
CREATE TABLE peliculas (
    id_pelicula SERIAL PRIMARY KEY,
    titulo VARCHAR(150) NOT NULL,
    sinopsis TEXT,
    duracion_min INTEGER NOT NULL,
    clasificacion VARCHAR(10) NOT NULL,
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    actualizado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    eliminado_en TIMESTAMP NULL
);

-- 4. TABLA FUNCIONES
CREATE TABLE funciones (
    id_funcion SERIAL PRIMARY KEY,
    id_sala INTEGER NOT NULL,
    id_pelicula INTEGER NOT NULL,
    fecha_hora TIMESTAMP NOT NULL,
    precio DECIMAL(10, 2) NOT NULL,
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    actualizado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    eliminado_en TIMESTAMP NULL,
    FOREIGN KEY (id_sala) REFERENCES salas(id_sala),
    FOREIGN KEY (id_pelicula) REFERENCES peliculas(id_pelicula)
);

-- 5. TABLA CLIENTES
CREATE TABLE clientes (
    id_cliente SERIAL PRIMARY KEY,
    nombres VARCHAR(100) NOT NULL,
    paterno VARCHAR(100) NOT NULL,
    materno VARCHAR(100),
    email VARCHAR(150) UNIQUE NOT NULL,
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    actualizado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    eliminado_en TIMESTAMP NULL
);

-- 6. TABLA BOLETOS 
CREATE TABLE boletos (
    id_boleto SERIAL PRIMARY KEY,
    id_funcion INTEGER NOT NULL,
    id_cliente INTEGER NOT NULL,
    numero_asiento INTEGER NOT NULL,
    precio_pagado DECIMAL(10, 2) NOT NULL,
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    actualizado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    eliminado_en TIMESTAMP NULL,
    FOREIGN KEY (id_funcion) REFERENCES funciones(id_funcion),
    FOREIGN KEY (id_cliente) REFERENCES clientes(id_cliente)
);

-- INSERTAR REGISTROS 

-- 1. SALAS 
INSERT INTO salas (nombre, capacidad, tipo) VALUES 
('Sala 1', 50, '2D'),
('Sala 2', 60, '3D'),
('Sala 3', 100, 'IMAX'),
('Sala 4', 40, '2D'),
('Sala 5', 80, '3D'),
('Sala 6', 120, 'IMAX'),
('Sala 7', 50, '2D'),
('Sala 8', 60, '3D'),
('Sala 9', 90, 'IMAX'),
('Sala 10', 30, '2D');

-- 2. GENEROS
INSERT INTO generos (nombre, descripcion) VALUES 
('Accion', 'Peliculas de accion y aventura'),
('Comedia', 'Peliculas para reir'),
('Drama', 'Peliculas dramaticas'),
('Ciencia Ficcion', 'Peliculas futuristas'),
('Terror', 'Peliculas de miedo'),
('Animacion', 'Peliculas animadas'),
('Suspenso', 'Peliculas de tension'),
('Romance', 'Peliculas romanticas'),
('Documental', 'Documentales reales'),
('Fantasia', 'Mundos fantasticos');

-- 3. PELICULAS 
INSERT INTO peliculas (titulo, sinopsis, duracion_min, clasificacion) VALUES 
('Matrix', 'Un hacker descubre la verdad', 136, '+13'),
('Inception', 'Sueños dentro de sueños', 148, '+13'),
('El Padrino', 'La mafia italiana', 175, '+18'),
('Toy Story', 'Juguetes con vida', 81, 'ATP'),
('Interstellar', 'Viaje espacial', 169, '+13'),
('Resident Evil', 'Zombies', 100, '+18'),
('Titanic', 'Amor en el barco', 195, '+13'),
('El Conjuro', 'Casa embrujada', 112, '+18'),
('Shrek', 'Ogro y burro', 90, 'ATP'),
('Avatar', 'Planeta Pandora', 162, '+13');

-- 4. PELICULA_GENERO 
INSERT INTO pelicula_genero (id_pelicula, id_genero) VALUES 
(1, 1), (1, 4), 
(2, 4), (2, 7),
(3, 3),        
(4, 6),  
(5, 4), (5, 3), 
(6, 5),         
(7, 8), (7, 3), 
(8, 5),         
(9, 6), (9, 2), 
(10, 4), (10, 1); 

-- 5. FUNCIONES 
INSERT INTO funciones (id_sala, id_pelicula, fecha_hora, precio) VALUES 
(1, 1, '2024-06-01 18:00:00', 50.00),
(2, 2, '2024-06-01 20:00:00', 60.00),
(3, 3, '2024-06-02 15:00:00', 80.00),
(4, 4, '2024-06-02 17:00:00', 40.00),
(5, 5, '2024-06-03 21:00:00', 70.00),
(6, 6, '2024-06-03 22:00:00', 90.00),
(7, 7, '2024-06-04 14:00:00', 50.00),
(8, 8, '2024-06-04 19:00:00', 60.00),
(9, 9, '2024-06-05 16:00:00', 75.00),
(10, 10, '2024-06-05 20:30:00', 45.00);

-- 6. CLIENTES 
INSERT INTO clientes (nombres, paterno, materno, email) VALUES 
('Juan', 'Perez', 'Lopez', 'juan.perez@gmail.com'),
('Maria', 'Gomez', 'Diaz', 'maria.gomez@gmail.com'),
('Carlos', 'Rodriguez', 'Ruiz', 'carlos.rod@gmail.com'),
('Ana', 'Martinez', 'Sanchez', 'ana.martinez@gmail.com'),
('Luis', 'Fernandez', 'Garcia', 'luis.fer@gmail.com'),
('Laura', 'Torres', 'Vargas', 'laura.torres@gmail.com'),
('Pedro', 'Ramirez', 'Castro', 'pedro.ram@gmail.com'),
('Sofia', 'Herrera', 'Rojas', 'sofia.her@gmail.com'),
('Diego', 'Silva', 'Morales', 'diego.silva@gmail.com'),
('Elena', 'Vargas', 'Ortiz', 'elena.vargas@gmail.com');

-- 7. BOLETOS
INSERT INTO boletos (id_funcion, id_cliente, numero_asiento, precio_pagado) VALUES 
(1, 1, 1, 50.00),
(1, 1, 2, 50.00), 
(1, 2, 3, 50.00),
(2, 3, 10, 60.00),
(3, 4, 15, 80.00),
(4, 5, 5, 40.00),
(5, 6, 20, 70.00),
(6, 7, 30, 90.00),
(7, 8, 8, 50.00),
(8, 9, 12, 60.00);

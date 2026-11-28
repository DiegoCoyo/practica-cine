# Sistema de Gestión de Cine - Práctica TAW-251
Apellidos y Nombres: COYO LUQUE DIEGO RONALD
CI: 12735339 LP

## Tecnologias Usadas
- NestJS
- TypeORM
- PostgreSQL
- Scalar (Documentacion)

## Instalación local

PASO 1. Descarga o Clona el repositorio

PASO 2. Abrir la terminal:

cd proyecto-cine

PASO 3. Instalar dependencias (en la terminal):

npm install

PASO 4. Configurar las variables de entorno:

- Renombrar el archivo .env.example a .env y completar con tus credenciales de PostgreSQL.

PORT=3001
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=tu_contraseña
DB_NAME=cine_practica_bd

PASO 5. Crear la base de datos en PostgreSQL:

- Crea una base de datos vacia llamada cine_practica_bd en tu gestor de PostgreSQL
- Abre el archivo script.sql que se encuentra en la raiz del proyecto y ejecuta todo su contenido en el Query Tool de esa base de datos

PASO 6. Ejecutar la aplicacion (en la terminal)

npm run start:dev


## Documentacion
Una vez que el servidor esté corriendo, la documentación con Scalar estará disponible en:
http://localhost:3001/docs
# Sistema de Gestión de Estudiantes

Proyecto para la evaluación final de Desarrollo de Aplicaciones Web. Permitirá registrar y administrar información de estudiantes mediante una aplicación web.

## Tecnologías

- Backend: Java 21, Spring Boot, Spring Web, Spring Security, Spring Data JPA, MySQL y Maven Wrapper.
- Frontend: React, Vite, HTML, CSS y JavaScript.
- Control de versiones: Git y GitHub.

Las próximas etapas incorporarán la autenticación con JWT, la conexión a MySQL y el CRUD de estudiantes.

## Iniciar MySQL

1. Copia `.env.example` como `.env` y define las credenciales locales.
2. Desde la raíz, ejecuta `docker compose up -d`.
3. El servidor MySQL estará disponible en `localhost:3306` y utilizará la base de datos `gestion_estudiantes`.

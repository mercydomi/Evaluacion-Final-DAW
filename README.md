# Sistema de Gestión de Estudiantes

Aplicación web para registrar y administrar estudiantes. Fue desarrollada para la evaluación final del curso de Desarrollo de Aplicaciones Web.

## Datos académicos

- **Nombre:** Dominick Lizana Rios
- **Código:** 2022100539K
- **Curso:** Desarrollo de Aplicaciones Web
- **Semestre:** IX
- **Docente:** Dr. Jaime Suasnábar Terrel
- **Universidad:** Universidad Nacional del Centro del Perú
- **Facultad:** Ingeniería de Sistemas

## Tecnologías

- Backend: Java 21, Spring Boot, Spring Security, JWT, Spring Data JPA y MySQL 8.
- Frontend: React, Vite, JavaScript, CSS y Axios.
- Infraestructura local: Docker Compose.

## Funcionalidades

- Registro e inicio de sesión de usuarios con contraseñas BCrypt.
- Autenticación JWT con duración de 24 horas.
- CRUD protegido de estudiantes: listar, registrar, editar y eliminar.
- Validación de campos, DNI, correo y duplicados de código o DNI.
- Interfaz responsive con sesión almacenada localmente y cierre de sesión.

## Ejecución local

### 1. Configurar e iniciar MySQL

Desde la raíz del proyecto, copia `.env.example` como `.env` y define las credenciales locales. No subas este archivo a Git.

```powershell
Copy-Item .env.example .env
docker compose up -d
docker compose ps
```

MySQL quedará disponible en `localhost:3306` con la base `gestion_estudiantes`.

### 2. Iniciar el backend

En PowerShell, desde la raíz, carga las variables del archivo `.env` y ejecuta Maven Wrapper:

```powershell
Get-Content .env | Where-Object { $_ -match '^[A-Z_]+=' } | ForEach-Object { $pair = $_ -split '=', 2; Set-Item -Path ("Env:" + $pair[0]) -Value $pair[1] }
cd backend
.\mvnw.cmd spring-boot:run
```

El backend estará disponible en `http://localhost:8080`.

### 3. Iniciar el frontend

En otra terminal:

```powershell
cd frontend
npm.cmd install
npm.cmd run dev -- --host 127.0.0.1
```

Abre `http://127.0.0.1:5173/` en el navegador. El frontend consume el backend en `http://localhost:8080`.

## Seguridad

- `.env`, dependencias, compilados y registros están excluidos mediante `.gitignore`.
- La variable `JWT_SECRET` debe tener al menos 32 caracteres y solo se define localmente en `.env`.
- El token se envía en el encabezado `Authorization: Bearer <token>`.

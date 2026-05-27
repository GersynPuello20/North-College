# North College Facial - Sistema de Registro y Autenticación

## Descripción
Sistema web para el registro y autenticación de estudiantes y maestros con interfaz moderna en colores negro y rojo.

## Características
- ✅ Interfaz moderna con tarjetas de selección (Maestro/Estudiante)
- ✅ Registro e inicio de sesión
- ✅ Gestión de usuarios con MySQL
- ✅ Autenticación con JWT
- ✅ Contraseñas encriptadas con bcrypt
- ✅ Registro de sesiones
- ✅ Diseño responsivo

## Requisitos Previos
- Node.js (v14 o superior)
- MySQL (v5.7 o superior)
- npm o yarn

## Instalación

### 1. Clonar el repositorio
```bash
cd North_College_Facial
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar la base de datos

#### Opción A: Usar el script SQL
```bash
mysql -u root -p < Backend/database/setup.sql
```

#### Opción B: Crear manualmente
- Abre MySQL Workbench o MySQL CLI
- Ejecuta los comandos en `Backend/database/setup.sql`

### 4. Configurar variables de entorno
```bash
cp .env.example .env
```
Edita `.env` con tus datos de MySQL:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_contraseña
DB_NAME=north_college_facial
```

### 5. Iniciar el servidor
```bash
npm start
```
O en modo desarrollo (con auto-reload):
```bash
npm run dev
```

El servidor estará disponible en: `http://localhost:3000`

## Estructura del Proyecto
```
North_College_Facial/
├── Frontend/
│   ├── index.html       # Página principal
│   ├── styles.css       # Estilos (colores negro y rojo)
│   └── script.js        # Lógica del frontend
├── Backend/
│   ├── server.js        # Servidor Express
│   ├── routes/
│   │   └── auth.js      # Rutas de autenticación
│   ├── controllers/     # Controladores (extensible)
│   └── database/
│       ├── config.js    # Configuración MySQL
│       └── setup.sql    # Script de creación de tablas
├── package.json         # Dependencias
└── .env.example         # Variables de entorno
```

## Tablas de Base de Datos

### Tabla: students
- id (INT, PK, Auto-increment)
- name (VARCHAR 100)
- lastname (VARCHAR 100)
- document (VARCHAR 20, UNIQUE)
- code (VARCHAR 50, UNIQUE)
- email (VARCHAR 100, UNIQUE)
- password (VARCHAR 255)
- phone (VARCHAR 20)
- address (VARCHAR 255)
- program (VARCHAR 100)
- semester (INT)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

### Tabla: teachers
- id (INT, PK, Auto-increment)
- name (VARCHAR 100)
- lastname (VARCHAR 100)
- document (VARCHAR 20, UNIQUE)
- code (VARCHAR 50, UNIQUE)
- email (VARCHAR 100, UNIQUE)
- password (VARCHAR 255)
- phone (VARCHAR 20)
- address (VARCHAR 255)
- department (VARCHAR 100)
- specialization (VARCHAR 100)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

### Tabla: sessions
- id (INT, PK, Auto-increment)
- user_id (INT)
- user_type (ENUM: 'student', 'teacher')
- login_time (TIMESTAMP)
- logout_time (TIMESTAMP)
- ip_address (VARCHAR 45)

## API Endpoints

### POST /auth/register
Registrar un nuevo usuario
```json
{
  "name": "Juan",
  "lastname": "Pérez",
  "document": "12345678",
  "code": "EST001",
  "email": "juan@ejemplo.com",
  "password": "password123",
  "role": "student"
}
```

### POST /auth/login
Iniciar sesión
```json
{
  "email": "juan@ejemplo.com",
  "password": "password123",
  "role": "student"
}
```

Respuesta:
```json
{
  "message": "Login exitoso",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "Juan",
    "lastname": "Pérez",
    "email": "juan@ejemplo.com",
    "role": "student"
  }
}
```

### GET /auth/verify
Verificar token
Header:
```
Authorization: Bearer token_aqui
```

## Colores
- Rojo Principal: `#ff0000`
- Negro: `#1a1a1a`
- Blanco: `#ffffff`
- Gris Oscuro: `#2d2d2d`

## Próximos Pasos
- [ ] Crear dashboard para estudiantes
- [ ] Crear dashboard para maestros
- [ ] Implementar sistema de asistencia
- [ ] Integrar reconocimiento facial
- [ ] Crear panel administrativo
- [ ] Agregar recuperación de contraseña
- [ ] Implementar dos factores de autenticación

## Solución de Problemas

### Error de conexión a MySQL
Asegúrate de que:
1. MySQL esté corriendo
2. Las credenciales en `.env` sean correctas
3. La base de datos `north_college_facial` exista

### Error de módulos no encontrados
Ejecuta:
```bash
npm install
```

### Puerto 3000 ya está en uso
Cambia el puerto en `.env`:
```
PORT=3001
```

## Licencia
ISC

## Autor
North College

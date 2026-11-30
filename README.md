<p align="center">
  <img src="frontend/source/virtuclass_logo.png" alt="VirtuClass Logo" width="200"/>
</p>

<h1 align="center">VirtuClass</h1>

<p align="center">
  <strong>Plataforma de Gestión Académica Virtual</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-v18+-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js"/>
  <img src="https://img.shields.io/badge/Express-v5-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express"/>
  <img src="https://img.shields.io/badge/PostgreSQL-15+-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL"/>
  <img src="https://img.shields.io/badge/Bootstrap-5.3-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white" alt="Bootstrap"/>
  <img src="https://img.shields.io/badge/Google_Drive-API-4285F4?style=for-the-badge&logo=googledrive&logoColor=white" alt="Google Drive API"/>
  <img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge" alt="License"/>
</p>

<p align="center">
  Sistema web completo para la gestión de clases virtuales, diseñado para instituciones educativas.<br/>
  Incluye módulos de matrícula, evaluaciones, asistencia, foros, asesorías, calendario académico, integración con Google Drive, panel de administración y más.
</p>

---

## 📋 Tabla de Contenidos

- [Descripción General](#-descripción-general)
- [Características Principales](#-características-principales)
- [Arquitectura del Proyecto](#-arquitectura-del-proyecto)
- [Stack Tecnológico](#-stack-tecnológico)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Modelo de Base de Datos](#-modelo-de-base-de-datos)
- [API REST — Endpoints](#-api-rest--endpoints)
- [Instalación y Configuración](#-instalación-y-configuración)
- [Variables de Entorno](#-variables-de-entorno)
- [Seguridad](#️-seguridad)
- [Scripts Utilitarios](#-scripts-utilitarios)
- [Capturas de Pantalla](#-capturas-de-pantalla)
- [Roadmap](#-roadmap)
- [Contribuciones](#-contribuciones)
- [Licencia](#-licencia)

---

## 🎯 Descripción General

**VirtuClass** es una plataforma de gestión académica virtual de código abierto, construida como una aplicación web fullstack. Permite a instituciones educativas administrar todo su ciclo académico: desde la creación de cursos y clases, hasta la gestión de evaluaciones, calificaciones, asistencia, foros de discusión y asesorías docente-alumno.

El sistema implementa un esquema de roles (Docente, Alumno, Administrador) con vistas y funcionalidades diferenciadas, ofreciendo dashboards con métricas de rendimiento impulsados por **Chart.js**, integración con **Google Drive** para la entrega de archivos y un completo panel de administración para la gestión institucional.

### ¿Por qué VirtuClass?

| Problema | Solución |
|---|---|
| Plataformas educativas genéricas que no se adaptan al flujo latinoamericano | Diseño centrado en el flujo académico de universidades e institutos de LATAM |
| Sistemas sin integración de almacenamiento en la nube | Entrega de evaluaciones directamente a Google Drive del docente |
| Falta de visibilidad del rendimiento | Dashboards interactivos con métricas por rol |
| Comunicación dispersa entre docentes y alumnos | Foros, asesorías y notificaciones integradas |

---

## ✨ Características Principales

### 👨‍🎓 Portal del Alumno
- **Dashboard personal** con métricas de rendimiento y gráficos interactivos
- **Matrícula** en clases disponibles
- **Vista de clases** con contenido modular organizado por unidades
- **Entrega de evaluaciones** con subida de archivos a Google Drive
- **Consulta de calificaciones** con promedios ponderados
- **Registro de asistencia** (presente, tardanza, ausente)
- **Foros de discusión** por curso
- **Solicitud de asesorías** individuales o grupales
- **Calendario académico** con eventos y evaluaciones
- **Notificaciones** en tiempo real (campana de notificaciones)

### 👨‍🏫 Portal del Docente
- **Dashboard de rendimiento** con KPIs por curso
- **Gestión de contenido modular** (unidades, módulos, recursos)
- **Creación y calificación** de evaluaciones
- **Control de asistencia** por sesión
- **Gestión de grupos** de estudiantes
- **Moderación de foros** con anuncios fijados
- **Administración de asesorías** (confirmar, rechazar)
- **Calendario académico** con sincronización automática de evaluaciones

### 🛡️ Panel de Administración
- **CRUD completo** de usuarios, cursos y clases
- **Asignación de roles** y docentes a clases
- **Gestión de anuncios institucionales** con niveles de urgencia
- **Configuración global** de la plataforma (nombre, periodo, auto-matrícula)
- **Gestión de incidencias** / tickets de soporte
- **Bitácora de actividades** con historial de acciones administrativas

---

## 🏗️ Arquitectura del Proyecto

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENTE (Frontend)                       │
│  HTML5 + Bootstrap 5.3 + JavaScript Vanilla + Chart.js          │
└──────────────────────────────┬──────────────────────────────────┘
                               │ HTTP/REST (JSON)
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│                      SERVIDOR (Backend)                         │
│               Node.js + Express 5 + CORS                        │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │              Capa de Rutas (Routes)                     │    │
│  │  /api/usuarios · /api/cursos · /api/clase · /api/foros  │    │
│  │  /api/evaluaciones · /api/calificaciones · /api/admin   │    │
│  │  /api/asistencia · /api/asesorias · /api/calendario     │    │
│  │  /api/recursos · /api/grupos · /api/drive · /api/...    │    │
│  └────────────────────────┬────────────────────────────────┘    │
│  ┌────────────────────────▼────────────────────────────────┐    │
│  │           Capa de Controladores (Controllers)           │    │
│  └────────────────────────┬────────────────────────────────┘    │
│  ┌────────────────────────▼────────────────────────────────┐    │
│  │              Capa de Modelos (Models)                   │    │
│  └────────────────────────┬────────────────────────────────┘    │
└───────────────────────────┼─────────────────────────────────────┘
                            │ SQL (pg driver)
                            ▼
┌─────────────────────────────────────────────────────────────────┐
│                    BASE DE DATOS                                │
│              PostgreSQL 15+ (23 tablas)                         │
│      + Auto-migración al iniciar el servidor                    │
└──────────────────────────┬──────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│                  SERVICIOS EXTERNOS                             │
│              Google Drive API (googleapis)                      │
│         Almacenamiento de archivos de evaluaciones              │
└─────────────────────────────────────────────────────────────────┘
```

El backend sigue una **arquitectura modular MVC** (Model-View-Controller), donde cada dominio funcional (usuarios, cursos, evaluaciones, etc.) está encapsulado en su propio módulo con archivos `routes`, `controller` y `model` separados.

---

## 🛠️ Stack Tecnológico

### Frontend
| Tecnología | Uso |
|---|---|
| **HTML5** | Estructura semántica de las vistas |
| **CSS3 / Bootstrap 5.3** | Diseño responsivo, glassmorphism, componentes UI |
| **JavaScript (ES6+)** | Lógica del cliente, interacciones dinámicas |
| **Fetch API** | Comunicación con la API REST (con token JWT automático) |
| **Chart.js** | Gráficos interactivos en dashboards de rendimiento |
| **Bootstrap Icons** | Iconografía consistente en toda la interfaz |

### Backend
| Tecnología | Uso |
|---|---|
| **Node.js** | Runtime del servidor |
| **Express 5** | Framework HTTP, enrutamiento y middlewares |
| **pg (node-postgres)** | Driver nativo para PostgreSQL |
| **bcryptjs** | Hashing seguro de contraseñas |
| **jsonwebtoken** | Autenticación de la API mediante tokens JWT |
| **googleapis** | Integración con Google Drive API |
| **multer** | Procesamiento de archivos (upload de evaluaciones) |
| **dotenv** | Gestión de variables de entorno |
| **cors** | Control de acceso entre orígenes |

### Base de Datos
| Tecnología | Uso |
|---|---|
| **PostgreSQL 15+** | RDBMS principal con 23+ tablas normalizadas |
| **Auto-migración** | Script de migración automática al arrancar el servidor |

### Despliegue
| Servicio | Uso |
|---|---|
| **Render** | Hosting del backend (Node.js) y del frontend estático |
| **Neon / Supabase** | Base de datos PostgreSQL gratuita en la nube |
| **Google Drive** | Almacenamiento de archivos de evaluaciones |

---

## 📁 Estructura del Proyecto

```
VirtualClass/
├──  README.md                          # Documentación principal
├──  CONTRIBUTING.md                    # Guía de contribución
├──  LICENSE                            # Licencia MIT
├──  .gitignore                         # Archivos ignorados por Git
├──  .github/workflows/ci.yml           # CI: verificación automática en cada push
├──  docker-compose.yml                 # PostgreSQL local para desarrollo
│
├──  backend/                           # Servidor API REST
│   ├──  package.json                   # Dependencias del backend
│   ├──  database.sql                   # Schema completo + datos seed
│   ├──  .env.example                   # Plantilla de variables de entorno
│   ├──  scripts/                       # Scripts utilitarios (admin, seed, migraciones)
│   │
│   └──  src/                           # Código fuente del servidor
│       ├──  index.js                   # Entry point — arranca el servidor
│       ├──  app.js                     # Configuración de Express (rutas, auth, errores)
│       │
│       ├──  config/                    # Configuración
│       │   └──  db.js                  # Conexión PostgreSQL + auto-migraciones
│       │
│       ├──  middlewares/               # Middlewares de Express
│       │   └──  auth.js                # Autenticación JWT y control de roles
│       │
│       ├──  utils/                     # Utilidades
│       │   └──  drive.js               # Helper de Google Drive API
│       │
│       └──  modules/                   # Módulos del dominio (MVC)
│           ├──  usuarios/              # Autenticación, registro, perfil
│           ├──  cursos/                # CRUD de cursos
│           ├──  clase/                 # Clases + estructura modular
│           ├──  evaluaciones/          # Evaluaciones y entregas
│           ├──  calificaciones/        # Notas y promedios
│           ├──  asistencia/            # Control de asistencia
│           ├──  recursos/              # Material educativo
│           ├──  foros/                 # Foros de discusión
│           ├──  asesorias/             # Asesorías docente-alumno
│           ├──  calendario/            # Calendario académico
│           ├──  grupos/                # Grupos de estudiantes
│           ├──  admin/                 # Panel de administración
│           ├──  anuncios/              # Anuncios institucionales
│           ├──  drive/                 # Integración Google Drive
│           └──  notificaciones/        # Sistema de notificaciones
│
├──  frontend/                          # Interfaz de usuario
│   ├──  index.html                    # Login (portal de acceso)
│   ├──  registro.html                 # Registro de nuevos usuarios
│   ├──  inicio.html                   # Home del alumno/docente
│   ├──  dashboard.html                # Panel principal
│   ├──  clase-detalle.html            # Vista detallada de clase
│   ├──  calificaciones.html           # Consulta de calificaciones
│   ├──  agenda.html                   # Calendario académico
│   ├──  foro.html                     # Foros de discusión
│   ├──  asesorias.html                # Gestión de asesorías
│   ├──  perfil.html                   # Perfil y configuración
│   ├──  admin.html                    # Panel de administración
│   │
│   ├──  assets/                       # Recursos estáticos
│   │   ├──  js/                       # Scripts del frontend
│   │   │   ├──  utils.js              # Utilidades compartidas
│   │   │   ├──  login.js              # Lógica de autenticación
│   │   │   ├──  clase-detalle.js      # Lógica de vista de clase
│   │   │   ├──  admin.js              # Lógica del panel admin
│   │   │   └──  ...                   # Un JS por cada vista HTML
│   │   └──  images/                   # Imágenes y logo
│   │
│   └──  source/                       # Assets de diseño
│       └──  virtuclass_logo.png       # Logo de VirtuClass
│
└──  documents/                         # Documentación adicional
```

---

## 🗄️ Modelo de Base de Datos

El sistema utiliza **23+ tablas** en PostgreSQL con un esquema relacional normalizado. A continuación se presenta el diagrama entidad-relación simplificado:

```
┌──────────┐     ┌──────────────┐     ┌──────────┐
│ USUARIO  │────▶│ USUARIO_ROL  │◀────│   ROL    │
└────┬─────┘     └──────────────┘     └──────────┘
     │
     ├──── MATRICULA ──── CLASE ──── CURSO
     │                      │
     │         ┌────────────┼─────────────┐
     │         ▼            ▼             ▼
     │    UNIDAD       SESION_CLASE   MODULO_CLASE
     │                      │             │
     │                 ASISTENCIA     RECURSOS
     │                            EVALUACION
     │                                │
     ├──── NOTA ──────────────────────┘
     ├──── ENTREGA_EVALUACION ────────┘
     │
     ├──── GRUPO ──── GRUPO_ESTUDIANTE
     ├──── ASESORIA ──── PARTICIPANTE_ASESORIA
     ├──── FORO ──── TEMA_FORO ──── RESPUESTA_FORO
     ├──── CALENDARIO_ACADEMICO
     ├──── NOTIFICACION
     └──── INCIDENCIA_SOPORTE
```

### Tablas Principales

| Tabla | Descripción |
|---|---|
| `USUARIO` | Usuarios del sistema (docentes, alumnos, administradores) |
| `ROL` / `USUARIO_ROL` | Sistema de roles con relación muchos a muchos |
| `CURSO` / `CLASE` | Catálogo de cursos y sus instancias (secciones por periodo) |
| `MATRICULA` | Inscripción de alumnos en clases |
| `UNIDAD` / `MODULO_CLASE` | Estructura modular del contenido (unidades → módulos) |
| `RECURSOS` | Material educativo (PDFs, videos, enlaces, documentos) |
| `EVALUACION` / `NOTA` | Evaluaciones ponderadas con calificaciones |
| `ENTREGA_EVALUACION` | Entregas de alumnos con integración Google Drive |
| `SESION_CLASE` / `ASISTENCIA` | Sesiones programadas y control de asistencia |
| `ASESORIA` / `PARTICIPANTE_ASESORIA` | Asesorías docente-alumno |
| `FORO` / `TEMA_FORO` / `RESPUESTA_FORO` | Foros de discusión por clase |
| `CALENDARIO_ACADEMICO` | Eventos académicos tipificados |
| `GRUPO` / `GRUPO_ESTUDIANTE` | Grupos de trabajo |
| `ANUNCIO` | Anuncios institucionales con niveles de urgencia |
| `CONFIGURACION_GLOBAL` | Configuración dinámica de la plataforma |
| `NOTIFICACION` | Sistema de notificaciones por usuario |
| `INCIDENCIA_SOPORTE` | Tickets de soporte técnico |

---

## 🔌 API REST — Endpoints

La API sigue convenciones RESTful con prefijo `/api`. A continuación los endpoints organizados por módulo:

### Autenticación y Usuarios (`/api/usuarios`)
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `POST` | `/api/usuarios/registro` | Registrar nuevo usuario |
| `POST` | `/api/usuarios/login` | Iniciar sesión |
| `GET` | `/api/usuarios/:id` | Obtener perfil de usuario |
| `PUT` | `/api/usuarios/:id` | Actualizar perfil |
| `PUT` | `/api/usuarios/:id/password` | Cambiar contraseña |
| `POST` | `/api/usuarios/:id/incidencias` | Crear ticket de soporte |

### Cursos (`/api/cursos`)
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/cursos` | Listar todos los cursos |
| `POST` | `/api/cursos` | Crear nuevo curso |

### Clases (`/api/clase`)
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/clase` | Listar clases |
| `GET` | `/api/clase/:id` | Detalle de una clase |
| `POST` | `/api/clase` | Crear nueva clase |

### Evaluaciones (`/api/evaluaciones`)
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/evaluaciones/clase/:id` | Evaluaciones de una clase |
| `POST` | `/api/evaluaciones` | Crear evaluación |
| `POST` | `/api/evaluaciones/entrega` | Registrar entrega |

### Calificaciones (`/api/calificaciones`)
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/calificaciones/alumno/:id` | Calificaciones del alumno |
| `GET` | `/api/calificaciones/clase/:id` | Calificaciones por clase |
| `POST` | `/api/calificaciones` | Registrar nota |

### Asistencia (`/api/asistencia`)
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/asistencia/sesion/:id` | Asistencia por sesión |
| `POST` | `/api/asistencia` | Registrar asistencia |

### Foros (`/api/foros`)
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/foros/clase/:id` | Foros de una clase |
| `POST` | `/api/foros/tema` | Crear tema en foro |
| `POST` | `/api/foros/respuesta` | Responder a un tema |

### Asesorías (`/api/asesorias`)
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/asesorias/docente/:id` | Asesorías del docente |
| `POST` | `/api/asesorias` | Solicitar asesoría |
| `PUT` | `/api/asesorias/:id/estado` | Cambiar estado |

### Calendario (`/api/calendario`)
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/calendario/clase/:id` | Eventos de una clase |
| `POST` | `/api/calendario` | Crear evento |

### Administración (`/api/admin`)
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/admin/usuarios` | Listar todos los usuarios |
| `GET` | `/api/admin/estadisticas` | Estadísticas globales |
| `PUT` | `/api/admin/usuarios/:id/roles` | Gestionar roles |
| `GET` | `/api/admin/configuracion` | Obtener configuración global |
| `PUT` | `/api/admin/configuracion` | Actualizar configuración |

### Otros Módulos
| Módulo | Base | Descripción |
|--------|------|-------------|
| Recursos | `/api/recursos` | Material educativo por clase |
| Grupos | `/api/grupos` | Grupos de trabajo |
| Estructura Modular | `/api/modular` | Unidades y módulos de contenido |
| Anuncios | `/api/anuncios` | Comunicados institucionales |
| Google Drive | `/api/drive` | Subida de archivos a Drive |
| Notificaciones | `/api/notificaciones` | Notificaciones por usuario |

---

## 🚀 Instalación y Configuración

Puedes ejecutar el proyecto de dos formas: **Modo Local** (ideal para desarrollo y pruebas rápidas) o **Conexión a Producción en Render**.

---

### Opción A: Ejecución 100% Local (PostgreSQL Local)

#### Prerrequisitos
- [Node.js](https://nodejs.org/) v18+
- [PostgreSQL](https://www.postgresql.org/) v15+ instalado localmente

> 🐳 **¿Tienes Docker?** Ejecuta `docker compose up -d` y tendrás PostgreSQL con la base ya cargada; luego usa `DATABASE_URL=postgresql://postgres:postgres@localhost:5432/DB_VirtualClass` en `backend/.env` y salta al paso 4.

#### Pasos de Instalación:

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/haroldrs/VirtualClass.git
   cd VirtualClass
   ```

2. **Crear e importar la Base de Datos local:**
   ```bash
   # Crear la base de datos en PostgreSQL
   psql -U postgres -c "CREATE DATABASE DB_VirtualClass;"

   # Importar las tablas y datos iniciales (seed)
   psql -U postgres -d DB_VirtualClass -f backend/database.sql
   ```

3. **Configurar las variables de entorno:**
   Crea un archivo `backend/.env` basándote en el archivo `.env.example`:
   ```env
   DB_USER=postgres
   DB_PASSWORD=tu_contraseña_local
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=DB_VirtualClass
   PORT=3000
   JWT_SECRET=una_clave_larga_y_aleatoria
   ```

4. **Instalar dependencias y preparar contraseñas:**
   ```bash
   cd backend
   npm install

   # Encriptar las contraseñas de los usuarios de prueba con bcrypt
   # (⚠️ cambia la contraseña de TODOS los usuarios: úsalo solo en local)
   node scripts/update_passwords.js --confirm
   ```

5. **Iniciar el Servidor Backend:**
   ```bash
   # Modo Desarrollo (recarga automática)
   npm run dev

   # O modo producción:
   npm start
   ```

6. **Abrir el Frontend:**
   Abre el archivo `frontend/index.html` directamente en tu navegador o ejecuta un servidor estático local:
   ```bash
   npx serve frontend
   ```
   > 💡 El frontend detecta automáticamente si se está ejecutando en `localhost` y en ese caso usa el backend local (`http://localhost:3000`). En cualquier otro dominio usa el backend de Render. La URL de producción se cambia en un solo lugar: `frontend/assets/js/config.js`.

---

### Opción B: Despliegue en la nube (gratis)

> ⚠️ La base de datos PostgreSQL gratuita de Render **vence a los 30 días**. Recomendamos mantener el backend en Render (no vence) y usar una base de datos gratuita de **[Neon](https://neon.tech)** o **[Supabase](https://supabase.com)**.

Guía paso a paso: **[documents/DEPLOY.md](documents/DEPLOY.md)**. En resumen:

1. Crear la base en Neon y copiar su *connection string*.
2. Cargar las tablas: `psql "<connection string>" -f backend/database.sql`
3. En Render (Web Service del backend, carpeta `backend`, `npm install` / `npm start`), definir las variables **`DATABASE_URL`** y **`JWT_SECRET`**.
4. (Opcional) Health Check Path: `/health`.

---

### 🔑 Credenciales de Prueba (Entorno de Demostración)

| Rol | Correo Electrónico | Contraseña |
|-----|-------------------|------------|
| 👨‍🏫 **Docente Principal** | `cmendoza@edu.com` | `hash123` |
| 👨‍🎓 **Alumno Regular** | `agomez@edu.com` | `hash123` |
| 🛡️ **Administrador** | *Ver script `scripts/create_admin.js`* | *Configurable* |

> ⚠️ **Nota importante:** En ejecuciones locales, recuerda correr `node scripts/update_passwords.js --confirm` antes del primer inicio de sesión para que el hash bcrypt coincida.

---

## 🔐 Variables de Entorno

Crea un archivo `backend/.env` basándote en `backend/.env.example`:

```env
# ── Base de Datos ──────────────────────────
# Opción 1: una sola URL (Neon, Supabase, Render...)
# DATABASE_URL=postgresql://usuario:password@host/db?sslmode=require
# Opción 2: variables separadas
DB_USER=postgres
DB_PASSWORD=tu_contraseña
DB_HOST=localhost
DB_PORT=5432
DB_NAME=DB_VirtualClass
PORT=3000

# ── Seguridad ──────────────────────────────
JWT_SECRET=clave_larga_y_aleatoria   # firma de los tokens de sesión
JWT_EXPIRES_IN=8h                    # duración de la sesión
# CORS_ORIGIN=https://tu-frontend.com # (opcional) dominios permitidos

# ── Google Drive (Opcional) ────────────────
GOOGLE_DRIVE_FOLDER_ID=tu_folder_id
GOOGLE_CLIENT_ID=tu_client_id
GOOGLE_CLIENT_SECRET=tu_client_secret
GOOGLE_REFRESH_TOKEN=tu_refresh_token
```

---

## 🛡️ Seguridad

- **Contraseñas** almacenadas con hash `bcrypt`.
- **Autenticación JWT:** al iniciar sesión el backend devuelve un token firmado que el frontend guarda y envía automáticamente en el header `Authorization: Bearer <token>` de cada petición (ver `frontend/assets/js/config.js`).
- **Rutas protegidas:** todos los endpoints bajo `/api` requieren token, excepto `POST /api/usuarios/login`, `POST /api/usuarios/registro` y `GET /api/drive/view/:id` (imágenes).
- **Control de roles:** los endpoints de `/api/admin` solo están disponibles para administradores, y cada usuario solo puede ver/editar su propio perfil.
- **Límite de subida** de archivos de 25 MB.

---

## 🧰 Scripts Utilitarios

El proyecto incluye varios scripts de utilidad ubicados en `backend/scripts/`. Ejecútalos desde la carpeta `backend`, por ejemplo: `node scripts/create_admin.js`.

| Comando npm | Descripción |
|--------|-------------|
| `npm start` | Inicia el servidor |
| `npm run dev` | Inicia el servidor con recarga automática (`node --watch`) |
| `npm run check` | Verifica la sintaxis de todos los archivos JS (también corre en GitHub Actions) |
| `npm run create-admin` | Crea un usuario administrador |
| `npm run seed` | Carga datos de prueba |

| Script | Descripción |
|--------|-------------|
| `update_passwords.js` | Encripta las contraseñas de prueba con bcrypt (requiere `--confirm`, solo local) |
| `create_admin.js` | Crea un usuario administrador en la base de datos |
| `migrate_data_to_modular.js` | Migra datos a la estructura modular (unidades/módulos) |
| `migrate_modules.js` | Migración de módulos de contenido |
| `migrate_asistencia.js` | Migración del sistema de asistencia |
| `migrate_driver.js` | Migración de datos del driver |
| `migrate_evaluaciones_drive.js` | Migración de evaluaciones con Google Drive |
| `sync_existing_classes.js` | Sincroniza clases existentes con la nueva estructura |

---

## 📸 Capturas de Pantalla

<p align="center">
  <b>Portal de Acceso (Login)</b><br/>
  <img src="documents/screenshots/01_login.png" alt="Portal de Acceso" width="90%"/>
</p>

<p align="center">
  <b>Dashboard Principal con Gráficos Interactivos (Chart.js)</b><br/>
  <img src="documents/screenshots/02_dashboard.png" alt="Dashboard Principal" width="90%"/>
</p>

<p align="center">
  <b>Estructura Modular del Curso por Unidades</b><br/>
  <img src="documents/screenshots/03_clase_detalle.png" alt="Detalle de Clase" width="90%"/>
</p>

<p align="center">
  <b>Gestión y Consulta de Calificaciones</b><br/>
  <img src="documents/screenshots/04_calificaciones.png" alt="Calificaciones" width="90%"/>
</p>

<p align="center">
  <b>Panel de Administración e Incidencias</b><br/>
  <img src="documents/screenshots/05_admin_panel.png" alt="Panel de Administración" width="90%"/>
</p>

---

## 🗺️ Roadmap

- [x] Autenticación con bcrypt (registro/login)
- [x] CRUD de cursos y clases
- [x] Matrícula de alumnos
- [x] Evaluaciones con porcentaje ponderado
- [x] Calificaciones y promedios automáticos
- [x] Control de asistencia por sesión
- [x] Foros de discusión con anuncios fijados
- [x] Asesorías docente-alumno (individuales y grupales)
- [x] Calendario académico con sincronización de evaluaciones
- [x] Integración con Google Drive para entregas
- [x] Panel de administración completo
- [x] Sistema de notificaciones
- [x] Estructura modular de contenido (unidades/módulos)
- [x] Dashboard con gráficos Chart.js diferenciados por rol
- [x] Anuncios institucionales con niveles de urgencia
- [x] Configuración global dinámica de la plataforma
- [x] Tickets de soporte / incidencias
- [x] Autenticación con JWT y control de acceso por rol
- [ ] Sistema de mensajería directa entre usuarios
- [ ] Exportación de calificaciones a PDF/Excel
- [ ] Modo oscuro en el frontend
- [ ] Tests automatizados (Jest + Supertest)
- [ ] Contenedorización con Docker

---

## 🤝 Contribuciones

¡Las contribuciones son bienvenidas! Por favor lee la [Guía de Contribución](CONTRIBUTING.md) antes de enviar un Pull Request.

1. Haz un Fork del proyecto
2. Crea tu rama de funcionalidad (`git checkout -b feature/NuevaFuncionalidad`)
3. Haz commit de tus cambios (`git commit -m 'Feat: Agregar nueva funcionalidad'`)
4. Haz push a la rama (`git push origin feature/NuevaFuncionalidad`)
5. Abre un Pull Request

---

## 📄 Licencia

Este proyecto está bajo la **Licencia MIT**. Consulta el archivo [LICENSE](LICENSE) para más detalles.

---

<p align="center">
  Desarrollado con ❤️ para la educación virtual
</p>

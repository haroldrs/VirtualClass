# 🏛️ Documentación de Arquitectura — VirtuClass

Este documento describe la arquitectura de software, patrones de diseño y decisiones técnicas implementadas en **VirtuClass**.

---

## 📐 Vista General de la Arquitectura

VirtuClass adopta un patrón **Fullstack Decoupled / API-First** que separa estrictamente la capa de presentación (Frontend) de la capa de lógica de negocio y persistencia (Backend).

```
┌────────────────────────────────────────────────────────┐
│               CAPA DE PRESENTACIÓN                     │
│  Single & Multi-page HTML5 + Vanilla JS + Bootstrap 5  │
└──────────────────────────┬─────────────────────────────┘
                           │ HTTP / JSON (fetch + JWT)
                           ▼
┌────────────────────────────────────────────────────────┐
│               CAPA DE APLICACIÓN                       │
│           Node.js Router & Controllers                 │
└──────────────────────────┬─────────────────────────────┘
                           │ Query Execution (pg)
                           ▼
┌────────────────────────────────────────────────────────┐
│               CAPA DE PERSISTENCIA                     │
│           PostgreSQL Relational DB                     │
└────────────────────────────────────────────────────────┘
```

---

## 🧱 Patrón Modular MVC en el Backend

El backend se organiza en **módulos funcionales independientes** en lugar de carpetas monolíticas globales. Cada módulo agrupa su propio modelo, controlador y enrutador:

```
backend/src/modules/
├── usuarios/
│   ├── usuario.model.js       # Consultas SQL nativas
│   ├── usuario.controller.js  # Lógica de respuesta REST y validación
│   └── usuario.routes.js      # Definición de endpoints /api/usuarios
├── evaluaciones/
├── asistencia/
└── admin/
```

### Ventajas de este enfoque:
1. **Alta Cohesión:** Todo el código referente a una entidad (ej. Asistencia) reside en un solo lugar.
2. **Escalabilidad:** Permite agregar nuevos módulos (ej. Pagos, Videoconferencias) sin alterar la lógica de otros módulos.
3. **Mantenibilidad:** Facilita la detección de errores y la refactorización rápida.

---

## 🗄️ Diseño de Base de Datos y Auto-Migración

El esquema consta de **23 tablas fuertemente normalizadas** (hasta 3FN) con integridad referencial mediante claves foráneas y eliminaciones en cascada donde corresponde.

### Sistema de Auto-Migración Continuo
Al iniciar el backend (`src/config/db.js`), se ejecuta un mecanismo de auto-migración seguro mediante la instrucción SQL `ALTER TABLE ... ADD COLUMN IF NOT EXISTS` y `CREATE TABLE IF NOT EXISTS`.

**Beneficios:**
- Elimina la necesidad de ejecutar scripts de migración manuales en entornos de despliegue continuo (ej. Render/Heroku).
- Garantiza que la base de datos se mantenga sincronizada entre diferentes entornos de desarrollo.

---

## 🔐 Seguridad e Integración de Terceros

1. **Hashing de Contraseñas:** Se utiliza `bcryptjs` con salt rounds para proteger la información sensible de los usuarios.
2. **CORS (Cross-Origin Resource Sharing):** Configurado en Express para restringir o permitir solicitudes según el origen.
3. **Integración con Google Drive API:** Utiliza OAuth2 (`googleapis`) con `Refresh Token` para subir archivos de entregas de evaluaciones directamente al almacenamiento en la nube del sistema, guardando únicamente el identificador y URL en PostgreSQL.

---

## 📊 Métricas y Visualización de Datos

En el frontend, la vista `perfil.html` y los dashboards consumen la API de calificaciones/cursos procesando los arrays de objetos para alimentar gráficos dinámicos con **Chart.js**, permitiendo visualizaciones en tiempo real tanto para alumnos (rendimiento) como para docentes (promedios del curso).

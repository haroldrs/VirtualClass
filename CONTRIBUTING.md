# Guía de Contribución a VirtuClass 🚀

¡Gracias por tu interés en contribuir a **VirtuClass**! Este documento contiene las pautas y buenas prácticas para colaborar en el proyecto.

---

## 📌 Código de Conducta

Nos esforzamos por mantener una comunidad saludable, respetuosa e inclusiva. Por favor, asegúrate de mantener un trato profesional en todos los comentarios, Issues y Pull Requests.

---

## 🛠️ Flujo de Trabajo (Git Workflow)

Utilizamos el flujo de trabajo basado en ramas (`Feature Branch Workflow`):

1. **Haz un Fork** del repositorio principal.
2. **Clona** tu fork localmente:
   ```bash
   git clone https://github.com/tu-usuario/VirtualClass.git
   ```
3. **Crea una nueva rama** descriptiva para tu cambio:
   ```bash
   git checkout -b feature/nueva-funcionalidad
   # o para correcciones:
   git checkout -b fix/corregir-bug-login
   ```
4. **Realiza tus cambios y haz commits** siguiendo nuestras convenciones de mensajes de commit.
5. **Haz Push** a tu repositorio:
   ```bash
   git push origin feature/nueva-funcionalidad
   ```
6. **Abre un Pull Request (PR)** hacia la rama `main` del repositorio principal.

---

## 📝 Convención de Commits

Seguimos una versión simplificada de [Conventional Commits](https://www.conventionalcommits.org/):

- `Feat:` Nueva funcionalidad para el usuario.
- `Fix:` Corrección de un error o bug.
- `Docs:` Cambios únicamente en la documentación.
- `Style:` Cambios de formato, CSS o diseño visual que no afectan la lógica.
- `Refactor:` Reestructuración de código sin cambiar su funcionalidad.
- `Test:` Añadir o corregir pruebas.
- `Chore:` Tareas de mantenimiento o configuración (ej. actualizar dependencias).

**Ejemplo:**
```bash
git commit -m "Feat: Implementar filtro por periodo en la lista de calificaciones"
```

---

## 🏗️ Estándares de Código

### Backend (Node.js & Express)
- Mantén la arquitectura **MVC por módulos** dentro de `backend/src/modules/`.
- Cada módulo debe contar con sus respectivos archivos `routes.js`, `controller.js` y `model.js`.
- Utiliza consultas preparadas con el driver `pg` para prevenir inyecciones SQL.
- Maneja los errores en los controladores usando bloques `try/catch` y respuestas HTTP acordes (200, 400, 404, 500).

### Frontend (HTML + JS Vanilla + Bootstrap)
- Nombres de clases y utilidades acordes a Bootstrap 5.3.
- Las peticiones HTTP deben centralizarse mediante `fetch` usando `API_BASE_URL` (definida en `frontend/assets/js/config.js`) y manejando respuestas asíncronas (`async/await`).
- Mantén la lógica de interfaz separada de las llamadas a API utilizando funciones utilitarias en `assets/js/utils.js`.

---

## 🧪 Pruebas Locales

Antes de enviar un Pull Request, asegúrate de:
1. Verificar que el servidor inicie correctamente con `npm start` en `backend/`.
2. Probar que no haya errores en la consola del navegador al navegar por el frontend.
3. Verificar que las tablas o migraciones no rompan el schema existente en `database.sql`.

---

## ❓ ¿Tienes Dudas?

Si encuentras un bug o deseas proponer una mejora, abre un **Issue** en GitHub detallando el comportamiento esperado y los pasos para reproducirlo.

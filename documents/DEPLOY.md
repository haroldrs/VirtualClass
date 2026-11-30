# 🚀 Guía de despliegue gratuito

La base de datos PostgreSQL **gratuita de Render vence a los 30 días**. En cambio, el *Web Service* (backend) y el *Static Site* (frontend) gratuitos de Render **no vencen**: el backend solo se "duerme" tras 15 minutos sin uso y tarda unos segundos en despertar.

La solución es **mantener el backend en Render y mover la base de datos a un proveedor gratuito que no vence**:

| Proveedor | Plan gratuito | ¿Vence? |
|---|---|---|
| **[Neon](https://neon.tech)** (recomendado) | 0.5 GB, PostgreSQL 16 | No (se suspende sin uso y despierta solo) |
| **[Supabase](https://supabase.com)** | 500 MB | No, pero pausa el proyecto tras 1 semana sin actividad (se reactiva desde el panel) |

> Los límites pueden cambiar; revisa la página de precios de cada proveedor.

---

## Paso 1 — Crear la base de datos en Neon

1. Crea una cuenta en [neon.tech](https://neon.tech) (puedes entrar con GitHub).
2. Crea un proyecto nuevo (región sugerida: la más cercana a la región de tu servicio de Render, por ejemplo *US East* u *Oregon*).
3. En **Dashboard → Connection string** copia la URL. Se ve así:
   ```
   postgresql://usuario:password@ep-xxxx.us-east-2.aws.neon.tech/neondb?sslmode=require
   ```

## Paso 2 — Cargar las tablas y los datos de prueba

Necesitas `psql` (viene con PostgreSQL). Desde la raíz del proyecto:

```bash
psql "postgresql://usuario:password@ep-xxxx.neon.tech/neondb?sslmode=require" -f backend/database.sql
```

> También puedes abrir el **SQL Editor** de Neon, pegar el contenido de `backend/database.sql` y ejecutarlo.

Las tablas que faltan (anuncios, notificaciones, configuración, etc.) se crean solas la primera vez que arranca el backend (auto-migración en `backend/src/config/db.js`).

## Paso 3 — Preparar contraseñas y administrador

Crea `backend/.env` con la URL de Neon:

```env
DATABASE_URL=postgresql://usuario:password@ep-xxxx.neon.tech/neondb?sslmode=require
JWT_SECRET=una_clave_larga_y_aleatoria
ADMIN_PASSWORD=una_contraseña_segura_para_el_admin
```

Luego, desde la carpeta `backend`:

```bash
npm install
node scripts/update_passwords.js --confirm   # solo en una base NUEVA: deja a los usuarios de prueba con "hash123"
npm run create-admin                         # crea admin@virtualclass.com con ADMIN_PASSWORD
```

## Paso 4 — Conectar Render a la nueva base

En Render → tu **Web Service** del backend → **Environment**:

1. Agrega `DATABASE_URL` con la URL de Neon.
2. Agrega `JWT_SECRET` (valor largo y aleatorio). Puedes generarlo con:
   ```bash
   node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
   ```
3. Borra las variables antiguas `DB_USER`, `DB_PASSWORD`, `DB_HOST`, `DB_PORT` y `DB_NAME` (ya no se usan si existe `DATABASE_URL`).
4. (Opcional) En **Settings → Health Check Path** escribe `/health`.
5. Guarda: Render volverá a desplegar el servicio. En los logs deberías ver
   `✅ Conexión a la base de datos PostgreSQL exitosa`.

Si tu servicio de Render tiene otra URL distinta a `https://virtualclass-sm1i.onrender.com`, cámbiala en **`frontend/assets/js/config.js`** (constante `PRODUCTION_API_URL`).

---

## Desarrollo local (sin depender de la nube)

Opción A: con Docker (lo más fácil):

```bash
docker compose up -d
```

Esto crea la base `DB_VirtualClass` y carga `backend/database.sql`. En `backend/.env`:

```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/DB_VirtualClass
JWT_SECRET=desarrollo
```

Opción B: con PostgreSQL instalado en tu PC (ver el [README](../README.md#-instalación-y-configuración)).

### 🐧 En Fedora

**Node.js y Git:**

```bash
sudo dnf install nodejs git
```

**Opción A con Podman** (Fedora trae Podman en lugar de Docker):

```bash
sudo dnf install podman-compose
podman-compose up -d
```

**Opción B con PostgreSQL nativo:**

```bash
sudo dnf install postgresql-server postgresql
sudo postgresql-setup --initdb
sudo systemctl enable --now postgresql
sudo -u postgres psql -c "ALTER USER postgres PASSWORD 'postgres';"
sudo -u postgres psql -c 'CREATE DATABASE "DB_VirtualClass";'
```

Fedora configura PostgreSQL para aceptar solo usuarios del sistema (`ident`), así que el backend no podrá conectarse con contraseña hasta que lo cambies. Edita `/var/lib/pgsql/data/pg_hba.conf` y, en las líneas `host` de `127.0.0.1/32` y `::1/128`, cambia `ident` por `scram-sha-256`. Luego:

```bash
sudo systemctl restart postgresql
psql -h localhost -U postgres -d DB_VirtualClass -f backend/database.sql
```

Y en `backend/.env`: `DATABASE_URL=postgresql://postgres:postgres@localhost:5432/DB_VirtualClass`

Después:

```bash
cd backend
npm install
node scripts/update_passwords.js --confirm
npm run create-admin
npm run dev
```

Y sirve el frontend (detecta `localhost` y usa el backend local automáticamente):

```bash
npx serve frontend
```

Usuarios de prueba: `agomez@edu.com` (alumno) y `cmendoza@edu.com` (docente), contraseña `hash123`; admin `admin@virtualclass.com`.

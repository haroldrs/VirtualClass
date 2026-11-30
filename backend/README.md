# VirtuClass — Backend

API REST de VirtuClass (Node.js + Express 5 + PostgreSQL).

La guía completa de instalación, variables de entorno, endpoints y despliegue en Render está en el [README principal](../README.md).

## Inicio rápido

```bash
cd backend
npm install
cp .env.example .env   # y edita los valores (BD, JWT_SECRET, Google Drive)
npm run dev            # servidor con recarga automática en http://localhost:3000
```

## Estructura

```
backend/
├── src/
│   ├── index.js          # Arranca el servidor
│   ├── app.js            # Express: middlewares, autenticación, rutas y manejo de errores
│   ├── config/db.js      # Conexión a PostgreSQL + auto-migración
│   ├── middlewares/      # auth.js (JWT y roles)
│   ├── utils/drive.js    # Google Drive API
│   └── modules/          # Un módulo por dominio: *.routes.js, *.controller.js, *.model.js
├── scripts/              # Scripts utilitarios (crear admin, seed, migraciones)
├── database.sql          # Esquema + datos de prueba
└── schema_completo.sql   # Esquema completo
```

## Scripts

| Comando | Descripción |
|---|---|
| `npm start` | Inicia el servidor |
| `npm run dev` | Inicia con recarga automática |
| `npm run check` | Verifica la sintaxis de todos los JS del proyecto |
| `npm run create-admin` | Crea un usuario administrador |
| `npm run seed` | Carga datos de prueba |

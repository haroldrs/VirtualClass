const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

const { verificarToken, soloAdmin } = require('./middlewares/auth');

// --- Rutas ---
const usuarioRoutes = require('./modules/usuarios/usuario.routes');
const cursoRoutes = require('./modules/cursos/curso.routes');
const claseRoutes = require('./modules/clase/clase.routes');
const recursosRoutes = require('./modules/recursos/recursos.routes');
const calificacionesRoutes = require('./modules/calificaciones/calificaciones.routes');
const asistenciaRoutes = require('./modules/asistencia/asistencia.routes');
const evaluacionesRoutes = require('./modules/evaluaciones/evaluaciones.routes');
const forosRoutes = require('./modules/foros/foro.routes');
const calendarioRoutes = require('./modules/calendario/calendario.routes');
const gruposRoutes = require('./modules/grupos/grupo.routes');
const asesoriasRoutes = require('./modules/asesorias/asesoria.routes');
const adminRoutes = require('./modules/admin/admin.routes');
const adminController = require('./modules/admin/admin.controller');
const modularRoutes = require('./modules/clase/modular.routes');
const anuncioRoutes = require('./modules/anuncios/anuncio.routes');
const driveRoutes = require('./modules/drive/drive.routes');
const notificacionRoutes = require('./modules/notificaciones/notificacion.routes');

const app = express();

// --- Middlewares básicos ---
// CORS_ORIGIN permite restringir qué dominios pueden llamar a la API
// (ej: "https://mi-frontend.onrender.com,http://localhost:5500"). Si no se define, se permite cualquiera.
const corsOrigins = process.env.CORS_ORIGIN
    ? process.env.CORS_ORIGIN.split(',').map((o) => o.trim())
    : '*';
app.use(cors({ origin: corsOrigins }));
app.use(express.json({ limit: '2mb' }));

// --- Rutas públicas ---
app.get('/', (req, res) => {
    res.send('¡Servidor Backend de VirtuClass funcionando correctamente!');
});

// Endpoint de salud (útil para el "Health Check Path" de Render)
app.get('/health', (req, res) => {
    res.json({ status: 'ok', uptime: process.uptime() });
});

// --- Autenticación ---
// Todo lo que está bajo /api requiere token, excepto login, registro y el
// proxy de imágenes de Drive (las etiquetas <img> no pueden enviar headers).
const RUTAS_PUBLICAS = [
    { method: 'POST', path: '/usuarios/login' },
    { method: 'POST', path: '/usuarios/registro' },
];
app.use('/api', (req, res, next) => {
    if (req.method === 'OPTIONS') return next();
    const esPublica = RUTAS_PUBLICAS.some((r) => r.method === req.method && r.path === req.path)
        || (req.method === 'GET' && req.path.startsWith('/drive/view/'));
    return esPublica ? next() : verificarToken(req, res, next);
});

// --- Rutas de la API ---
app.use('/api/usuarios', usuarioRoutes);
app.use('/api/cursos', cursoRoutes);
app.use('/api/clase', claseRoutes);
app.use('/api/recursos', recursosRoutes);
app.use('/api/calificaciones', calificacionesRoutes);
app.use('/api/asistencia', asistenciaRoutes);
app.use('/api/evaluaciones', evaluacionesRoutes);
app.use('/api/foros', forosRoutes);
app.use('/api/calendario', calendarioRoutes);
app.use('/api/grupos', gruposRoutes);
app.use('/api/asesorias', asesoriasRoutes);
// La configuración institucional la leen todos los usuarios (página de inicio);
// el resto del panel de administración es exclusivo para administradores.
app.get('/api/admin/config', adminController.getConfig);
app.use('/api/admin', soloAdmin, adminRoutes);
app.use('/api/modular', modularRoutes);
app.use('/api/anuncios', anuncioRoutes);
app.use('/api/drive', driveRoutes);
app.use('/api/notificaciones', notificacionRoutes);

// --- 404 para rutas de API inexistentes ---
app.use('/api', (req, res) => {
    res.status(404).json({ mensaje: `Ruta no encontrada: ${req.method} ${req.originalUrl}` });
});

// --- Manejador global de errores ---
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
    console.error('❌ Error no controlado:', err);
    const status = err.status || err.statusCode || 500;
    res.status(status).json({ mensaje: status === 500 ? 'Error interno del servidor' : err.message });
});

module.exports = app;

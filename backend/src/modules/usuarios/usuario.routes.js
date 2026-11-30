const express = require('express');
const router = express.Router();
const usuarioController = require('./usuario.controller');
const { esAdmin } = require('../../middlewares/auth');

// Un usuario solo puede ver/modificar su propia cuenta (los administradores, cualquiera)
const soloPropioOAdmin = (req, res, next) => {
    if (String(req.usuario.id_usuario) === String(req.params.id) || esAdmin(req.usuario)) return next();
    return res.status(403).json({ mensaje: 'No tienes permiso para acceder a esta cuenta.' });
};

// Definimos la ruta para el registro
router.post('/registro', usuarioController.registrarUsuario);
// Definimos la ruta para el login
router.post('/login', usuarioController.loginUsuario);

// Obtener perfil de usuario
router.get('/:id', soloPropioOAdmin, usuarioController.obtenerPerfil);

// Actualizar perfil de usuario
router.put('/:id', soloPropioOAdmin, usuarioController.actualizarPerfil);

// Cambiar contraseña
router.put('/:id/password', soloPropioOAdmin, usuarioController.cambiarContrasena);

// Crear incidencia / ticket de soporte
router.post('/:id/incidencias', soloPropioOAdmin, usuarioController.crearIncidencia);

module.exports = router;
const crypto = require('crypto');
const jwt = require('jsonwebtoken');

// Si no se define JWT_SECRET (por ejemplo, en Render), se genera uno aleatorio
// al arrancar. Funciona, pero todas las sesiones se cierran cada vez que el
// servidor se reinicia, así que en producción conviene definirlo.
let JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
    JWT_SECRET = crypto.randomBytes(48).toString('hex');
    console.warn('⚠️  JWT_SECRET no está definido. Se generó uno temporal: las sesiones se perderán al reiniciar el servidor.');
}

const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '8h';

const generarToken = (usuario) => jwt.sign(
    { id_usuario: usuario.id_usuario, rol: usuario.rol },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN }
);

// Exige un token válido en el header "Authorization: Bearer <token>"
const verificarToken = (req, res, next) => {
    const header = req.headers.authorization || '';
    const [tipo, token] = header.split(' ');

    if (tipo !== 'Bearer' || !token) {
        return res.status(401).json({ mensaje: 'No autenticado. Inicia sesión nuevamente.' });
    }

    try {
        req.usuario = jwt.verify(token, JWT_SECRET);
        return next();
    } catch (error) {
        return res.status(401).json({ mensaje: 'Sesión inválida o expirada. Inicia sesión nuevamente.' });
    }
};

const esAdmin = (usuario) => Boolean(usuario && usuario.rol && usuario.rol.toLowerCase().includes('admin'));

// Solo permite el paso a usuarios con rol Administrador
const soloAdmin = (req, res, next) => {
    if (!esAdmin(req.usuario)) {
        return res.status(403).json({ mensaje: 'Acceso restringido a administradores.' });
    }
    return next();
};

module.exports = { generarToken, verificarToken, soloAdmin, esAdmin };

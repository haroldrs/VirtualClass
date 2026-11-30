const bcrypt = require('bcryptjs');
const pool = require('../src/config/db');

// ⚠️ PELIGRO: este script reemplaza la contraseña de TODOS los usuarios.
// Solo debe usarse en una base de datos local de pruebas.
if (!process.argv.includes('--confirm')) {
    console.error('Este script cambia la contraseña de TODOS los usuarios a "hash123".');
    console.error('Si estás seguro (solo en entorno de pruebas), ejecútalo con: node scripts/update_passwords.js --confirm');
    process.exit(1);
}

async function updatePasswords() {
    try {
        console.log('Generando hash para la contraseña "hash123"...');
        const salt = await bcrypt.genSalt(10);
        const hash = await bcrypt.hash('hash123', salt);
        
        console.log('Actualizando contraseñas en la base de datos...');
        await pool.query('UPDATE USUARIO SET CONTRASENA = $1', [hash]);
        
        console.log('✅ ¡Éxito! Ahora todos los usuarios de prueba tienen la contraseña encriptada correctamente.');
        console.log('Ya puedes iniciar sesión con: cmendoza@edu.com / hash123');
        process.exit(0);
    } catch (error) {
        console.error('Error al actualizar:', error);
        process.exit(1);
    }
}

updatePasswords();

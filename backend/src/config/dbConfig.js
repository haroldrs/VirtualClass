// Construye la configuración de conexión a PostgreSQL a partir de las variables de entorno.
//
// Opción 1 (recomendada para la nube: Neon, Supabase, Render, Railway...):
//   DATABASE_URL=postgresql://usuario:password@host:5432/basededatos?sslmode=require
//
// Opción 2 (variables separadas, típico en local):
//   DB_USER, DB_PASSWORD, DB_HOST, DB_PORT, DB_NAME
//
// SSL: se activa automáticamente si el host no es local. Se puede forzar con DB_SSL=true/false.
require('dotenv').config({ path: require('path').resolve(__dirname, '../../.env') });

const HOSTS_LOCALES = ['localhost', '127.0.0.1', 'db', ''];

const obtenerHost = () => {
    if (process.env.DATABASE_URL) {
        try {
            return new URL(process.env.DATABASE_URL).hostname;
        } catch (e) {
            return '';
        }
    }
    return process.env.DB_HOST || '';
};

const usarSSL = () => {
    if (process.env.DB_SSL === 'true') return true;
    if (process.env.DB_SSL === 'false') return false;
    return !HOSTS_LOCALES.includes(obtenerHost());
};

const getPoolConfig = () => {
    const ssl = usarSSL() ? { rejectUnauthorized: false } : false;

    if (process.env.DATABASE_URL) {
        // Se quita "sslmode" de la URL para que la opción ssl de abajo tenga prioridad
        const url = new URL(process.env.DATABASE_URL);
        url.searchParams.delete('sslmode');
        url.searchParams.delete('channel_binding');
        return { connectionString: url.toString(), ssl };
    }

    return {
        user: process.env.DB_USER,
        host: process.env.DB_HOST,
        database: process.env.DB_NAME,
        password: process.env.DB_PASSWORD,
        port: process.env.DB_PORT,
        ssl,
    };
};

module.exports = { getPoolConfig };

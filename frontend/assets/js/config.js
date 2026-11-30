// assets/js/config.js
// Configuración global del frontend. Debe cargarse ANTES que cualquier otro script.

// URL del backend en producción (Render). Si cambias de servidor, edita solo esta línea.
const PRODUCTION_API_URL = 'https://virtualclass-sm1i.onrender.com';

// En local (localhost / 127.0.0.1 / abriendo el HTML directo) se usa el backend local.
const IS_LOCAL_ENV = ['localhost', '127.0.0.1', ''].includes(window.location.hostname)
    || window.location.protocol === 'file:';

const API_BASE_URL = IS_LOCAL_ENV ? 'http://localhost:3000' : PRODUCTION_API_URL;

// --- Autenticación (JWT) ---
// El token se guarda al iniciar sesión y se envía automáticamente en cada
// petición al backend mediante un "wrapper" de fetch, así no es necesario
// modificar cada llamada fetch() de la aplicación.
function getAuthToken() {
    return localStorage.getItem('token');
}

(function instalarFetchConToken() {
    const originalFetch = window.fetch.bind(window);

    window.fetch = async (input, init = {}) => {
        const url = typeof input === 'string' ? input : (input && input.url) || '';
        const esPeticionApi = url.startsWith(API_BASE_URL) || url.startsWith('/api');
        const token = getAuthToken();

        if (esPeticionApi && token) {
            const headers = new Headers(init.headers || (input instanceof Request ? input.headers : undefined));
            if (!headers.has('Authorization')) {
                headers.set('Authorization', `Bearer ${token}`);
            }
            init = { ...init, headers };
        }

        const response = await originalFetch(input, init);

        // Sesión expirada o token inválido: volver al login
        const esLogin = url.includes('/api/usuarios/login') || url.includes('/api/usuarios/registro');
        if (esPeticionApi && response.status === 401 && !esLogin) {
            localStorage.removeItem('usuario');
            localStorage.removeItem('token');
            if (!/(index|login|registro)\.html$/.test(window.location.pathname)) {
                alert('Tu sesión ha expirado. Vuelve a iniciar sesión.');
                window.location.href = 'index.html';
            }
        }

        return response;
    };
})();

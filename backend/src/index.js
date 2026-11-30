const app = require('./app');

// Al importar db.js se conecta a PostgreSQL y ejecuta la auto-migración
require('./config/db');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});

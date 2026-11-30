const { Pool } = require('pg');
require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });

const { getPoolConfig } = require('../src/config/dbConfig');
const pool = new Pool(getPoolConfig());

const migrateEvaluacionesDrive = async () => {
    try {
        console.log('🔄 Actualizando la tabla EVALUACION para soportar adjuntos de Google Drive...');

        await pool.query(`ALTER TABLE EVALUACION ADD COLUMN IF NOT EXISTS ARCHIVO_URL VARCHAR(255)`);
        await pool.query(`ALTER TABLE EVALUACION ADD COLUMN IF NOT EXISTS DRIVE_FILE_ID VARCHAR(255)`);
        await pool.query(`ALTER TABLE EVALUACION ADD COLUMN IF NOT EXISTS DRIVE_URL VARCHAR(255)`);

        console.log('✔️ Columnas ARCHIVO_URL, DRIVE_FILE_ID y DRIVE_URL añadidas a EVALUACION.');
        console.log('\n🎉 ¡Migración completada!');

    } catch (error) {
        console.error('❌ Error durante la migración:', error);
    } finally {
        pool.end();
    }
};

migrateEvaluacionesDrive();

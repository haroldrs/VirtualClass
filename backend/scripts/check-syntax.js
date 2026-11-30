// Verifica la sintaxis de todos los archivos .js del proyecto (backend y frontend)
// sin ejecutarlos. Uso: npm run check
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const IGNORAR = new Set(['node_modules', '.git']);

const archivos = [];
const recorrer = (dir) => {
    for (const entrada of fs.readdirSync(dir, { withFileTypes: true })) {
        if (IGNORAR.has(entrada.name)) continue;
        const ruta = path.join(dir, entrada.name);
        if (entrada.isDirectory()) recorrer(ruta);
        else if (entrada.name.endsWith('.js')) archivos.push(ruta);
    }
};
recorrer(path.join(ROOT, 'backend'));
recorrer(path.join(ROOT, 'frontend'));

let errores = 0;
for (const archivo of archivos) {
    try {
        execFileSync(process.execPath, ['--check', archivo], { stdio: 'pipe' });
    } catch (error) {
        errores++;
        console.error(`❌ ${path.relative(ROOT, archivo)}\n${error.stderr.toString()}`);
    }
}

console.log(`${archivos.length - errores}/${archivos.length} archivos sin errores de sintaxis.`);
process.exit(errores ? 1 : 0);

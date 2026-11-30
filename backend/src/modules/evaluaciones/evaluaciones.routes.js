const express = require('express');
const router = express.Router();
const evaluacionesController = require('./evaluaciones.controller');
const multer = require('multer');
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 25 * 1024 * 1024 } }) // máx. 25 MB por archivo;

router.get('/:idClase/:idUsuario', evaluacionesController.listar);
router.post('/entrega', upload.single('archivo'), evaluacionesController.entregar);
router.delete('/entrega/:idEvaluacion/:idUsuario', evaluacionesController.eliminarEntrega);
router.post('/:idClase', evaluacionesController.crear);
router.put('/:idEvaluacion', upload.single('archivo'), evaluacionesController.actualizar);
router.delete('/:idEvaluacion', evaluacionesController.eliminar);
router.get('/entregas/:idEvaluacion/:idClase', evaluacionesController.listarEntregas);

module.exports = router;

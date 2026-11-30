const express = require('express');
const router = express.Router();
const recursosController = require('./recursos.controller');
const multer = require('multer');

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 25 * 1024 * 1024 } }) // máx. 25 MB por archivo;

router.get('/:idClase', recursosController.listarRecursos);
router.post('/:idClase', upload.single('archivo'), recursosController.nuevoRecurso);
router.delete('/:idRecurso', recursosController.borrarRecurso);

module.exports = router;

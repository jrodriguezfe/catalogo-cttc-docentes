// /backend/src/routes/docentes.js

const express = require('express');
const router = express.Router();
const docenteController = require('../controllers/docenteController');
const checkAuth = require('../middleware/authMiddleware'); 

// RUTA PÚBLICA (LECTURA)
// GET /api/docentes
router.get('/docentes', docenteController.getAllDocentes); 

// RUTAS PROTEGIDAS (CREATE, UPDATE, DELETE)

// RUTA POST (Crear)
// POST /api/docentes
router.post('/docentes', checkAuth, docenteController.createDocente);

// RUTA PUT (Actualizar)
// PUT /api/docentes/:id
router.put('/docentes/:id', checkAuth, docenteController.updateDocente); 

// RUTA DELETE (Eliminar)
// DELETE /api/docentes/:id
router.delete('/docentes/:id', checkAuth, docenteController.deleteDocente); 

module.exports = router;
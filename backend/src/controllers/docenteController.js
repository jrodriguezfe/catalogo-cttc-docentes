// /backend/src/controllers/docenteController.js

const admin = require('firebase-admin');
const db = admin.firestore();
const collectionName = 'docentes'; 

// 1. OBTENER TODOS LOS DOCENTES (GET /api/docentes) - PÚBLICA
exports.getAllDocentes = async (req, res) => {
    try {
        const snapshot = await db.collection(collectionName).get();
        
        const docentes = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data() 
        }));

        res.status(200).json(docentes);
    } catch (error) {
        console.error('Error al obtener los docentes:', error);
        res.status(500).json({ 
            error: 'Fallo interno del servidor al cargar el catálogo.',
            details: error.message
        });
    }
};

// 2. CREAR UN NUEVO DOCENTE (POST /api/docentes) - PROTEGIDA
exports.createDocente = async (req, res) => {
    const nuevoDocente = req.body; 

    // CORRECCIÓN: Validar con los nombres de campo REALES de la base de datos (NOMBRES, ESPECIALIDAD)
    if (!nuevoDocente.NOMBRES || !nuevoDocente.ESPECIALIDAD) {
        return res.status(400).json({ error: 'Faltan campos esenciales: NOMBRES y ESPECIALIDAD.' });
    }

    try {
        const docRef = await db.collection(collectionName).add(nuevoDocente);
        
        res.status(201).json({ 
            message: 'Docente creado con éxito.',
            id: docRef.id,
            ...nuevoDocente
        });
    } catch (error) {
        console.error('Error al crear el docente:', error);
        res.status(500).json({ error: 'Fallo interno del servidor al crear el docente.' });
    }
};

// 3. ACTUALIZAR UN DOCENTE EXISTENTE (PUT /api/docentes/:id) - PROTEGIDA
exports.updateDocente = async (req, res) => {
    const docenteId = req.params.id; 
    const datosActualizados = req.body; 

    // Verificación básica de datos y ID
    if (!docenteId) {
        return res.status(400).json({ error: 'ID de docente no proporcionado en la URL.' });
    }
    if (!datosActualizados || Object.keys(datosActualizados).length === 0) {
        return res.status(400).json({ error: 'No se proporcionaron datos para actualizar.' });
    }
    
    // NOTA: No es necesario eliminar datosActualizados.id aquí si usamos docRef.set(..., {merge: true})
    // ya que set() con merge lo ignorará o lo sobrescribirá sin causar una excepción fatal.

    try {
        const docRef = db.collection(collectionName).doc(docenteId);
        
        // 🔑 ESTRATEGIA FINAL: Usar SET con MERGE: TRUE
        // 1. merge: true asegura que solo se sobrescriban los campos proporcionados.
        // 2. set() es más flexible que update() si hay problemas de datos.
        await docRef.set(datosActualizados, { merge: true });
        
        res.status(200).json({ 
            message: `Docente con ID ${docenteId} actualizado con éxito.`,
            id: docenteId,
            ...datosActualizados
        });
    } catch (error) {
        // Log del error real en la consola del Backend para la última línea de defensa
        console.error(`🔴 ERROR CRÍTICO FIRESTORE (PUT) [ID: ${docenteId}]:`, error); 
        
        res.status(500).json({ 
            error: 'Error al actualizar. Token o permisos inválidos.',
            details: error.message 
        });
    }
};

// 4. ELIMINAR UN DOCENTE (DELETE /api/docentes/:id) - PROTEGIDA
exports.deleteDocente = async (req, res) => {
    const docenteId = req.params.id;

    try {
        const docRef = db.collection(collectionName).doc(docenteId);
        const doc = await docRef.get();

        if (!doc.exists) {
            return res.status(404).json({ error: 'Docente no encontrado.' });
        }
        
        await docRef.delete();
        
        res.status(200).json({ message: `Docente con ID ${docenteId} eliminado con éxito.` });
    } catch (error) {
        console.error(`Error al eliminar el docente ${docenteId}:`, error);
        res.status(500).json({ error: 'Fallo interno del servidor al eliminar el docente.' });
    }
};
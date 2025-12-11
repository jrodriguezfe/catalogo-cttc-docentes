const admin = require('firebase-admin');

const checkAuth = async (req, res, next) => {
    // 1. Obtener el token del encabezado 'Authorization'
    const idToken = req.headers.authorization ? req.headers.authorization.split('Bearer ')[1] : null;

    if (!idToken) {
        return res.status(401).send({ error: 'No autorizado. Token no proporcionado.' });
    }

    try {
        // 2. VERIFICAR el token usando el Admin SDK (¡Crucial!)
        const decodedToken = await admin.auth().verifyIdToken(idToken);
        
        // El token es válido, continuar
        req.user = decodedToken; // Opcional: Adjuntar datos del usuario
        next();
    } catch (error) {
        // Token inválido o expirado
        res.status(403).send({ error: 'Acceso prohibido. Token inválido o expirado.' });
    }
};

module.exports = checkAuth;
// 1. Importar librerías
const express = require('express');
const cors = require('cors');
const admin = require('firebase-admin');

// 2. Inicializar Express y configurar el puerto
const app = express();
const port = 3001; // Usamos un puerto diferente al de React (típicamente 3000)

// 3. Middlewares: CORS y JSON
// CORS permite que el Frontend (en otro puerto/dominio) se comunique con este Backend
app.use(cors({
    origin: 'http://localhost:5173' // Cambia esto al dominio de tu Frontend en producción
}));
// Permite que Express lea el cuerpo de las peticiones JSON
app.use(express.json());

// 4. Inicializar Firebase Admin SDK (¡AQUÍ NECESITAS TUS CREDENCIALES!)
// Reemplaza './ruta/a/tu/clave-de-servicio.json' con la ruta real de tu archivo de clave
try {
    const serviceAccount = require('../clave-de-servicio.json'); 
    
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount)
      // No necesitas databaseURL si solo usas Firestore
    });
    console.log('Firebase Admin SDK inicializado correctamente.');
} catch (e) {
    console.error('Error al inicializar Firebase Admin SDK. Asegúrate de que el archivo de clave de servicio exista y sea válido.', e);
}


// --- 5. Definición de Rutas ---

// Ruta de prueba (Endpoint de saludo)
app.get('/', (req, res) => {
  res.send('Servidor API para el catálogo de docentes está funcionando.');
});

// ¡Aquí es donde incluirás tus rutas protegidas como /api/docentes!
const docenteRoutes = require('./routes/docentes'); // <--- DESCOMENTADA
app.use('/api', docenteRoutes); // <--- DESCOMENTADA. Esto le dice a Express: "Usa el archivo docenteRoutes para todas las URLs que empiecen por /api"


// 6. Iniciar el servidor
app.listen(port, () => {
  console.log(`🚀 Servidor Express escuchando en http://localhost:${port}`);
});
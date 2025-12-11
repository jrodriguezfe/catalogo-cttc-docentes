// /frontend/src/firebase-config.js (Actualizado a Firebase v9 Modular)

// Importa las funciones individuales necesarias
import { initializeApp } from 'firebase/app';
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';

// Tu configuración es correcta
const firebaseConfig = {
    apiKey: "AIzaSyBqmHPwfCeDucSMykNdgVBFlaUe3V1P0Bg",
    authDomain: "catalogo-cttc-docente.firebaseapp.com",
    projectId: "catalogo-cttc-docente",
    storageBucket: "catalogo-cttc-docente.firebasestorage.app",
    messagingSenderId: "794068355676",
    appId: "1:794068355676:web:5e361e87d7f31d5256f499"
};

// 1. Inicializa la aplicación (No se requiere el chequeo if (!firebase.apps.length))
const app = initializeApp(firebaseConfig);

// 2. Obtiene el servicio de Autenticación a partir de la app
export const auth = getAuth(app);

// 3. Exporta las funciones clave que usaremos en los componentes
export { onAuthStateChanged, signInWithEmailAndPassword, signOut };

// Ya no exportamos 'firebase' como un objeto global.
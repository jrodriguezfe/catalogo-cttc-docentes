import React, { useEffect, useState } from 'react';
import { Container, Spinner } from 'react-bootstrap';
// AJUSTE CLAVE: Se importa la función signOut para pasarla al Dashboard
import { 
    auth, 
    onAuthStateChanged, 
    signInWithEmailAndPassword,
    signOut // <-- 1. IMPORTAR signOut
} from '../firebase-config'; 
import { setAuthToken } from '../services/docentesApi';
import LoginForm from '../components/LoginForm'; 
import AdminDashboard from '../components/AdminDashboard'; 
import { Link } from 'react-router-dom';

// ❌ SE ELIMINAN O COMENTAN LOS ESTILOS INLINE DE JS para usar los estilos CSS globales.
/*
const styles = {
    background: {
        backgroundColor: '#121212',
        minHeight: '100vh',
        color: '#E0E0E0',
        fontFamily: 'monospace',
    },
    neonGreen: {
        color: '#00ff41',
    },
};
*/

const AdminPage = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [authError, setAuthError] = useState(null);

    // Lógica de monitoreo de sesión: Obtiene el token de seguridad
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            setUser(currentUser);
            if (currentUser) {
                const token = await currentUser.getIdToken();
                setAuthToken(token);
                setAuthError(null);
            } else {
                // El usuario ha cerrado sesión. El estado se actualiza a null.
                setAuthToken(null);
            }
            setLoading(false);
        });
        return () => unsubscribe();
    }, []);

    // Función de Login: Usa la sintaxis v9 (signInWithEmailAndPassword(auth, email, password))
    const handleLogin = async (email, password) => {
        try {
            await signInWithEmailAndPassword(auth, email, password); 
            setAuthError(null);
        } catch (e) {
            setAuthError(`Error de autenticación: ${e.message}`);
        }
    };

    if (loading) {
        return (
            // Se eliminaron las clases de estilo
            <div>
                {/* Se eliminaron las clases de estilo */}
                <Spinner animation="border" /> 
            </div>
        );
    }

    return (
        // Se eliminó la clase de estilo
        <div> 
            <Container>
                {/* Se eliminaron las clases de estilo */}
                <h1>Panel de Administración CTTC</h1>
                
                {user ? (
                    // 🔑 Muestra el Dashboard si está logueado
                    <AdminDashboard 
                        user={user} 
                        auth={auth} 
                        signOut={signOut}
                    /> 
                ) : (
                    // 🔒 Muestra el Formulario de Login si no está logueado
                    <>
                        {/* Se eliminó la clase de estilo */}
                        <p>Inicia sesión con tu cuenta de administrador para gestionar los perfiles.</p>
                        <LoginForm onLogin={handleLogin} error={authError} />
                    </>
                )}
                <div className="mt-4">
                    {/* Se eliminó la clase de estilo */}
                    <Link to="/">← Volver al Catálogo Público</Link>
                </div>
            </Container>
        </div>
    );
};
export default AdminPage;
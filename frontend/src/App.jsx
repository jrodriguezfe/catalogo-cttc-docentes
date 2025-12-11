import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// Se mantiene aquí la importación directa de los estilos base de Bootstrap
import 'bootstrap/dist/css/bootstrap.min.css'; 

// 1. IMPORTACIÓN CRÍTICA: Estilos de layout de App.css
import './App.css'; 

// Importación de Vistas y Componentes
import HomePage from './pages/HomePage'; // Vista Pública: Catálogo
import AdminPage from './pages/AdminPage'; // Vista Privada: Login y Dashboard

// Importación de Lógica de Sesión (se mantiene por convención, aunque usada en AdminPage)
import { auth, onAuthStateChanged } from './firebase-config';
import { setAuthToken } from './services/docentesApi';


// Componente principal que define las rutas
function App() {
  return (
    <Router>
        {/* 2. INTEGRACIÓN: Aplica la clase de layout para que ocupe 100vh */}
        <div className="app-container">
          <Routes>
            {/* Ruta principal (/) - Vista pública, responsive, diseño tecnológico */}
            <Route path="/" element={<HomePage />} /> 
            
            {/* Ruta de Administración (/admin) - Requiere login, contiene el CRUD Dashboard */}
            <Route path="/admin" element={<AdminPage />} /> 
          </Routes>
        </div>
    </Router>
  );
}

export default App;
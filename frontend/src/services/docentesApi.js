import axios from 'axios';

const BASE_URL = 'http://localhost:3001/api';

const api = axios.create({
    baseURL: BASE_URL
});

// Función CLAVE: Adjunta el ID Token del usuario al encabezado de las peticiones
export const setAuthToken = (token) => {
    if (token) {
        api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
        delete api.defaults.headers.common['Authorization'];
    }
};

// --- Funciones CRUD ---

// 1. LECTURA PÚBLICA (GET)
export const getAllDocentes = () => {
    return api.get('/docentes'); // Llama a http://localhost:3001/api/docentes
};

// 2. CREACIÓN PROTEGIDA (POST)
export const createDocente = (docenteData) => {
    // Usa el token que se haya configurado previamente con setAuthToken
    return api.post('/docentes', docenteData);
};

// 3. ACTUALIZACIÓN PROTEGIDA (PUT)
export const updateDocente = (id, docenteData) => {
    return api.put(`/docentes/${id}`, docenteData);
};

// 4. ELIMINACIÓN PROTEGIDA (DELETE)
export const deleteDocente = (id) => {
    return api.delete(`/docentes/${id}`);
};
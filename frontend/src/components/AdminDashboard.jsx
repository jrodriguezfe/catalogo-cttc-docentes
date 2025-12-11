import React, { useState, useEffect } from 'react';
import { Button, Table, Form, Modal, Navbar, Col, Row, Card } from 'react-bootstrap';
import { 
    createDocente, 
    getAllDocentes, 
    deleteDocente, 
    updateDocente,
} from '../services/docentesApi';

// ❌ SE ELIMINAN LOS ESTILOS INLINE DE JS 
/*
const styles = {
    neonGreen: { color: '#00ff41' },
    neonBackground: { backgroundColor: '#1e1e1e', border: '1px solid #00ff4140' },
    buttonStyle: { backgroundColor: '#00ff41', borderColor: '#00ff41', color: '#121212', fontWeight: 'bold' }
};
*/

const initialDocenteState = { 
    APELLIDOS: '', NOMBRES: '', DNI: '', 'ID-SENATI': '', NACIMIENTO: '',
    ESPECIALIDAD: '', BIO: '', Skills: '',
    'CFP/UFP/Escuela': 'CTTC', 
    Celular: '', 'Correo institucional (@senati.pe)': '', 'Correo personal': '',
    fotoURL: '',
};

// AJUSTE CLAVE: Recibir signOut y auth como props desde AdminPage.jsx
const AdminDashboard = ({ user, auth, signOut }) => { 
    const [docentes, setDocentes] = useState([]);
    const [newDocente, setNewDocente] = useState(initialDocenteState);
    const [editDocente, setEditDocente] = useState(null);
    const [showModal, setShowModal] = useState(false);

    // --- LÓGICA DE DATOS (NO MODIFICADA) ---
    const loadDocentes = async () => { 
        try {
            const response = await getAllDocentes();
            setDocentes(response.data);
        } catch (e) {
            console.error("Fallo al cargar la lista en el dashboard:", e);
        }
    };

    useEffect(() => { loadDocentes(); }, []);

    const handleChange = (e, isEdit = false) => { 
        const { name, value } = e.target;
        const setter = isEdit ? setEditDocente : setNewDocente;
        
        setter(prev => ({...prev, [name]: value}));
    };
    
    const handleCreate = async (e) => { 
        e.preventDefault();
        try {
            if (!newDocente.NOMBRES || !newDocente.APELLIDOS || !newDocente.ESPECIALIDAD) {
                alert("Complete Nombre, Apellidos y Especialidad.");
                return;
            }
            await createDocente(newDocente);
            setNewDocente(initialDocenteState); 
            loadDocentes();
        } catch (e) {
            alert("Error al crear. Token o permisos inválidos.");
        }
    };

    const handleDelete = async (id, nombre, apellidos) => { 
        if (window.confirm(`¿Seguro que quieres eliminar a ${nombre} ${apellidos}?`)) {
            try {
                await deleteDocente(id);
                loadDocentes();
            } catch (e) {
                alert("Error al eliminar. Token o permisos inválidos.");
            }
        }
    };

    const handleShowEditModal = (docente) => { 
        setEditDocente({...initialDocenteState, ...docente}); 
        setShowModal(true);
    };

    const handleUpdate = async () => { 
        if (!editDocente.NOMBRES || !editDocente.APELLIDOS) {
            alert("Los campos Nombre y Apellidos no pueden estar vacíos.");
            return;
        }

        try {
            await updateDocente(editDocente.id, editDocente);
            setShowModal(false); 
            loadDocentes();
        } catch (e) {
            alert("Error al actualizar. Token o permisos inválidos.");
        }
    };


    return (
        <div> 
            {/* 1. Navbar del Dashboard (Cerrar Sesión) */}
            <Navbar>
                
                <Navbar.Brand>
                    <span>Usuario:</span> {user.email}
                </Navbar.Brand>
                
                <Button onClick={() => signOut(auth)}>Cerrar Sesión</Button>
            </Navbar>


            {/* Título de la Sección */}
            <h2>Gestión de Perfiles (CRUD)</h2>
            
            {/* --- 2. Formulario de Creación (POST) --- */}
            <Card>
                <Card.Header>
                    ➕ Añadir Nuevo Docente
                </Card.Header>

                <Card.Body>
                    <Form onSubmit={handleCreate}>
                        <Row>
                            <Form.Group as={Col} md="3" className="mb-3"><Form.Label>Nombres*</Form.Label>
                                <Form.Control type="text" name="NOMBRES" value={newDocente.NOMBRES} onChange={handleChange} required />
                            </Form.Group>
                            <Form.Group as={Col} md="3" className="mb-3"><Form.Label>Apellidos*</Form.Label>
                                <Form.Control type="text" name="APELLIDOS" value={newDocente.APELLIDOS} onChange={handleChange} required />
                            </Form.Group>
                            <Form.Group as={Col} md="3" className="mb-3"><Form.Label>DNI</Form.Label>
                                <Form.Control type="text" name="DNI" value={newDocente.DNI} onChange={handleChange} />
                            </Form.Group>
                            <Form.Group as={Col} md="3" className="mb-3"><Form.Label>ID-SENATI</Form.Label>
                                <Form.Control type="text" name="ID-SENATI" value={newDocente['ID-SENATI']} onChange={handleChange} />
                            </Form.Group>
                        </Row>
                        <Row>
                            <Form.Group as={Col} md="3" className="mb-3"><Form.Label>Especialidad*</Form.Label>
                                <Form.Control type="text" name="ESPECIALIDAD" value={newDocente.ESPECIALIDAD} onChange={handleChange} required />
                            </Form.Group>
                            <Form.Group as={Col} md="3" className="mb-3"><Form.Label>Nacimiento</Form.Label>
                                <Form.Control type="text" name="NACIMIENTO" value={newDocente.NACIMIENTO} onChange={handleChange} />
                            </Form.Group>
                            <Form.Group as={Col} md="3" className="mb-3"><Form.Label>CFP/UFP/Escuela</Form.Label>
                                <Form.Control type="text" name="CFP/UFP/Escuela" value={newDocente['CFP/UFP/Escuela']} onChange={handleChange} />
                            </Form.Group>
                            <Form.Group as={Col} md="3" className="mb-3"><Form.Label>Celular</Form.Label>
                                <Form.Control type="text" name="Celular" value={newDocente.Celular} onChange={handleChange} />
                            </Form.Group>
                        </Row>
                        <Row>
                            <Form.Group as={Col} md="4" className="mb-3"><Form.Label>Correo institucional (@senati.pe)</Form.Label>
                                <Form.Control type="email" name="Correo institucional (@senati.pe)" value={newDocente['Correo institucional (@senati.pe)']} onChange={handleChange} />
                            </Form.Group>
                            <Form.Group as={Col} md="4" className="mb-3"><Form.Label>Correo personal</Form.Label>
                                <Form.Control type="email" name="Correo personal" value={newDocente['Correo personal']} onChange={handleChange} />
                            </Form.Group>
                            <Form.Group as={Col} md="4" className="mb-3"><Form.Label>Skills</Form.Label>
                                <Form.Control type="text" name="Skills" value={newDocente.Skills} onChange={handleChange} />
                            </Form.Group>
                        </Row>
                        <Row>
                            <Form.Group as={Col} md="8" className="mb-3"><Form.Label>BIO</Form.Label>
                                <Form.Control as="textarea" rows={3} name="BIO" value={newDocente.BIO} onChange={handleChange} />
                            </Form.Group>
                            <Form.Group as={Col} md="4" className="mb-3"><Form.Label>URL de la Foto (postimg.cc)</Form.Label>
                                <Form.Control 
                                    type="url"
                                    name="fotoURL"
                                    value={newDocente.fotoURL}
                                    onChange={handleChange}
                                    placeholder="Ej: https://i.postimg.cc/..."
                                />
                            </Form.Group>
                        </Row>
                        
                        <p style={{ fontSize: '0.8em' }}>* Campos obligatorios</p>
                        <Button type="submit">Crear Nuevo Perfil</Button>
                    </Form>
                </Card.Body>
            </Card>


            {/* --- 3. Tabla de Perfiles (DELETE/EDIT) --- */}
            <h4>Docentes Activos ({docentes.length})</h4>
            <Table striped bordered hover>
                <thead>
                    <tr>
                        <th>Nombre Completo</th>
                        <th>Especialidad</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {docentes.map(docente => (
                        <tr key={docente.id}>
                            <td>{docente.NOMBRES} {docente.APELLIDOS}</td>
                            <td>{docente.ESPECIALIDAD}</td>
                            <td>
                                <Button size="sm" className="me-2" onClick={() => handleShowEditModal(docente)}>✏️ Editar</Button>
                                <Button size="sm" onClick={() => handleDelete(docente.id, docente.NOMBRES, docente.APELLIDOS)}>❌ Eliminar</Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>

            {/* --- 4. MODAL DE EDICIÓN (PUT) --- */}
            <Modal show={showModal} onHide={() => setShowModal(false)} size="lg" centered>
                <Modal.Header closeButton>
                    <Modal.Title>Editar Docente: {editDocente?.NOMBRES} {editDocente?.APELLIDOS}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        {/* VISUALIZACIÓN DE IMAGEN ACTUAL */}
                        {editDocente?.fotoURL && (
                            <div className="text-center mb-4">
                                <img 
                                    src={editDocente.fotoURL} 
                                    alt="Actual" 
                                />
                                <p>Foto actual</p>
                            </div>
                        )}
                        
                        {/* FILAS DE EDICIÓN (Similar al formulario de creación) */}
                        <Row>
                            <Form.Group as={Col} md="3" className="mb-3"><Form.Label>Nombres</Form.Label>
                                <Form.Control type="text" name="NOMBRES" value={editDocente?.NOMBRES || ''} onChange={(e) => handleChange(e, true)}/></Form.Group>
                            <Form.Group as={Col} md="3" className="mb-3"><Form.Label>Apellidos</Form.Label>
                                <Form.Control type="text" name="APELLIDOS" value={editDocente?.APELLIDOS || ''} onChange={(e) => handleChange(e, true)}/></Form.Group>
                            <Form.Group as={Col} md="3" className="mb-3"><Form.Label>DNI</Form.Label>
                                <Form.Control type="text" name="DNI" value={editDocente?.DNI || ''} onChange={(e) => handleChange(e, true)}/></Form.Group>
                            <Form.Group as={Col} md="3" className="mb-3"><Form.Label>ID-SENATI</Form.Label>
                                <Form.Control type="text" name="ID-SENATI" value={editDocente?.['ID-SENATI'] || ''} onChange={(e) => handleChange(e, true)}/></Form.Group>
                        </Row>
                        <Row>
                            <Form.Group as={Col} md="3" className="mb-3"><Form.Label>Especialidad</Form.Label>
                                <Form.Control type="text" name="ESPECIALIDAD" value={editDocente?.ESPECIALIDAD || ''} onChange={(e) => handleChange(e, true)}/></Form.Group>
                            <Form.Group as={Col} md="3" className="mb-3"><Form.Label>Nacimiento</Form.Label>
                                <Form.Control type="text" name="NACIMIENTO" value={editDocente?.NACIMIENTO || ''} onChange={(e) => handleChange(e, true)}/></Form.Group>
                            <Form.Group as={Col} md="3" className="mb-3"><Form.Label>CFP/UFP/Escuela</Form.Label>
                                <Form.Control type="text" name="CFP/UFP/Escuela" value={editDocente?.['CFP/UFP/Escuela'] || ''} onChange={(e) => handleChange(e, true)}/></Form.Group>
                            <Form.Group as={Col} md="3" className="mb-3"><Form.Label>Celular</Form.Label>
                                <Form.Control type="text" name="Celular" value={editDocente?.Celular || ''} onChange={(e) => handleChange(e, true)}/></Form.Group>
                        </Row>
                        <Row>
                            <Form.Group as={Col} md="4" className="mb-3"><Form.Label>Correo Institucional</Form.Label>
                                <Form.Control type="email" name="Correo institucional (@senati.pe)" value={editDocente?.['Correo institucional (@senati.pe)'] || ''} onChange={(e) => handleChange(e, true)}/></Form.Group>
                            <Form.Group as={Col} md="4" className="mb-3"><Form.Label>Correo Personal</Form.Label>
                                <Form.Control type="email" name="Correo personal" value={editDocente?.['Correo personal'] || ''} onChange={(e) => handleChange(e, true)}/></Form.Group>
                            <Form.Group as={Col} md="4" className="mb-3"><Form.Label>Skills</Form.Label>
                                <Form.Control type="text" name="Skills" value={editDocente?.Skills || ''} onChange={(e) => handleChange(e, true)}/></Form.Group>
                        </Row>
                        <Row>
                            <Form.Group as={Col} md="8" className="mb-3"><Form.Label>BIO</Form.Label>
                                <Form.Control as="textarea" rows={3} name="BIO" value={editDocente?.BIO || ''} onChange={(e) => handleChange(e, true)}/></Form.Group>
                            <Form.Group as={Col} md="4" className="mb-3"><Form.Label>URL de la Foto</Form.Label>
                                <Form.Control 
                                    type="url"
                                    name="fotoURL"
                                    value={editDocente?.fotoURL || ''}
                                    onChange={(e) => handleChange(e, true)} 
                                    placeholder="Pega la nueva URL"
                                />
                            </Form.Group>
                        </Row>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowModal(false)}>Cancelar</Button>
                    <Button variant="primary" onClick={handleUpdate}>Guardar Cambios</Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
};
export default AdminDashboard;
import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Navbar, Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { getAllDocentes } from '../services/docentesApi';
import DocenteCard from '../components/DocenteCard';

// Importación del logo
import cttcLogo from '../assets/logo-cttc.jpg'; 


const HomePage = () => {
    const [docentes, setDocentes] = useState([]);

    useEffect(() => {
        const fetchDocentes = async () => {
            try {
                // Función pública que no requiere token
                const response = await getAllDocentes(); 
                setDocentes(response.data);
            } catch (e) {
                console.error("Error al cargar el catálogo:", e);
            }
        };
        fetchDocentes();
    }, []);

    return (
        <div> 
            
            {/* ENCABEZADO (Navbar) - Solo Logo y ADMIN CTTC */}
            <Navbar 
                variant="dark" 
                expand="lg" 
                className="border-bottom border-primary p-3"
                style={{ backgroundColor: 'var(--color-dark)' }}
            > 
                <Container> 
                    {/* *** MODIFICACIÓN AQUÍ: Solo se incluye la imagen del logo *** */}
                    <Navbar.Brand>
                        {/* Imagen del Logo */}
                        <img 
                            src={cttcLogo} 
                            height="65" 
                            className="d-inline-block align-top"
                            alt="Logo CTTC SENATI"
                        />
                        {/* SE ELIMINA EL <span className="slab-text accent-text fs-4 ms-2">CATÁLOGO</span> */}
                    </Navbar.Brand>
                    <Nav className="ms-auto">
                        {/* Enlace de Admin: Color Cian y Texto Fuerte */}
                        <Nav.Link as={Link} to="/admin" className="accent-text fw-bold"> 
                            ADMIN CTTC 🔑
                        </Nav.Link>
                    </Nav>
                </Container>
            </Navbar>
            <Container className="py-5">
                {/* TÍTULOS PRINCIPALES - Se mantienen sin cambios */}
                <h1 className="mb-2 slab-text accent-text display-5">Perfiles de Docentes</h1> 
                <p className="lead text-light mb-5">Total de perfiles activos: {docentes.length}</p>

                
                {/* CUADRÍCULA DE DOCENTES */}
                <Row xs={1} md={2} lg={3} className="g-5"> 
                    {docentes.map(docente => (
                        <Col key={docente.id}>
                            <DocenteCard docente={docente} /> 
                        </Col>
                    ))}
                </Row>
                
            </Container>
        </div>
    );
};
export default HomePage;
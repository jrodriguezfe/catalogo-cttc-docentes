import React, { useState } from 'react';
import { Form, Button, Alert } from 'react-bootstrap';

const LoginForm = ({ onLogin, error }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (email && password) {
            onLogin(email, password);
        }
    };

    // ❌ SE ELIMINAN LOS ESTILOS INLINE DE JS
    /*
    const styles = {
        formContainer: {
            backgroundColor: '#1e1e1e',
            border: '1px solid #00ff4140',
            padding: '30px',
            borderRadius: '8px',
            color: '#E0E0E0',
        },
        neonGreen: {
            color: '#00ff41',
            borderColor: '#00ff41',
            backgroundColor: 'transparent',
        }
    };
    */

    return (
        // Se elimina el estilo del contenedor
        <div>
            {/* Se elimina el estilo del Formulario y las clases del título */}
            <Form onSubmit={handleSubmit}>
                <h3>Acceso de Administrador</h3>
                
                {error && <Alert variant="danger">{error}</Alert>}

                <Form.Group controlId="formBasicEmail">
                    <Form.Label>Correo Electrónico</Form.Label>
                    <Form.Control
                        type="email"
                        placeholder="Ingresa email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        // Se eliminan los estilos inline del control
                    />
                </Form.Group>

                <Form.Group controlId="formBasicPassword">
                    <Form.Label>Contraseña</Form.Label>
                    <Form.Control
                        type="password"
                        placeholder="Contraseña"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        // Se eliminan los estilos inline del control
                    />
                </Form.Group>

                {/* Se eliminan las variantes y estilos del botón */}
                <Button type="submit">
                    Acceder
                </Button>
            </Form>
        </div>
    );
};

export default LoginForm;
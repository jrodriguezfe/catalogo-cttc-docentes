import React from 'react';
import { Card, Badge, Button } from 'react-bootstrap';
// 1. Importar el módulo CSS
import styles from './DocenteCard.module.css';

const DocenteCard = ({ docente }) => {
    
    return (
        // 2. Usar la clase modular
        <Card className={styles['card-docente']}> 
            <Card.Body>
                
                {/* FOTO DE PERFIL */}
                {docente.fotoURL && (
                    <div className="mb-3"> 
                        <img 
                            src={docente.fotoURL} 
                            alt={`Foto de ${docente.NOMBRES}`}
                            // 3. Usar la clase modular y de Bootstrap
                            className={`w-100 ${styles['docente-img-rect']}`}
                        />
                    </div>
                )}

                {/* NOMBRE COMPLETO (Usamos la clase slab-text del index.css global) */}
                <Card.Title className="slab-text text-center fs-5 mb-2">
                    {docente.NOMBRES} {docente.APELLIDOS}
                </Card.Title>
                
                {/* ESPECIALIDAD DESTACADA */}
                <p className="text-center">
                     <span className="fw-bold accent-text">
                        {docente.ESPECIALIDAD || 'Docente CTTC'}
                    </span>
                </p>
                
                {/* Línea divisoria (Bootstrap) */}
                <hr className="border-light opacity-25"/> 
                
                {/* BIO/DESCRIPCIÓN */}
                <div className="text-light fs-6 mb-3">
                    <p className="mb-1 fw-bold accent-text">Bio:</p> 
                    <p className="mb-0 mt-2 text-light" style={{ lineHeight: '1.5', fontSize: '0.9em' }}>
                        {docente.BIO || 'Profesional especializado en el área de enseñanza, con amplia experiencia en el sector y metodologías de vanguardia.'}
                    </p>
                </div>
                
                {/* BOTÓN DE ALTO IMPACTO */}
                <div className="text-center mt-4">
                    {/* 5. Usar la clase modular para el botón de acción */}
                    <Button className={styles['action-button']} size="lg" block>
                        ¡Matricúlate con este Docente!
                    </Button>
                </div>

            </Card.Body>
        </Card>
    );
};

export default DocenteCard;
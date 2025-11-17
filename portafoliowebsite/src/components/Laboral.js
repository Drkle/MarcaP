// Laboral.js
import React from "react";
import { Card, ListGroup } from "react-bootstrap";
import { FaCode, FaLaptopCode, FaBrain, FaPuzzlePiece, FaUsers, FaBriefcase } from "react-icons/fa";

function Laboral() {
  return (
    <Card className="section-card border-0">
      <Card.Body>
        <div className="section-title-row mb-3">
          <FaBriefcase className="section-title-icon text-primary" />
          <h5 className="mb-0">Información Laboral</h5>
        </div>
        <div className="section-divider" />

        <section className="laboral-section text-center">
          <p><strong>Ocupación:</strong> Estudiante de Ingeniería Informática</p>
          <p><strong>Situación Laboral:</strong> Actualmente en formación</p>

          <h6 className="mt-4">Habilidades Clave</h6>
          <ListGroup variant="flush" className="mt-3 text-start">
            <ListGroup.Item><FaCode className="me-2" /> Programación en Python, JavaScript, C++</ListGroup.Item>
            <ListGroup.Item><FaLaptopCode className="me-2" /> Desarrollo Web con HTML, CSS, React</ListGroup.Item>
            <ListGroup.Item><FaBrain className="me-2" /> Aprendizaje autónomo y adaptabilidad</ListGroup.Item>
            <ListGroup.Item><FaPuzzlePiece className="me-2" /> Resolución de problemas complejos</ListGroup.Item>
            <ListGroup.Item><FaUsers className="me-2" /> Trabajo en equipo y comunicación efectiva</ListGroup.Item>
          </ListGroup>
        </section>
      </Card.Body>
    </Card>
  );
}

export default Laboral;

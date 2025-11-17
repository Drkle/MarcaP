// Academica.js
import React from "react";
import { Card } from "react-bootstrap";
import { FaUniversity, FaGraduationCap } from "react-icons/fa";

function Academica() {
  return (
    <Card className="section-card border-0">
      <Card.Body>
        <section className="textuniv text-center">
          {/* Título con icono */}
          <div className="section-title-row justify-content-center mb-3">
            <FaUniversity className="section-title-icon text-primary" />
            <h1 className="mb-0">Institución Universitaria de Envigado</h1>
          </div>

          <div className="section-divider mx-auto" />

          <img
            className="imagen rounded shadow-sm my-3"
            src="/images/fondoiue.jpg"
            alt="Fondo Universidad IUE"
            style={{ width: "80%", height: "auto", borderRadius: "15px" }}
          />

          <h2 className="h4 mt-3 section-subtitle justify-content-center">
            <FaGraduationCap className="text-primary" />
            <span>Ingeniería Informática</span>
          </h2>

          {/* Tu párrafo original */}
          <p className="font-p mt-3">
            Actualmente me encuentro cursando la carrera de <strong>Ingeniería Informática </strong>.  
            Durante mi formación he desarrollado habilidades en programación, bases de datos, redes y gestión de proyectos, 
            preparándome para enfrentar los retos de la transformación digital en múltiples industrias.
          </p>
        </section>
      </Card.Body>
    </Card>
  );
}

export default Academica;

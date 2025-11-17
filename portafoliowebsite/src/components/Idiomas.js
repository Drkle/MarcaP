import React from "react";
import { Card, ProgressBar } from "react-bootstrap";
import { FaFlag, FaLanguage, FaGlobe } from "react-icons/fa";

function Idiomas() {
  return (
    <Card>
      <Card.Body>
        <h5>Habilidades Lingüísticas</h5>

        <section className="idiomas-section text-center">
          <p>
            Comunicarme eficazmente en diferentes idiomas me permite acceder a mayores oportunidades académicas,
            profesionales y culturales, mejorando mi adaptación en entornos globalizados.
          </p>

          <div className="language-skills mt-4">
            <h6><FaFlag /> Español (Nativo)</h6>
            <ProgressBar now={100} label="100%" className="mb-3" />

            <h6><FaLanguage /> Inglés (Nivel B1 - Intermedio)</h6>
            <ProgressBar now={60} label="60%" className="mb-3" />

            <h6><FaGlobe /> Portugués (Básico)</h6>
            <ProgressBar now={30} label="30%" className="mb-3" />
          </div>
        </section>

      </Card.Body>
    </Card>
  );
}

export default Idiomas;

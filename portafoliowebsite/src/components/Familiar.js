import React from "react";
import { Card } from "react-bootstrap";

function Familiar() {
  return (
    <Card>
      <Card.Body>
        <h5>Información Familiar</h5>

        <section className="familiar-section">
          <p>
            Vengo de una familia que me ha inculcado valores esenciales como la <strong>responsabilidad</strong>,
            <strong> disciplina</strong> y el <strong>compromiso</strong>. Estos principios han sido fundamentales 
            en mi desarrollo personal y profesional, fortaleciendo mi ética de trabajo y capacidad para el trabajo en equipo.
          </p>
          <blockquote className="family-quote mt-3">
            "La familia no es algo importante, lo es todo." – Michael J. Fox
          </blockquote>

          <h6 className="mt-4">Momentos Claves en mi Desarrollo</h6>
          <div className="d-flex flex-column gap-3 mt-3">
            <Card className="p-3">
              <h5>Infancia</h5>
              <p>Aprendí el valor del esfuerzo y la dedicación desde temprana edad.</p>
            </Card>
            <Card className="p-3">
              <h5>Adolescencia</h5>
              <p>Consolidé habilidades de trabajo en equipo y perseverancia gracias a mi entorno familiar.</p>
            </Card>
            <Card className="p-3">
              <h5>Universidad</h5>
              <p>Mi familia ha sido el mayor pilar de apoyo en mi formación académica y profesional.</p>
            </Card>
          </div>
        </section>

      </Card.Body>
    </Card>
  );
}

export default Familiar;

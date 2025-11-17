// DatosPersonales.js
import React from "react";
import { Card } from "react-bootstrap";
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaGlobeAmericas } from "react-icons/fa";

function DatosPersonales() {
  return (
    <Card className="section-card border-0">
      <Card.Body>
        <div className="section-title-row mb-3">
          <FaUser className="section-title-icon text-primary" />
          <h5 className="mb-0">Datos Personales</h5>
        </div>
        <div className="section-divider" />

        {/* Imagen de perfil */}
        <div className="text-center mb-4">
          <img
            src="/images/pfpimage.jpg"
            alt="Foto de perfil"
            style={{
              width: "150px",
              height: "150px",
              borderRadius: "50%",
              objectFit: "cover",
              boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
            }}
          />
        </div>

        {/* Texto que ya tenías, solo con iconos delante donde aplica */}
        <div className="mb-2">
          <p><FaUser className="me-2 text-primary" /> Santiago Villamizar Mejía</p>
          <p><FaMapMarkerAlt className="me-2 text-primary" /> Envigado, Antioquia – Colombia</p>
          <p><FaEnvelope className="me-2 text-primary" /> svillamizar@correo.iue.edu.co</p>
          <p><FaPhone className="me-2 text-primary" /> 3137755564</p>
        </div>

        <section className="mt-3">
          <h6 className="section-subtitle">
            <FaGlobeAmericas className="text-primary" />
            Idiomas
          </h6>
          <p>Español: Nativo | Inglés: B1</p>
        </section>
      </Card.Body>
    </Card>
  );
}

export default DatosPersonales;

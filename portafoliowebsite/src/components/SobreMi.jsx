// SobreMi.jsx
import { FaUserAlt, FaHeart } from "react-icons/fa";

export default function SobreMi() {
  return (
    <section className="section section-card" aria-labelledby="sobre-mi-title">
      <div className="section-title-row mb-2">
        <FaUserAlt className="section-title-icon text-primary" />
        <h2 id="sobre-mi-title" className="mb-0">Sobre mí</h2>
      </div>
      <div className="section-divider" />

      <div className="d-flex gap-3 align-items-center mb-3">
        <img
          src="/images/pfpimage.jpg"
          alt="Fotografía de Santiago Villamizar Mejía"
          width="120"
          height="120"
          style={{
            borderRadius: '50%',
            objectFit: 'cover',
            boxShadow: '0 8px 20px rgba(0,0,0,0.25)',
          }}
          loading="lazy"
        />
        <div>
          <p><strong>Nombre:</strong> Santiago Villamizar Mejía</p>
          <p><strong>Programa:</strong> Ingeniería Informática – Institución Universitaria de Envigado (IUE)</p>
          <p><strong>Correo:</strong> svillamizar@correo.iue.edu.co</p>
        </div>
      </div>

      <h3 className="section-subtitle">
        <FaHeart className="text-danger" />
        Perfil
      </h3>
      <p>
        Soy estudiante de Ingeniería Informática con interés en el desarrollo de software y
        la mejora continua. Me gusta aprender nuevas tecnologías, trabajar en equipo y crear
        soluciones que aporten valor a las personas y a las organizaciones.
      </p>

      <h3>Misión</h3>
      <p>
        Desarrollar soluciones tecnológicas que optimicen procesos y mejoren la
        experiencia digital de las personas, con enfoque ético, colaborativo y
        orientado a resultados.
      </p>

      <h3>Visión</h3>
      <p>
        Ser un desarrollador full stack reconocido por calidad técnica y compromiso
        profesional, trabajando en equipos de trabajo y aportando
        impacto sostenible en las organizaciones.
      </p>
    </section>
  );
}

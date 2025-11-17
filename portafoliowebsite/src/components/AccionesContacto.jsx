// AccionesContacto.jsx
import { FaTasks, FaChartLine, FaFileAlt, FaMap, FaPaperPlane, FaGithub, FaLinkedin } from "react-icons/fa";

export default function AccionesContacto() {
  return (
    <section className="section section-card" aria-labelledby="acciones-title">
      <div className="section-title-row mb-2">
        <FaTasks className="section-title-icon text-primary" />
        <h2 id="acciones-title" className="mb-0">
          Acciones, reputación, hoja de vida y mapa de sueños
        </h2>
      </div>
      <div className="section-divider" />

      <h3 className="section-subtitle">
        <FaTasks className="text-primary" />
        Acciones para alcanzar el objetivo
      </h3>
      <ol className="clean">
        <li>Completar certificaciones en React, Node.js y bases de datos.</li>
        <li>Construir portafolio con proyectos reales (frontend + backend).</li>
        <li>Participar en comunidades y contribuciones open source.</li>
        <li>Mejorar inglés técnico (lectura, escritura y conversación).</li>
        <li>Visibilidad profesional en GitHub y LinkedIn con publicaciones técnicas.</li>
      </ol>

      <h3 className="section-subtitle">
        <FaChartLine className="text-success" />
        Reputación actual (síntesis)
      </h3>
      <p>
        Retroalimentación de pares y docentes: responsable, colaborativo y con buena
        disposición para aprender y apoyar en actividades del equipo.
      </p>

      <h3 className="section-subtitle">
        <FaFileAlt className="text-warning" />
        Hoja de vida
      </h3>
      <p>
        Puedes descargar mi hoja de vida actualizada en el siguiente enlace:
      </p>
      <p>
        <a href="/docs/CV_Santiago_Villamizar.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-outline-primary btn-sm">
          <FaFileAlt className="me-2" />
          Ver hoja de vida (PDF)
        </a>
      </p>

      <h3 className="section-subtitle">
        <FaMap className="text-primary" />
        Mapa de sueños
      </h3>
      <p>
        Trabajar como desarrollador full stack, consolidar experiencia en proyectos de alto impacto,
        apoyar a otros desarrolladores, fortalecer mi marca personal, crecer en el ecosistema tech,
        viajar, mantener equilibrio vida-trabajo y generar impacto positivo a través
        de la tecnología.
      </p>

      <h3 className="section-subtitle">
        <FaPaperPlane className="text-primary" />
        Contacto
      </h3>
      <p><strong>Correo:</strong> svillamizar@correo.iue.edu.co</p>
      <p>
        <strong>Redes:</strong>{" "}
        <a href="https://github.com/Drkle" target="_blank" rel="noopener noreferrer">
          <FaGithub className="me-1" /> GitHub
        </a>{" "}
        ·{" "}
        <a
          href="https://www.linkedin.com/in/santiago-villamizar-mejia-42a431b/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaLinkedin className="me-1" /> LinkedIn
        </a>
      </p>
    </section>
  );
}

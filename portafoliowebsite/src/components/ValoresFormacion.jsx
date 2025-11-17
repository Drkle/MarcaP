// ValoresFormacion.jsx
import { FaLayerGroup, FaHandshake, FaLaptopCode, FaBook } from "react-icons/fa";

export default function ValoresFormacion() {
  return (
    <section className="section section-card" aria-labelledby="valores-title">
      <div className="section-title-row mb-2">
        <FaLayerGroup className="section-title-icon text-primary" />
        <h2 id="valores-title" className="mb-0">Valores y formación</h2>
      </div>
      <div className="section-divider" />

      <h3 className="section-subtitle">
        <FaLaptopCode className="text-primary" />
        Valores funcionales (como ingeniero de software)
      </h3>
      <ul className="clean">
        <li><strong>Responsabilidad:</strong> Cumplimiento de objetivos y calidad en entregables.</li>
        <li><strong>Aprendizaje continuo:</strong> Actualización constante en frameworks, herramientas y patrones.</li>
        <li><strong>Orientación a resultados:</strong> Soluciones eficientes, seguras y escalables.</li>
      </ul>

      <h3 className="section-subtitle">
        <FaHandshake className="text-success" />
        Valores sociales
      </h3>
      <ul className="clean">
        <li><strong>Trabajo en equipo:</strong> Comunicación abierta y colaboración efectiva.</li>
        <li><strong>Empatía:</strong> Enfoque en necesidades del usuario y del equipo.</li>
        <li><strong>Responsabilidad social:</strong> Uso ético de la tecnología.</li>
      </ul>

      <h3 className="section-subtitle">
        <FaBook className="text-warning" />
        Formación complementaria
      </h3>
      <p>
        Formación en cursos, talleres y proyectos orientados al desarrollo web, bases de datos
        y buenas prácticas de programación.
      </p>

      <div aria-label="Tecnologías de interés" className="mt-2">
        <span className="badge-chip">JavaScript/TypeScript</span>
        <span className="badge-chip">React</span>
        <span className="badge-chip">Node.js</span>
        <span className="badge-chip">Express</span>
        <span className="badge-chip">MongoDB</span>
        <span className="badge-chip">Java</span>
        <span className="badge-chip">Git/GitHub</span>
      </div>
    </section>
  );
}

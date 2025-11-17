// PropuestaValor.jsx
import { FaBullseye, FaGem, FaStar } from "react-icons/fa";

export default function PropuestaValor() {
  return (
    <section className="section section-card" aria-labelledby="propuesta-title">
      <div className="section-title-row mb-2">
        <FaBullseye className="section-title-icon text-primary" />
        <h2 id="propuesta-title" className="mb-0">Objetivo y propuesta de valor</h2>
      </div>
      <div className="section-divider" />

      <h3 className="section-subtitle">
        <FaBullseye className="text-primary" />
        Objetivo de marca personal
      </h3>
      <p>
        Posicionarme como un desarrollador full stack competente, confiable y adaptable,
        capaz de diseñar, implementar y mantener soluciones tecnológicas de alto impacto.
      </p>

      <h3 className="section-subtitle">
        <FaGem className="text-success" />
        Propuesta de valor
      </h3>
      <p>
        Combino habilidades técnicas sólidas con pensamiento analítico y enfoque en UX para
        entregar desarrollos web personalizados, eficientes y escalables. Conecto los
        objetivos del negocio con las necesidades del usuario final para maximizar valor.
      </p>

      <h3 className="section-subtitle">
        <FaStar className="text-warning" />
        Diferenciadores
      </h3>
      <ul className="clean">
        <li>Entrega de valor iterativa (MVP → mejoras continuas).</li>
        <li>Buenas prácticas: control de versiones, testing y documentación.</li>
        <li>Comunicación efectiva y enfoque en resultados medibles.</li>
      </ul>
    </section>
  );
}

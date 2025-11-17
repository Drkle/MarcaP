// DofaPersonal.jsx
import React from "react";
import { FaBalanceScale, FaBrain, FaArrowUp, FaExclamationTriangle, FaBolt } from "react-icons/fa";  // Reemplazamos FaArrowTrendUp

export default function DofaPersonal() {
  return (
    <section className="section section-card" aria-labelledby="dofa-title">
      <div className="section-title-row mb-2">
        <FaBalanceScale className="section-title-icon text-primary" />
        <h2 id="dofa-title" className="mb-0">DOFA personal</h2>
      </div>
      <div className="section-divider" />

      <h3 className="section-subtitle">
        <FaBrain className="text-primary" />
        Fortalezas
      </h3>
      <ul className="clean">
        <li>Base sólida en programación y estructuras de datos.</li>
        <li>Aprendizaje autónomo y disciplina.</li>
        <li>Comunicación clara con equipos técnicos y no técnicos.</li>
        <li>Enfoque en calidad de código y buenas prácticas.</li>
      </ul>

      <h3 className="section-subtitle">
        <FaArrowUp className="text-success" /> {/* Usamos FaArrowUp aquí */}
        Oportunidades
      </h3>
      <ul className="clean">
        <li>Alta demanda global de desarrolladores full stack remotos.</li>
        <li>Acceso a recursos de aprendizaje en línea y comunidades.</li>
        <li>Posibilidad de combinar estudio y proyectos freelance.</li>
      </ul>

      <h3 className="section-subtitle">
        <FaExclamationTriangle className="text-warning" />
        Debilidades
      </h3>
      <ul className="clean">
        <li>Experiencia laboral formal limitada (en proceso de construcción de portafolio).</li>
        <li>Autoexigencia elevada que puede afectar tiempos.</li>
        <li>Tendencia a asumir demasiado en lugar de delegar.</li>
      </ul>

      <h3 className="section-subtitle">
        <FaBolt className="text-danger" />
        Amenazas
      </h3>
      <ul className="clean">
        <li>Ritmo acelerado de cambios tecnológicos.</li>
        <li>Competencia internacional con perfiles similares.</li>
        <li>Mercado freelance variable según demanda global.</li>
      </ul>
    </section>
  );
}

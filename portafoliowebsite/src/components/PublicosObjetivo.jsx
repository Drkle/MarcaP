// PublicosObjetivo.jsx
import { FaBuilding, FaUserTie } from "react-icons/fa";

export default function PublicosObjetivo() {
  return (
    <section className="section section-card" aria-labelledby="publicos-title">
      <div className="section-title-row mb-2">
        <FaBuilding className="section-title-icon text-primary" />
        <h2 id="publicos-title" className="mb-0">Públicos objetivo</h2>
      </div>
      <div className="section-divider" />

      <h3 className="section-subtitle">
        <FaBuilding className="text-primary" />
        1) Empresas tecnológicas y startups (B2B)
      </h3>
      <p><strong>Demográfico:</strong> Empresas de software con equipos remotos en América y Europa.</p>
      <p><strong>Psicográfico:</strong> Valoran innovación, eficiencia, economía, comunicación clara y dominio de frameworks modernos.</p>

      <h3 className="section-subtitle">
        <FaUserTie className="text-success" />
        2) Emprendedores y pymes en crecimiento (Freelance/B2C)
      </h3>
      <p><strong>Demográfico:</strong> Negocios que requieren aplicaciones web y soporte técnico continuo.</p>
      <p><strong>Psicográfico:</strong> Buscan soluciones ágiles, personalizadas y relaciones de trabajo a largo plazo.</p>
    </section>
  );
}

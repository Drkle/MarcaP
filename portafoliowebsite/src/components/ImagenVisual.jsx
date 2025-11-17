import Panel from './ui/Panel';
import { FaPalette, FaFont, FaCode, FaBrush } from 'react-icons/fa';

export default function ImagenVisual() {
  return (
    <>
      <Panel
        title="Imagen visual de la marca personal"
        subtitle="Diseño de logotipo, tipografía, colores e imagen"
        icon={<FaPalette />}
      >
        <p><strong>Nombre de la marca:</strong> <span style={{ color: '#005CFF' }}>SVCode</span></p>
        <p>
          Representa mis iniciales (<strong>Santiago Villamizar</strong>) junto con la palabra
          <strong> "Code"</strong>, lo que comunica directamente mi identidad como desarrollador de software.
          Es un nombre corto, fácil de recordar, profesional y adecuado tanto para uso personal como empresarial.
        </p>

        <p><strong>Slogan:</strong> <em>“Transformo ideas en software funcional.”</em></p>
        <p>
          Este slogan resume mi enfoque como ingeniero informático: no solo programar, sino convertir conceptos
          en soluciones reales, útiles y eficientes. Comunica ejecución, resultado y valor tecnológico.
        </p>
      </Panel>

      <Panel title="Logotipo" icon={<FaBrush />}>
        <p>
          El logotipo está compuesto por las letras <strong>SV</strong> estilizadas dentro de llaves, que
          representan código y desarrollo. Su forma puede verse como <code>{`{ SV }`}</code> o <code>{`<SV/>`}</code>.
        </p>

        <p><strong>Estilo visual:</strong> Minimalista, limpio, con líneas rectas y simétricas. Transmite orden,
          lógica y profesionalismo, cualidades esenciales de la ingeniería de software.</p>

        <p><strong>Aplicación:</strong> Ideal para portafolio web, tarjetas personales, GitHub, LinkedIn,
          firmas de correo y material digital.</p>

        <div className="text-center my-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          <div style={{ fontSize: '2.5rem', fontWeight: '700', color: '#005CFF' }}>{'{ SV }'}</div>
          <div style={{ fontSize: '1.8rem', fontWeight: '700', color: '#fff' }}>SVCode</div>
          <div style={{ fontStyle: 'italic', color: '#34D399', marginTop: '4px' }}>
            Transformo ideas en software funcional
          </div>
        </div>

        <p>
          En redes o como favicon puede usarse solo <code>{'{ SV }'}</code> como versión compacta.
        </p>
      </Panel>

      <Panel title="Tipografía" icon={<FaFont />}>
        <p><strong>Título / Logotipo:</strong> Montserrat Bold o Poppins Semibold — moderna, legible, tecnológica.</p>
        <p><strong>Texto general:</strong> Roboto o Inter — clara en pantallas, muy usada en interfaces de software.</p>
        <p><strong>Código o partes técnicas:</strong> Fira Code o JetBrains Mono — tipografía monoespaciada usada en entornos de desarrollo.</p>
        <p>
          La combinación <strong>Montserrat + Roboto</strong> crea jerarquía visual y mantiene coherencia con la identidad digital.
        </p>
      </Panel>

      <Panel title="Paleta de colores oficial" icon={<FaCode />}>
        <table className="table table-sm table-dark table-striped align-middle text-center" style={{ borderRadius: '10px' }}>
          <thead>
            <tr>
              <th>Color</th>
              <th>HEX</th>
              <th>Significado</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ background: '#005CFF' }}></td>
              <td>#005CFF</td>
              <td>Tecnología, innovación, confianza profesional</td>
            </tr>
            <tr>
              <td style={{ background: '#1E1E1E' }}></td>
              <td>#1E1E1E</td>
              <td>Seriedad, minimalismo, contraste elegante</td>
            </tr>
            <tr>
              <td style={{ background: '#FFFFFF', color: '#000' }}>Blanco</td>
              <td>#FFFFFF</td>
              <td>Limpieza, claridad, equilibrio visual</td>
            </tr>
            <tr>
              <td style={{ background: '#34D399' }}></td>
              <td>#34D399</td>
              <td>Éxito, validación, código funcional (commit aprobado)</td>
            </tr>
          </tbody>
        </table>
        <p>
          Azul + gris + blanco forman una estética corporativa orientada al software.
          El verde se usa como acento para botones o detalles de interfaz.
        </p>
      </Panel>

      <Panel title="Estilo de imagen e identidad gráfica" icon={<FaPalette />}>
        <ul className="clean">
          <li>Líneas limpias, simetría y minimalismo (sin efectos innecesarios).</li>
          <li>Íconos relacionados con <code>{'</>'}</code>, terminal, circuitos, datos e ideas para reforzar identidad tecnológica.</li>
          <li>Diseño adaptable para modo claro y oscuro.</li>
          <li>Formato escalable: versión horizontal, vertical y favicon.</li>
        </ul>

        <div className="text-center mt-3" style={{ fontFamily: 'Fira Code', color: '#34D399' }}>
          <code>{`// Versión compacta\n{ SV }`}</code>
        </div>
      </Panel>
    </>
  );
}

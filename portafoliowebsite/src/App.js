import { useState } from 'react';
import { Container, Tab, Tabs } from 'react-bootstrap';

import { FaUser, FaGraduationCap, FaProjectDiagram, FaUsers, FaBullseye, FaPaperPlane, FaPalette } from 'react-icons/fa';


import SobreMi from './components/SobreMi';
import ValoresFormacion from './components/ValoresFormacion';
import DofaPersonal from './components/DofaPersonal';
import PublicosObjetivo from './components/PublicosObjetivo';
import PropuestaValor from './components/PropuestaValor';
import AccionesContacto from './components/AccionesContacto';
import ImagenVisual from './components/ImagenVisual';



export default function App() {
  const [key, setKey] = useState('sobreMi');

  return (
    <Container as="main" id="contenido" className="py-4">
      <header className="mb-4">
        <h1 className="site-title">Portafolio — Santiago Villamizar Mejía</h1>
        <p className="lead mb-0">Estudiante de Ingeniería Informática · Aspiración: Desarrollador Full Stack remoto</p>
      </header>

      <Tabs
        id="tabs-portafolio"
        activeKey={key}
        onSelect={(k) => setKey(k || 'sobreMi')}
        className="mb-3"
        role="tablist"
        aria-label="Secciones del portafolio"
        justify
      >
        <Tab eventKey="sobreMi" title={<span><FaUser aria-hidden /> Sobre mí</span>} tabClassName="tab-item">
          <SobreMi />
        </Tab>
        <Tab eventKey="valores" title={<span><FaGraduationCap aria-hidden /> Valores y formación</span>}>
          <ValoresFormacion />
        </Tab>
        <Tab eventKey="dofa" title={<span><FaProjectDiagram aria-hidden /> DOFA personal</span>}>
          <DofaPersonal />
        </Tab>
        <Tab eventKey="publicos" title={<span><FaUsers aria-hidden /> Públicos objetivo</span>}>
          <PublicosObjetivo />
        </Tab>
        <Tab eventKey="propuesta" title={<span><FaBullseye aria-hidden /> Propuesta de valor</span>}>
          <PropuestaValor />
        </Tab>
        <Tab eventKey="acciones" title={<span><FaPaperPlane aria-hidden /> Acciones y contacto</span>}>
          <AccionesContacto />
        </Tab>
        <Tab eventKey="imagen" title={<span><FaPalette aria-hidden /> Imagen visual</span>}>
          <ImagenVisual />
        </Tab>
      </Tabs>
    </Container>
  );
}

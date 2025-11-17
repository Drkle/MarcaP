import React from "react";
import { Card, Button } from "react-bootstrap";
import { FaInstagram, FaLinkedin, FaFacebook, FaGithub, FaWhatsapp, FaEnvelope } from "react-icons/fa";

function Contacto() {
  return (
    <Card className="text-center">
      <Card.Body>
        <h5>Contacto</h5>
        <img
          src="/images/pfpimage.jpg"
          alt="Foto de Perfil"
          style={{
            width: "120px",
            height: "120px",
            borderRadius: "50%",
            objectFit: "cover",
            marginBottom: "20px",
            boxShadow: "0 0 10px #0fabbc"
          }}
        />

        <h3>Santiago Villamizar Mejia</h3>
        <p><FaEnvelope /> svillamizar@correo.iue.edu.co</p>
        <p><FaWhatsapp /> 3137755564</p>

        <div className="d-flex justify-content-center gap-3 my-3">
          <Button variant="outline-primary" href="https://www.instagram.com/svllamizar/?next=%2F&hl=es-la" target="_blank">
            <FaInstagram /> Instagram
          </Button>
          <Button variant="outline-info" href="https://www.linkedin.com/in/santiago-villamizar-mejia-6042a431b/" target="_blank">
            <FaLinkedin /> LinkedIn
          </Button>
          <Button variant="outline-primary" href="https://www.facebook.com/santiago.villamizar.754365" target="_blank">
            <FaFacebook /> Facebook
          </Button>
          <Button variant="outline-dark" href="https://github.com/Drkle" target="_blank">
            <FaGithub /> GitHub
          </Button>
        </div>

        <h5>Envíame un mensaje</h5>
        <form className="contact-form">
          <input type="text" name="name" placeholder="Tu Nombre" required />
          <input type="email" name="email" placeholder="Tu Correo Electrónico" required />
          <textarea name="message" placeholder="Escribe tu mensaje aquí..." required />
          <Button type="submit" className="mt-3">📩 Enviar Mensaje</Button>
        </form>

      </Card.Body>
    </Card>
  );
}

export default Contacto;

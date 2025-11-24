import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        {/* Sección principal del footer */}
        <div className="footer-section">
          <h3>Hotel Lavaggi</h3>
          <p>Disfruta de la mejor experiencia frente al mar con nosotros. Tu escape perfecto te espera.</p>
        </div>

        <div className="footer-section">
          <h4>Contacto</h4>
          <p>📞 +1 (123) 456-7890</p>
          <p>✉️ info@hotellavaggi.com</p>
          <p>📍 Av. Costera 123, Mar del Plata</p>
        </div>

        <div className="footer-section">
          <h4>Enlaces Rápidos</h4>
          <a href="#habitaciones">Habitaciones</a>
          <a href="#servicios">Servicios</a>
          <a href="#reservas">Reservas</a>
          <a href="#contacto">Contacto</a>
        </div>

        <div className="footer-section">
          <h4>Síguenos</h4>
          <div className="social-links">
            <a href="#" aria-label="Facebook">📘</a>
            <a href="#" aria-label="Instagram">📸</a>
            <a href="#" aria-label="Twitter">🐦</a>
          </div>
        </div>
      </div>

      {/* Línea inferior */}
      <div className="footer-bottom">
        <p>&copy; 2024 Hotel Lavaggi. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;
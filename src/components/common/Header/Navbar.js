import React, { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <span>🌊 Hotel Lavaggi</span>
        </div>
        
        <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <a href="#inicio" className="nav-link">Inicio</a>
          <a href="#habitaciones" className="nav-link">Habitaciones</a>
          <a href="#servicios" className="nav-link">Servicios</a>
          <a href="#reservas" className="nav-link">Reservas</a>
          <a href="#contacto" className="nav-link">Contacto</a>
        </div>

        <div className="nav-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
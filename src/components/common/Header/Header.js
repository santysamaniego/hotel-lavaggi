import React from 'react';
import Navbar from './Navbar';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      {/* Olas animadas en el fondo */}
      <div className="waves">
        <div className="wave wave-1"></div>
        <div className="wave wave-2"></div>
        <div className="wave wave-3"></div>
      </div>
      
      {/* Contenido del header */}
      <div className="header-content">
        <Navbar />
        <div className="hero-section">
          <h1>Hotel Lavaggi</h1>
          <p>Tu escape perfecto frente al mar</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
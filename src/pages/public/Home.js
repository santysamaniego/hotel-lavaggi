import React, { useState } from 'react';
import Modal from '../../components/ui/Modal/Modal';
import './Home.css';

const Home = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="home-page">
      {/* Sección de Bienvenida */}
      <section className="welcome-section">
        <div className="container">
          <h2>Bienvenido al Paraíso</h2>
          <p>Descubre la experiencia única de hospedarte frente al mar con todo el confort y elegancia que te mereces.</p>
          <button 
            className="cta-button"
            onClick={() => setIsModalOpen(true)}
          >
            Reservar Ahora
          </button>
        </div>
      </section>

      {/* Sección de Habitaciones (Preview) */}
      <section className="rooms-preview">
        <div className="container">
          <h2>Nuestras Habitaciones</h2>
          <div className="rooms-grid">
            <div className="room-card">
              <div className="room-image"></div>
              <h3>Habitación Standard</h3>
              <p>Comodidad y estilo a un precio accesible</p>
              <span>Desde $100/noche</span>
            </div>
            <div className="room-card">
              <div className="room-image"></div>
              <h3>Habitación Deluxe</h3>
              <p>Vistas al mar y amenities premium</p>
              <span>Desde $180/noche</span>
            </div>
            <div className="room-card">
              <div className="room-image"></div>
              <h3>Suite Presidencial</h3>
              <p>Lujo y espacio para experiencias únicas</p>
              <span>Desde $300/noche</span>
            </div>
          </div>
        </div>
      </section>

      {/* Modal de Reserva */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Realizar Reserva"
      >
        <div className="reservation-modal">
          <p>Próximamente: Formulario de reserva integrado con Firebase</p>
          <button 
            className="close-modal-btn"
            onClick={() => setIsModalOpen(false)}
          >
            Cerrar
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default Home;
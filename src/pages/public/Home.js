import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../../components/public/Hero';

const Home = () => {
  return (
    <div className="home-page">
      <Hero 
        title="Hotel Lavaggi"
        subtitle="Tu refugio frente al mar en La Lucila del Mar"
        primaryButton={{ text: "Reservar ahora", link: "/disponibilidad" }}
        secondaryButton={{ text: "Ver habitaciones", link: "/habitaciones" }}
      />
      
      <section className="welcome-section">
        <div className="container">
          <div className="welcome-content">
            <div className="welcome-text">
              <h2>Bienvenido al Hotel Lavaggi</h2>
              <p>
                Disfruta de una experiencia única en nuestro hotel frente al mar en La Lucila del Mar. 
                Ofrecemos confort, tranquilidad y un servicio personalizado para que tu estadía sea inolvidable.
              </p>
              <p>
                Nuestras habitaciones están diseñadas para brindarte el máximo comfort, 
                con vistas al mar y amenities de primera calidad.
              </p>
              <Link to="/habitaciones" className="btn btn-primary">
                Explorar más
              </Link>
            </div>
            <div className="welcome-image">
              <img src="/images/lobby.jpg" alt="Lobby del Hotel Lavaggi" />
            </div>
          </div>
        </div>
      </section>

      <section className="featured-rooms">
        <div className="container">
          <h2>Nuestras Habitaciones</h2>
          <div className="rooms-grid">
            <div className="room-card">
              <img src="/images/room-standard.jpg" alt="Habitación Standard" />
              <div className="room-info">
                <h3>Habitación Standard</h3>
                <p>Desde $350/noche</p>
                <Link to="/disponibilidad" className="btn btn-primary">
                  Reservar
                </Link>
              </div>
            </div>
            <div className="room-card">
              <img src="/images/room-superior.jpg" alt="Habitación Superior" />
              <div className="room-info">
                <h3>Habitación Superior</h3>
                <p>Desde $450/noche</p>
                <Link to="/disponibilidad" className="btn btn-primary">
                  Reservar
                </Link>
              </div>
            </div>
            <div className="room-card">
              <img src="/images/room-deluxe.jpg" alt="Suite Deluxe" />
              <div className="room-info">
                <h3>Suite Deluxe</h3>
                <p>Desde $600/noche</p>
                <Link to="/disponibilidad" className="btn btn-primary">
                  Reservar
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
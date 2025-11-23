import React from 'react';
import { Link } from 'react-router-dom';

const Hero = ({ title, subtitle, primaryButton, secondaryButton }) => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>{title}</h1>
        <p>{subtitle}</p>
        <div className="hero-buttons">
          <Link to={primaryButton.link} className="btn btn-primary">
            {primaryButton.text}
          </Link>
          <Link to={secondaryButton.link} className="btn btn-secondary">
            {secondaryButton.text}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
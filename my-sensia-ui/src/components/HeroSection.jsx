import React from 'react';
import './HeroSection.css'; // Make sure this path is correct

const HeroSection = () => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-content">
        <h1>Effortlessly Update & Manage Your Project Details with woodls</h1>
        <p>
          woodls empowers users to seamlessly manage and update all their project information, track
          progress, and mention every crucial detail. Keep your projects organized and always up-to-date,
          ensuring clarity and collaboration.
        </p>
        <div className="button-container">
          <button className="primary-btn">Start Managing Projects Today</button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

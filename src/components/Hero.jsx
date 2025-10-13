// src/components/Hero.jsx
import '../styles/Hero.css';
import avatar from '../imag/tarekimag.WebP';
import facebookIcon from '../imag/icon/facebook.png';
import linkedinIcon from '../imag/icon/linkedin.png';
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1>Bienvenue sur mon portfolio</h1>
          <p>Découvrez mes projets, compétences et mon parcours en développement web.</p>
          <div className="glow-line"></div>
          <h2>je suis TAREK</h2>
          <p>Développeur Front-End passionné par React et JavaScript</p>
          <Link to="/contact" className="btn">Contactez-moi</Link>
        </div>

        <div className="avatar-container">
          <img 
            src={avatar}
            alt="Avatar"
            className="hero-avatar"
          />
          <div className="moving-dot"></div>

         
          <div className="social-icons">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <img src={facebookIcon} alt="Facebook" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
              <img src={linkedinIcon} alt="LinkedIn" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;

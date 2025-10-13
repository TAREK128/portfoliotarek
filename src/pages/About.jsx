import React from 'react';
import '../styles/About.css';
import avatar from '../imag/developer-about.WebP';

function About() {
  return (
    <>

      <section className="about-page">
        <div className="about-container">
          <div className="about-image">
            <img src={avatar} alt="Tarek Developer" />
          </div>
          <div className="about-text">
            <h1>À propos de moi</h1>
            <p>
              Bonjour! Je suis Tarek, développeur Front-End passionné par React et JavaScript.
              J'adore créer des interfaces interactives et des expériences utilisateur intuitives.
            </p>
            <p>
              Depuis plusieurs années, j'ai travaillé sur des projets personnels et professionnels,
              développant mes compétences en HTML, CSS, JavaScript et React.
            </p>
            <p>
              Mon objectif est de construire des applications web performantes et élégantes,
              tout en améliorant constamment mes connaissances en développement web.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;

// src/pages/Journey.jsx
import React from "react";
import "../styles/Journey.css";
import journeyImg from "../imag/Journey.WebP";

function Journey() {
  return (
    <section className="journey-page">
      <div className="journey-container">
        <div className="journey-image">
          <img src={journeyImg} alt="Mon parcours - Tarek" />
        </div>

        <div className="journey-text">
          <h1>Mon Parcours</h1>
          <p>
            Mon aventure dans le développement web a commencé par une passion
            pour la création et la technologie. Après avoir exploré le design et
            les interfaces, j’ai décidé de me concentrer sur le développement
            Front-End.
          </p>
          <p>
            J’ai suivi la formation <strong>Développeur Web</strong> chez
            OpenClassrooms, où j’ai réalisé plusieurs projets concrets utilisant
            HTML, CSS, JavaScript, et React.
          </p>
          <p>
            Aujourd’hui, je continue à apprendre et à perfectionner mes
            compétences, en explorant des technologies modernes telles que
            <strong> Redux, Node.js</strong> et l’optimisation SEO.
          </p>
          <p>
            Mon objectif : devenir un développeur complet, capable de créer des
            applications performantes, accessibles et esthétiques.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Journey;


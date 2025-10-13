// src/pages/Skills.jsx
import React from "react";
import skillIcon from "../imag/skill.WebP";
import "../styles/Skills.css";

function Skills() {
  return (
    <>

      <section className="skills-page">
  <div className="skills-container">
    <div className="skills-text">
      <p className="skills-description">
        Dans cette section, vous trouverez mes compétences techniques en développement web : maîtrise de 
        <span className="highlight"> HTML5</span>, 
        <span className="highlight"> CSS3</span>, 
        <span className="highlight"> SASS</span>, 
        <span className="highlight"> JavaScript ES6+</span>, ainsi que des frameworks et bibliothèques modernes comme 
        <span className="highlight"> React.js</span>, 
        <span className="highlight"> React Router</span>, 
        <span className="highlight"> Redux</span>, 
        <span className="highlight"> Node.js</span> et 
        <span className="highlight"> Express</span>. Je suis également à l'aise avec la gestion de versions et le travail collaboratif grâce à Git et GitHub.
      </p>

      <p className="skills-description">
        Parallèlement, je possède des soft skills essentielles : autonomie et rigueur, travail en équipe selon les méthodologies Agile, curiosité et veille technologique, ainsi qu'une créativité et un sens du design développés.
      </p>

      <p className="skills-description">
        <strong>Accessibilité et SEO :</strong> Je m'assure que ce site est facile à utiliser par tous, y compris les utilisateurs de lecteurs d'écran ou de navigation au clavier, et qu'il est optimisé pour les moteurs de recherche afin d'améliorer sa visibilité sur Google et d'autres moteurs de recherche.
      </p>
      <h2>Technologies</h2>
      <ul>
        <li>HTML5 / CSS3 / SASS</li>
        <li>JavaScript ES6+</li>
        <li>React.js / React Router</li>
        <li>Redux / Node.js / Express</li>
        <li>Git / GitHub</li>
      </ul>

      <h2>Soft Skills</h2>
      <ul>
        <li>Autonomie et rigueur</li>
        <li>Travail en équipe / Méthodologie Agile</li>
        <li>Curiosité et veille technologique</li>
        <li>Créativité et sens du design</li>
      </ul>
    </div>

    
    <div className="skills-image" aria-label="Icône représentant les compétences de Tarek">
      <img src={skillIcon} alt="Icône compétences Tarek" />
    </div>
  </div>
</section>

    </>
  );
}

export default Skills;

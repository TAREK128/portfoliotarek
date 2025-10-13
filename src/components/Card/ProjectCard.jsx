// src/Card/ProjectCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './ProjectCard.css';
import proja from "../../imag/proja.WebP"; 

function ProjectCard() {
  return (
    <Link to="/projects" className="proj-card">
      <img src={proja} alt="Mes Projets" className="proj-icon" />
      <h3>Mes Projets</h3>
      <p>Découvrez mes projets web réalisés avec HTML, CSS, JavaScript et React, incluant SEO et accessibilité.</p>
    </Link>
  );
}

export default ProjectCard;
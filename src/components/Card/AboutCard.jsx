// src/components/AboutCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import "./AboutCard.css";
import avatar from "../../imag/developer-about.WebP";


function AboutCard() {
  return (
    <Link to="/about" className="about-card">
      <img src={avatar} alt="Tarek Developer" className="about-icon" />
      <h3>À propos de moi</h3>
      <p>Développeur Front-End passionné par React et JavaScript.</p>
    </Link>
  );
}

export default AboutCard;

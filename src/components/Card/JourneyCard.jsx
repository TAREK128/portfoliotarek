// src/components/Card/JourneyCard.jsx
import React from "react";
import { Link } from "react-router-dom";
import "./JourneyCard.css";
import journeyImg from "../../imag/Journey.WebP";

function JourneyCard() {
  return (
    <Link to="/journey" className="journey-card">
      <img src={journeyImg} alt="Mon parcours" className="journey-icon" />
      <h3>Mon Parcours</h3>
      <p>Découvrez mon parcours, mes expériences et mes projets passés.</p>
    </Link>
  );
}

export default JourneyCard;

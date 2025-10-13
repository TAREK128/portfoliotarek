
import React from "react";
import { Link } from "react-router-dom";
import "../Card/SkillCard.css"; 
import skillImg from "../../imag/skill.WebP"; 

function SkillCard() {
  return (
    <Link to="/skills" className="my-skill-card">
      <div className="my-skill-card-content">
        <div className="my-skill-image">
          <img src={skillImg} alt="Compétences" />
        </div>
        <div className="my-skill-text">
          <h2>Compétences</h2>
          <p>
            Découvrez mes compétences techniques 
          
          </p>
        </div>
      </div>
    </Link>
  );
}

export default SkillCard;

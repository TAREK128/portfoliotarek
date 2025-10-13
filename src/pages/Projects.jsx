import React from "react";
import '../styles/Projects.css';
import proja from "../imag/proja.WebP";

// Images des projets
import booki from "../imag/booki.WebP";
import ohmyfood from "../imag/ohmyfood.WebP";
import suofi from "../imag/suofi.WebP";
import soe from "../imag/soe.WebP";
import bank from "../imag/bank.WebP";
import kaza from "../imag/kaza.WebP";

const projects = [
  {
    title: "Créez la page d'accueil d'une agence de voyage",
    description:
      "Développement de la page d’accueil responsive d’une agence de voyage avec HTML et CSS, en suivant les maquettes Figma mobile, tablette et desktop.",
    tools: ["HTML", "CSS", "Responsive Design"],
    image: booki,
    linkDemo: "https://tarek128.github.io/BOOKI/",
    linkGit: "https://github.com/TAREK128/BOOKI",
  },
  {
    title: "Améliorez l'interface d'un site mobile avec des animations CSS",
    description:
      "Implémentation mobile-first de la plateforme OhMyFood, avec animations CSS pour enrichir l’expérience utilisateur et utilisation de SASS pour organiser les styles.",
    tools: ["HTML", "SASS", "CSS Animations", "Git/GitHub"],
    image: ohmyfood,
    linkDemo: "https://tarek128.github.io/OhMyFood/",
    linkGit: "https://github.com/TAREK128/OhMyFood",
  },
  {
    title: "Créez une page web dynamique avec JavaScript",
    description:
      "Développement du site d’une architecte d’intérieur avec JavaScript. Gestion du DOM, création d’une page de connexion et d’une modale, et communication avec une API.",
    tools: ["JavaScript", "API", "DOM", "HTML/CSS"],
    image: suofi,
    linkDemo: "#",
    linkGit: "https://github.com/TAREK128/Portfolio-architecte-sophie-bluel",
  },
  {
    title: "Optimisez le référencement d'un site de photographe",
    description:
      "Analyse et optimisation des performances, SEO et accessibilité d’un site de photographe freelance. Rapport complet avant/après avec Lighthouse et WAVE.",
    tools: ["SEO", "Accessibilité", "Lighthouse", "Wave"],
    image: soe,
    linkDemo: "#",
    linkGit:
      "https://github.com/TAREK128/Optimisez-le-r-f-rencement-d-un-site-de-photographe/tree/main",
  },
  {
    title: "Implémentez le front-end d'une application bancaire avec React",
    description:
      "Développement du front-end d’ArgentBank avec React et Redux. Connexion avec une API REST pour l’authentification et la gestion des transactions.",
    tools: ["React", "Redux", "API REST", "Swagger", "Node.js"],
    image: bank,
    linkDemo: "#",
    linkGit: "https://github.com/TAREK128/ArgentBank-Frontend/tree/main",
  },
  {
    title: "Créez une application web de location immobilière avec React",
    description:
      "Développement de l’application Kasa avec React, React Router et Vite. Gestion des composants, des routes et animations CSS avec SASS.",
    tools: ["React", "React Router", "Vite", "SASS", "JSON"],
    image: kaza,
    linkDemo: "#",
    linkGit: "https://github.com/TAREK128/kasa/tree/main/src",
  },
];

export default function Projects() {
  return (
    <section className="projects">
      <div className="projects__banner">
        <img src={proja} alt="Banner projets" className="projects__banner-img" />
        <h1 className="projects__title">Mes Projets</h1>
      </div>

      <div className="projects__container">
        {projects.map((project, index) => (
          <div key={index} className="projects__card">
            <div className="projects__info">
              <h2 className="projects__card-title">{project.title}</h2>
              <p className="projects__description">{project.description}</p>
              <ul className="projects__tools">
                {project.tools.map((tool, i) => (
                  <li key={i} className="projects__tool">{tool}</li>
                ))}
              </ul>
              <div className="projects__links">
                <a href={project.linkDemo} target="_blank" rel="noreferrer" className="projects__link">
                  🔗 Demo
                </a>
                <a href={project.linkGit} target="_blank" rel="noreferrer" className="projects__link">
                  💻 GitHub
                </a>
              </div>
            </div>
            <div className="projects__image">
               <a href={project.image} target="_blank" rel="noopener noreferrer">
    <img
      src={project.image}
      alt={project.title}
      className="projects__img"
      loading="lazy"
      decoding="async"
      width="1900"
      height="800"
    />
  </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

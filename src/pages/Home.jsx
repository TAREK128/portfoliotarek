import React from 'react';
import Hero from '../components/Hero';
import AboutCard from '../components/Card/AboutCard';
import SkillCard from '../components/Card/SkillCard';
import ProjectCard from '../components/Card/ProjectCard';
import JourneyCard from "../components/Card/JourneyCard";

function Home() {
  return (
    <>
      <Hero />
      <div className="cards-container">
        <AboutCard />

       <SkillCard /> 

       <ProjectCard />

       <JourneyCard />
      </div>
    </>
  );
}

export default Home;

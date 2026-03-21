import React, { useState } from 'react';
import ParticleBackground from './components/ParticleBackground';
import Navbar from './components/Navbar';
import LoaderScreen from './components/LoaderScreen';
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import SkillsSection from './sections/SkillsSection';
import InternshipSection from './sections/InternshipSection';
import ProjectsSection from './sections/ProjectsSection';
import CertificatesSection from './sections/CertificatesSection';
import AchievementsSection from './sections/AchievementsSection';
import EducationSection from './sections/EducationSection';
import ContactSection from './sections/ContactSection';
import FooterSection from './sections/FooterSection';

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <LoaderScreen onComplete={() => setLoading(false)} />}
      <main
        className="relative min-h-screen text-white overflow-hidden bg-transparent"
        style={{ visibility: loading ? 'hidden' : 'visible' }}
      >
        <ParticleBackground />
        <Navbar />
        <div id="home">
          <HeroSection />
        </div>
        <AboutSection />
        <SkillsSection />
        <InternshipSection />
        <ProjectsSection />
        <CertificatesSection />
        <AchievementsSection />
        <EducationSection />
        <ContactSection />
      </main>
      <FooterSection />
    </>
  );
}

export default App;

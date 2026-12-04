import { MotionConfig } from 'framer-motion';
import { useState } from 'react';
import AboutEducationSection from './components/AboutEducationSection';
import ConstellationContactSection from './components/ConstellationContactSection';
import ExperienceSection from './components/ExperienceSection';
import HeroSection from './components/HeroSection';
import HighlightsSection from './components/HighlightsSection';
import { ImageLightbox, ScrollProgressBar } from './components/MotionPrimitives';
import Navbar from './components/Navbar';
import ProjectsSection from './components/ProjectsSection';
import ResearchSection from './components/ResearchSection';
import SkillsSection from './components/SkillsSection';

export default function App() {
  const [lightboxItem, setLightboxItem] = useState(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0B1221] text-[#F7F3EC]">
        <ScrollProgressBar />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[#D8B77C] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#0B1221]"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content">
          <HeroSection />
          <HighlightsSection />
          <AboutEducationSection />
          <ResearchSection onOpenLightbox={setLightboxItem} />
          <ProjectsSection onOpenLightbox={setLightboxItem} />
          <SkillsSection />
          <ExperienceSection />
          <ConstellationContactSection />
        </main>

        <ImageLightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
      </div>
    </MotionConfig>
  );
}

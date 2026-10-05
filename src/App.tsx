import { MotionConfig } from 'framer-motion';
import { useCallback, useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { AboutSection } from './components/sections/AboutSection';
import { ContactSection } from './components/sections/ContactSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { HeroSection } from './components/sections/HeroSection';
import { ProblemSolvingSection } from './components/sections/ProblemSolvingSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { Preloader } from './components/ui/Preloader';

export default function App() {
  const [ready, setReady] = useState(false);

  const handlePreloaderComplete = useCallback(() => {
    setReady(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-obsidian-950 text-slate-50">
        {!ready && <Preloader onComplete={handlePreloaderComplete} />}

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-cobalt-400 focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-obsidian-950"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ExperienceSection />
          <ProblemSolvingSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

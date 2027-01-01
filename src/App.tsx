import { useCallback, useEffect, useState } from 'react';
import { SvgFilters } from './components/SvgFilters';
import { Preloader } from './components/Preloader';
import { LiquidCursor } from './components/LiquidCursor';
import { HeroGrid3D } from './components/HeroGrid3D';
import { AccentKey, Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { SkillsEducation } from './components/SkillsEducation';
import { ContactFooter } from './components/ContactFooter';
import { FloatingWidgets } from './components/FloatingWidgets';
import { ResumeModal } from './components/ResumeModal';

const SECTION_IDS = ['home', 'about', 'experience', 'projects', 'skills', 'contact'];

export default function App() {
  const [showLoader, setShowLoader] = useState(true);
  const [accent, setAccent] = useState<AccentKey>('blue');
  const [activeSection, setActiveSection] = useState('home');
  const [resumeOpen, setResumeOpen] = useState(false);

  // Sync accent attribute to root html element (strictly within Gauri's 3 custom accents)
  useEffect(() => {
    document.documentElement.setAttribute('data-accent', accent);
  }, [accent]);

  // Lock scroll during brief splash preloader
  useEffect(() => {
    document.documentElement.style.overflow = showLoader ? 'hidden' : '';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [showLoader]);

  // Scroll-spy for liquid gooey navbar pill
  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      Boolean
    ) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          const id = visible[0].target.id;
          setActiveSection(id === 'contact' ? 'skills' : id);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.15, 0.4, 0.65] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleLoaderDone = useCallback(() => setShowLoader(false), []);

  return (
    <div className="portfolio-app">
      <SvgFilters />
      <HeroGrid3D />
      <LiquidCursor />

      <div className="relative z-[1]">
        <Navbar
          activeSection={activeSection}
          accent={accent}
          onAccentChange={setAccent}
          onOpenResume={() => setResumeOpen(true)}
          onNavigate={handleNavigate}
        />

        <main>
          <Hero onOpenResume={() => setResumeOpen(true)} onNavigate={handleNavigate} />
          <About onOpenResume={() => setResumeOpen(true)} />
          <Experience />
          <Projects />
          <SkillsEducation />
          <ContactFooter onOpenResume={() => setResumeOpen(true)} />
        </main>
      </div>

      <FloatingWidgets />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      {showLoader && <Preloader onDone={handleLoaderDone} />}
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Github, Plus } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';

/** Unique 60fps CSS/SVG ambient artwork shown while no screenshot is loaded yet */
function ProjectAmbientArtwork({ project }: { project: ProjectItem }) {
  if (project.id === 'suryadrishti') {
    return (
      <div className="proj-ambient proj-ambient-solar" aria-hidden="true">
        <div className="solar-stage">
          <span className="solar-ring solar-ring-1" />
          <span className="solar-ring solar-ring-2" />
          <span className="solar-ring solar-ring-3" />
          <span className="solar-ring solar-ring-4" />
          <span className="solar-orbit-wrap">
            <span className="solar-orbit-dot" />
          </span>
          <span className="solar-core" />
        </div>
      </div>
    );
  }

  if (project.id === 'predictive-maintenance') {
    return (
      <div className="proj-ambient proj-ambient-maint" aria-hidden="true">
        <div className="maint-stage">
          {/* Smooth spinning interlocking gears */}
          <svg
            className="maint-gear maint-gear-lg"
            viewBox="0 0 100 100"
            fill="none"
          >
            <path
              d="M50 8 L56 8 L58 19 A32 32 0 0 1 67 23 L76 16 L80 20 L73 29 A32 32 0 0 1 77 38 L88 40 L88 46 L77 48 A32 32 0 0 1 73 57 L80 66 L76 70 L67 63 A32 32 0 0 1 58 67 L56 78 L50 78 L48 67 A32 32 0 0 1 39 63 L30 70 L26 66 L33 57 A32 32 0 0 1 29 48 L18 46 L18 40 L29 38 A32 32 0 0 1 33 29 L26 20 L30 16 L39 23 A32 32 0 0 1 48 19 Z"
              fill="rgba(176, 208, 232, 0.36)"
              stroke="rgba(36, 80, 116, 0.34)"
              strokeWidth="1.6"
            />
            <circle cx="53" cy="43" r="14" fill="rgba(255, 255, 255, 0.72)" stroke="rgba(36, 80, 116, 0.34)" strokeWidth="1.6" />
            <circle cx="53" cy="43" r="6" fill="rgba(216, 204, 242, 0.65)" />
          </svg>
          <svg
            className="maint-gear maint-gear-sm"
            viewBox="0 0 100 100"
            fill="none"
          >
            <path
              d="M50 12 L57 12 L59 24 A28 28 0 0 1 68 29 L78 22 L83 27 L76 37 A28 28 0 0 1 80 46 L92 48 L92 55 L80 57 A28 28 0 0 1 76 66 L83 76 L78 81 L68 74 A28 28 0 0 1 59 78 L57 90 L50 90 L48 78 A28 28 0 0 1 39 74 L29 81 L24 76 L31 66 A28 28 0 0 1 27 57 L15 55 L15 48 L27 46 A28 28 0 0 1 31 37 L24 27 L29 22 L39 29 A28 28 0 0 1 48 24 Z"
              fill="rgba(216, 204, 242, 0.42)"
              stroke="rgba(79, 61, 124, 0.3)"
              strokeWidth="1.8"
            />
            <circle cx="53.5" cy="51" r="11" fill="rgba(255, 255, 255, 0.78)" stroke="rgba(79, 61, 124, 0.3)" strokeWidth="1.6" />
          </svg>

          {/* Sensor pulse line with GPU-composited travelling scan highlight */}
          <div className="maint-pulse-track">
            <svg viewBox="0 0 420 64" className="maint-pulse-svg" fill="none">
              <path
                d="M0 36 L68 36 L84 36 L98 24 L112 46 L128 10 L144 54 L160 28 L174 36 L246 36 L262 20 L276 48 L292 14 L308 46 L322 36 L420 36"
                stroke="rgba(36, 80, 116, 0.42)"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="maint-pulse-scanner" />
          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'feline-vocal') {
    return (
      <div className="proj-ambient proj-ambient-feline" aria-hidden="true">
        <div className="feline-stage">
          <span className="feline-arc feline-arc-left feline-arc-1" />
          <span className="feline-arc feline-arc-left feline-arc-2" />
          <span className="feline-arc feline-arc-left feline-arc-3" />
          <span className="feline-arc feline-arc-right feline-arc-1" />
          <span className="feline-arc feline-arc-right feline-arc-2" />
          <span className="feline-arc feline-arc-right feline-arc-3" />
          <div className="feline-core">
            <svg viewBox="0 0 64 64" className="w-10 h-10" fill="none">
              <path
                d="M16 42 V24 L26 32 Q32 30 38 32 L48 24 V42 C48 50 40 54 32 54 C24 54 16 50 16 42 Z"
                fill="rgba(216, 204, 242, 0.65)"
                stroke="rgba(79, 61, 124, 0.45)"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <circle cx="26" cy="40" r="2.2" fill="rgba(79, 61, 124, 0.6)" />
              <circle cx="38" cy="40" r="2.2" fill="rgba(79, 61, 124, 0.6)" />
              <path d="M29 45 Q32 48 35 45" stroke="rgba(79, 61, 124, 0.58)" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </div>
    );
  }

  // Default / chronos-sonic: animated equalizer / FFT audio bars
  const barHeights = [34, 58, 86, 46, 94, 68, 40, 88, 62, 100, 52, 76, 38, 84, 56, 44, 72, 30];
  return (
    <div className="proj-ambient proj-ambient-fft" aria-hidden="true">
      <div className="fft-stage">
        <div className="fft-bars">
          {barHeights.map((h, i) => (
            <span
              key={i}
              className={`fft-bar fft-bar-${i % 3}`}
              style={
                {
                  height: `${h}%`,
                  animationDuration: `${1.05 + (i % 5) * 0.22}s`,
                  animationDelay: `${(i % 7) * -0.18}s`,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
        <span className="fft-baseline" />
      </div>
    </div>
  );
}

/** Background image slot with smooth scale(1.06) + cursor parallax and unique ambient pastel fallback */
function ProjectBgMedia({ project }: { project: ProjectItem }) {
  const [imgFailed, setImgFailed] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  const fallbackBg =
    project.accent === 'peach'
      ? 'from-[#FFF4ED] via-[#FFE2D1] to-[#D8CCF2]/55'
      : project.accent === 'lavender'
        ? 'from-[#F6F3FC] via-[#E6DDF9] to-[#B0D0E8]/55'
        : 'from-[#F2F7FC] via-[#D8E8F5] to-[#D8CCF2]/50';

  return (
    <div className="proj-bg" aria-hidden="true">
      <div className={`proj-bg-fallback absolute inset-0 bg-gradient-to-br ${fallbackBg}`}>
        {(!imgLoaded || imgFailed) && <ProjectAmbientArtwork project={project} />}
      </div>
      {!imgFailed && (
        <img
          src={project.imageUrl}
          alt={project.name}
          onLoad={() => setImgLoaded(true)}
          onError={() => setImgFailed(true)}
          referrerPolicy="no-referrer"
          className={`proj-bg-img${imgLoaded ? ' active' : ''}`}
        />
      )}
      <div className="proj-bg-overlay" />
    </div>
  );
}

/** Optional thumbnail preview inside the expanded circular clip-path drawer */
function ProjectDrawerThumb({ project }: { project: ProjectItem }) {
  const [imgFailed, setImgFailed] = useState(false);
  if (imgFailed) return null;

  return (
    <div className="proj-drawer-item mb-4 rounded-2xl overflow-hidden border border-[rgba(27,36,50,0.08)] max-h-[168px] w-full max-w-[360px]">
      <img
        src={project.imageUrl}
        alt={`${project.name} preview`}
        onError={() => setImgFailed(true)}
        referrerPolicy="no-referrer"
        className="w-full h-[168px] object-cover object-top"
      />
    </div>
  );
}

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  isActive: boolean;
  isOpen: boolean;
  onToggle: () => void;
}

function ProjectCard({ project, index, isActive, isOpen, onToggle }: ProjectCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const plusRef = useRef<HTMLButtonElement>(null);

  const handleCardMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el || isOpen || window.innerWidth < 768) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const r = el.getBoundingClientRect();
    const relX = e.clientX - r.left;
    const relY = e.clientY - r.top;
    const nx = relX / Math.max(r.width, 1) - 0.5;
    const ny = relY / Math.max(r.height, 1) - 0.5;

    // Exact ±5deg 3D tilt + cursor-tracked pastel radial sheen + opposite-direction parallax
    el.style.setProperty('--pry', `${(10 * nx).toFixed(2)}deg`);
    el.style.setProperty('--prx', `${(-10 * ny).toFixed(2)}deg`);
    el.style.setProperty('--px', `${((relX / Math.max(r.width, 1)) * 100).toFixed(1)}%`);
    el.style.setProperty('--py', `${((relY / Math.max(r.height, 1)) * 100).toFixed(1)}%`);
    el.style.setProperty('--img-x', `${(-16 * nx).toFixed(1)}px`);
    el.style.setProperty('--img-y', `${(-12 * ny).toFixed(1)}px`);
    el.style.setProperty('--sheen-op', '1');
  };

  const handleCardLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--prx', '0deg');
    el.style.setProperty('--pry', '0deg');
    el.style.setProperty('--img-x', '0px');
    el.style.setProperty('--img-y', '0px');
    el.style.setProperty('--sheen-op', '0');
  };

  // Record exact click coordinates relative to the card for the circular clip-path burst
  const handlePlusClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const card = cardRef.current;
    if (card) {
      const r = card.getBoundingClientRect();
      const bx = e.clientX - r.left;
      const by = e.clientY - r.top;
      // Fallback to button center for keyboard activation (detail === 0)
      if (e.detail === 0) {
        const br = e.currentTarget.getBoundingClientRect();
        card.style.setProperty('--burst-x', `${(br.left + br.width / 2 - r.left).toFixed(1)}px`);
        card.style.setProperty('--burst-y', `${(br.top + br.height / 2 - r.top).toFixed(1)}px`);
      } else {
        card.style.setProperty('--burst-x', `${bx.toFixed(1)}px`);
        card.style.setProperty('--burst-y', `${by.toFixed(1)}px`);
      }
      // Reset tilt smoothly when opening
      if (!isOpen) {
        card.style.setProperty('--prx', '0deg');
        card.style.setProperty('--pry', '0deg');
        card.style.setProperty('--sheen-op', '0');
      }
    }
    onToggle();
  };

  // Gentle magnetic hover pull on the + burst button
  const handlePlusMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = plusRef.current;
    if (!btn || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = btn.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) * 0.22;
    const dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
    btn.style.setProperty('--bx', `${dx.toFixed(1)}px`);
    btn.style.setProperty('--by', `${dy.toFixed(1)}px`);
  };

  const handlePlusLeave = () => {
    const btn = plusRef.current;
    if (!btn) return;
    btn.style.setProperty('--bx', '0px');
    btn.style.setProperty('--by', '0px');
  };

  return (
    <div
      className="proj-slot"
      style={{ transitionDelay: `${index * 0.08}s` }}
    >
      <article
        ref={cardRef}
        onMouseMove={handleCardMove}
        onMouseLeave={handleCardLeave}
        className={`proj-card${isActive ? ' proj-card-active' : ''}${isOpen ? ' proj-card-open' : ''}`}
      >
        <ProjectBgMedia project={project} />

        {/* Cursor-following radial light sheen (Powder Blue / Soft Lavender / Warm Sunset Peach) */}
        <div className="proj-sheen" aria-hidden="true" />

        {/* Resting Card Foreground */}
        <div className={`proj-info${isOpen ? ' hidden' : ''}`}>
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#245074] mb-1.5">
            {project.eyebrow}
            {project.metric ? ` · ${project.metric}` : ''}
          </p>
          <h3 className="font-['Space_Grotesk'] text-[clamp(1.7rem,3.4vw,2.75rem)] font-extrabold tracking-tight text-[#1E2430] leading-[1.03] mb-2">
            {project.name}
          </h3>
          <p className="text-[15px] text-[#3C4A60] max-w-xl leading-relaxed mb-3">
            {project.shortDesc}
          </p>
          <div className="flex flex-wrap items-center gap-1.5">
            {project.tech.slice(0, 4).map((t) => (
              <span
                key={t}
                className="px-3 py-1 rounded-full text-[11.5px] font-bold text-[#1E2430] bg-white/88 border border-[rgba(30,36,48,0.1)] backdrop-blur-sm shadow-[0_2px_8px_rgba(30,36,48,0.05)]"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Right Action Column */}
        <div className={`proj-actions${isOpen ? ' expanded' : ''}`}>
          <button
            ref={plusRef}
            type="button"
            className={`proj-action-btn proj-plus-btn${isOpen ? ' active' : ''}`}
            onMouseMove={handlePlusMove}
            onMouseLeave={handlePlusLeave}
            onClick={handlePlusClick}
            aria-label={isOpen ? `Close ${project.name} details` : `Expand ${project.name} details`}
            aria-expanded={isOpen}
          >
            <Plus
              size={26}
              strokeWidth={1.85}
              className={`proj-plus-icon${isOpen ? ' is-open' : ''}`}
            />
          </button>
          {project.githubUrl && !isOpen && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="proj-action-btn"
              aria-label={`View ${project.name} on GitHub`}
              title="Open GitHub repository"
            >
              <Github size={17} />
            </a>
          )}
        </div>

        {/* Snappy 0.55s Circular Clip-Path Burst Drawer with Staggered Text & Tag Reveals */}
        <div className={`proj-expand${isOpen ? ' open' : ''}`} aria-hidden={!isOpen}>
          <div>
            <p className="proj-drawer-item text-[11px] font-bold uppercase tracking-[0.14em] text-[#245074] mb-1.5" style={{ transitionDelay: '90ms' }}>
              {project.eyebrow}
              {project.language ? ` · ${project.language}` : ''}
            </p>
            <h3 className="proj-drawer-item font-['Space_Grotesk'] text-[clamp(1.4rem,2.4vw,2rem)] font-bold text-[#1E2430] leading-tight mb-3" style={{ transitionDelay: '140ms' }}>
              {project.name}
            </h3>
            <ProjectDrawerThumb project={project} />
            <p className="proj-drawer-item text-[15px] text-[#3C4A60] leading-relaxed mb-4 max-w-2xl" style={{ transitionDelay: '190ms' }}>
              {project.description}
            </p>
            <ul className="proj-drawer-item space-y-1.5 text-[14px] text-[#3C4A60] list-disc pl-5 mb-5 max-w-2xl" style={{ transitionDelay: '240ms' }}>
              {project.highlights.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          </div>

          <div
            className="proj-drawer-item flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[rgba(27,36,50,0.08)]"
            style={{ transitionDelay: '280ms' }}
          >
            <div className="flex flex-wrap items-center gap-1.5">
              {project.tech.map((t, i) => (
                <span
                  key={t}
                  className="proj-drawer-tag px-2.5 py-1 rounded-full text-[11.5px] font-semibold text-[#1E2430] bg-white/90 border border-[rgba(30,36,48,0.1)]"
                  style={{ transitionDelay: `${300 + i * 35}ms` }}
                >
                  {t}
                </span>
              ))}
            </div>
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1E2430] text-white text-[13.5px] font-semibold hover:bg-[#245074] transition-colors whitespace-nowrap"
              >
                <Github size={15} />
                <span>View on GitHub</span>
                <ExternalLink size={13} />
              </a>
            ) : (
              <span className="text-[12.5px] font-semibold text-[#82401F]">
                Space-Tech · Time-Series ML
              </span>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInView(true);
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        setInView(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const scrollToProject = (idx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(PROJECTS.length - 1, idx));
    const slot = track.children[clamped] as HTMLElement | undefined;
    if (slot) {
      const targetLeft = slot.offsetLeft - (track.clientWidth - slot.clientWidth) / 2;
      track.scrollTo({ left: targetLeft, behavior: 'smooth' });
      setActiveIdx(clamped);
      setExpandedId(null);
    }
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    let closest = 0;
    let minDist = Infinity;
    Array.from(track.children).forEach((child, i) => {
      const el = child as HTMLElement;
      const dist = Math.abs(el.offsetLeft + el.clientWidth / 2 - center);
      if (dist < minDist) {
        minDist = dist;
        closest = i;
      }
    });
    setActiveIdx(closest);
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      className={`projects-section slide-section slide-sheet${inView ? ' proj-in-view' : ''}`}
    >
      <div className="max-w-[1200px] mx-auto px-6 text-center mb-4">
        <span className="section-kicker mb-3">Projects</span>
        <h2 className="font-['Space_Grotesk'] text-[clamp(1.85rem,3.4vw,2.6rem)] font-bold tracking-tight text-[#1B2432] mt-3">
          Selected Engineering Builds
        </h2>
        <p className="text-[15.5px] text-[#5B6A82] mt-2 max-w-xl mx-auto">
          Click the plus button on any card to burst open its architecture, stack, and verified GitHub link.
        </p>
      </div>

      <div className="relative w-full">
        <button
          type="button"
          className="carousel-arrow-btn left-5 hidden md:flex"
          onClick={() => scrollToProject(activeIdx - 1)}
          disabled={activeIdx === 0}
          aria-label="Previous project"
        >
          <ChevronLeft size={20} />
        </button>

        <div ref={trackRef} onScroll={handleScroll} className="proj-track">
          {PROJECTS.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              isActive={idx === activeIdx}
              isOpen={expandedId === project.id}
              onToggle={() => setExpandedId((cur) => (cur === project.id ? null : project.id))}
            />
          ))}
        </div>

        <button
          type="button"
          className="carousel-arrow-btn right-5 hidden md:flex"
          onClick={() => scrollToProject(activeIdx + 1)}
          disabled={activeIdx >= PROJECTS.length - 1}
          aria-label="Next project"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Pagination Dots */}
      <div className="flex items-center justify-center gap-2 mt-2">
        {PROJECTS.map((p, idx) => (
          <button
            key={p.id}
            type="button"
            onClick={() => scrollToProject(idx)}
            aria-label={`Jump to project ${p.name}`}
            className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
              idx === activeIdx ? 'w-7 bg-[#1B2432]' : 'w-2.5 bg-[#D8CCF2] hover:bg-[#FFC4A3]'
            }`}
          />
        ))}
      </div>
    </section>
  );
}

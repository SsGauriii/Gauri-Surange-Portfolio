import { useEffect, useRef, useState } from 'react';
import Typed from 'typed.js';
import {
  ArrowDownRight,
  ChevronLeft,
  ChevronRight,
  FileText,
  Github,
} from 'lucide-react';
import { HIGHLIGHT_SLIDES, PROFILE } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
  onNavigate: (id: string) => void;
}

const BUBBLES = [
  { s: 10, x: 14, y: 26, dx: 6, dy: -10, dur: 4.2, delay: 0 },
  { s: 7, x: 48, y: 74, dx: -5, dy: -12, dur: 5.1, delay: 0.6 },
  { s: 12, x: 82, y: 24, dx: -8, dy: 9, dur: 4.8, delay: 1.1 },
  { s: 8, x: 70, y: 72, dx: 7, dy: -8, dur: 3.9, delay: 0.3 },
];

export function Hero({ onOpenResume, onNavigate }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const typedRef = useRef<HTMLSpanElement>(null);
  const [deckIdx, setDeckIdx] = useState(0);

  // Exact Typed.js greeting rotation from reference site
  useEffect(() => {
    if (!typedRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      typedRef.current.textContent = 'Hello';
      return;
    }

    const typed = new Typed(typedRef.current, {
      strings: PROFILE.typedGreetings,
      typeSpeed: 50,
      backSpeed: 90,
      backDelay: 1200,
      loop: true,
    });
    return () => typed.destroy();
  }, []);

  // Gentle auto-advance for right-column swipeable highlight deck
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      setDeckIdx((i) => (i + 1) % HIGHLIGHT_SLIDES.length);
    }, 5200);
    return () => window.clearInterval(id);
  }, []);

  // Exact --hero-p scroll progress Z-fly-through driver
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let ticking = false;
    const update = () => {
      ticking = false;
      if (window.innerWidth < 768) {
        el.style.setProperty('--hero-p', '0');
        return;
      }
      const rect = el.getBoundingClientRect();
      const raw = Math.max(0, Math.min(1, -rect.top / Math.max(rect.height, 1)));
      const eased = raw * raw * (3 - 2 * raw);
      el.style.setProperty('--hero-p', eased.toFixed(4));
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handleWaterMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--drop-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--drop-y', `${e.clientY - rect.top}px`);
  };

  const currentCard = HIGHLIGHT_SLIDES[deckIdx];
  const deckBg =
    currentCard.accent === 'peach'
      ? 'from-[#FFF6F0] to-[#FFC4A3]/40'
      : currentCard.accent === 'lavender'
        ? 'from-[#F7F4FD] to-[#D8CCF2]/48'
        : 'from-[#F2F7FC] to-[#B0D0E8]/45';

  return (
    <section ref={heroRef} id="home" className="intro-hero slide-section">
      <div className="hero-inner-grid">
        {/* Left Hero Typography & Rounded Pill CTAs */}
        <div className="intro-left">
          <div className="hero-greeting-row">
            <span ref={typedRef} className="auto-type" />
            <span className="intro-text">, I am</span>
          </div>

          <h1 className="hero-name">{PROFILE.displayName}.</h1>
          <span className="hero-tagline-script">{PROFILE.shortTagline}</span>

          <p className="hero-summary">
            {PROFILE.summaryParts.map((part, idx) => (
              <span key={idx} className={part.kw ? 'info-strong' : undefined}>
                {part.text}
              </span>
            ))}
          </p>

          <div className="hero-actions">
            <button type="button" className="hero-btn-resume" onClick={onOpenResume}>
              <FileText size={17} />
              <span>Resume</span>
            </button>

            <button
              type="button"
              className="ai-search-pill"
              onMouseMove={handleWaterMove}
              onClick={() => onNavigate('projects')}
            >
              <span className="water-droplet" aria-hidden="true" />
              {BUBBLES.map((b, idx) => (
                <span
                  key={idx}
                  className="ai-bubble"
                  aria-hidden="true"
                  style={
                    {
                      '--size': `${b.s}px`,
                      left: `${b.x}%`,
                      top: `${b.y}%`,
                      '--dx': `${b.dx}px`,
                      '--dy': `${b.dy}px`,
                      '--dur': `${b.dur}s`,
                      '--delay': `${b.delay}s`,
                    } as React.CSSProperties
                  }
                />
              ))}
              <span className="relative z-10">Explore Work</span>
              <ArrowDownRight size={17} className="relative z-10" />
            </button>
          </div>
        </div>

        {/* Right Hero Stacked Featured Preview Card + Swipeable Highlight Deck */}
        <div className="intro-right">
          <div className="hero-snapshot-card">
            <div className="hero-snapshot-glow" aria-hidden="true" />
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[rgba(30,36,48,0.08)]">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5B6A82] mb-1">
                  B.Tech Computer Engineering
                </p>
                <p className="font-bold text-[#1E2430] text-[15.5px] leading-snug">
                  SITRC, Nashik ({PROFILE.graduation})
                </p>
              </div>
              <span className="text-[13px] font-extrabold tabular-nums text-[#245074] whitespace-nowrap shrink-0">
                CGPA {PROFILE.cgpa}
              </span>
            </div>

            <div className="pt-4 flex items-center justify-between gap-3">
              <span className="text-[12.5px] font-semibold text-[#5B6A82]">
                {PROFILE.location}
              </span>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#245074] hover:text-[#1E2430] transition-colors whitespace-nowrap"
              >
                <Github size={15} />
                <span>@{PROFILE.githubHandle}</span>
              </a>
            </div>
          </div>

          {/* Swipeable Layered Highlight Deck */}
          <div className="relative mt-1 pt-2">
            {/* Subtle stacked back card */}
            <div
              aria-hidden="true"
              className="absolute inset-x-3 top-0 bottom-2 rounded-[22px] bg-[#D8CCF2]/45 border border-white/80 transform rotate-2 -z-10"
            />
            <div
              className={`rounded-[22px] bg-gradient-to-br ${deckBg} border border-white/95 p-5 shadow-[0_14px_34px_rgba(30,36,48,0.08)] backdrop-blur-md transition-all duration-300`}
            >
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#245074]">
                  {currentCard.label}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() =>
                      setDeckIdx((i) => (i - 1 + HIGHLIGHT_SLIDES.length) % HIGHLIGHT_SLIDES.length)
                    }
                    className="w-7 h-7 rounded-full bg-white/85 border border-[rgba(30,36,48,0.1)] flex items-center justify-center text-[#1E2430] hover:bg-[#FFC4A3] transition-colors cursor-pointer"
                    aria-label="Previous highlight card"
                  >
                    <ChevronLeft size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeckIdx((i) => (i + 1) % HIGHLIGHT_SLIDES.length)}
                    className="w-7 h-7 rounded-full bg-white/85 border border-[rgba(30,36,48,0.1)] flex items-center justify-center text-[#1E2430] hover:bg-[#FFC4A3] transition-colors cursor-pointer"
                    aria-label="Next highlight card"
                  >
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>

              <div key={currentCard.id} className="highlight-fade">
                <h2 className="font-['Space_Grotesk'] text-[17.5px] font-bold text-[#1E2430] leading-snug mb-1">
                  {currentCard.title}
                </h2>
                <p className="text-[13px] text-[#3C4A60] leading-relaxed">
                  {currentCard.subtitle}
                </p>
              </div>

              <div className="flex items-center justify-between mt-3.5 pt-2.5 border-t border-[rgba(30,36,48,0.07)]">
                <div className="flex items-center gap-1.5">
                  {HIGHLIGHT_SLIDES.map((s, i) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setDeckIdx(i)}
                      aria-label={`Show highlight ${s.title}`}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        i === deckIdx ? 'w-5 bg-[#1E2430]' : 'w-1.5 bg-[#1E2430]/25'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-[11.5px] font-semibold text-[#5B6A82]">
                  {currentCard.meta}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

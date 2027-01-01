import { useEffect, useRef, useState } from 'react';
import { ChevronRight, FileText, Github, Linkedin, X } from 'lucide-react';
import { ABOUT_KEYWORDS, PROFILE } from '../data/portfolioData';

interface AboutProps {
  onOpenResume: () => void;
}

const BIO_PARAGRAPH_1 =
  'I am Gauri Shivling Surange, a final-year B.Tech Computer Engineering student at Sandip Institute of Technology and Research Centre (SITRC), Nashik (2023–2027), maintaining a CGPA of 7.89 / 10.';

const BIO_PARAGRAPH_2 =
  'My work sits at the intersection of Neural Networks, Python, and Data Analytics — translating high-frequency telemetry, audio waveforms, and structured financial datasets into reliable predictive models and executive dashboards.';

const KEYWORD_SET = new Set([
  'Gauri',
  'Shivling',
  'Surange,',
  'Neural',
  'Networks,',
  'Python,',
  'Data',
  'Analytics',
  'SITRC,',
  '7.89',
  'predictive',
  'models',
]);

export function About({ onOpenResume }: AboutProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [revealProgress, setRevealProgress] = useState(1);
  const [activePill, setActivePill] = useState<string | null>(null);
  const [photoMissing, setPhotoMissing] = useState(false);

  // Exact --card-p scroll entrance & word-by-word highlight scrub
  useEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;
    if (!section || !card) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      card.style.setProperty('--card-p', '1');
      setRevealProgress(1);
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const enter = Math.max(0, Math.min(1, (vh - rect.top) / (vh * 0.65)));
      const eased = enter * enter * (3 - 2 * enter);
      card.style.setProperty('--card-p', Math.max(0.25, eased).toFixed(3));

      const read = Math.max(0, Math.min(1, (vh * 0.85 - rect.top) / (vh * 0.6)));
      setRevealProgress(Math.max(0.2, read));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || window.innerWidth < 900) return;
    const r = el.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--ary', `${(8 * nx).toFixed(2)}deg`);
    el.style.setProperty('--arx', `${(-6 * ny).toFixed(2)}deg`);
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--arx', '0deg');
    el.style.setProperty('--ary', '0deg');
  };

  const renderScrubbedWords = (text: string, offset: number, totalWords: number) => {
    const words = text.split(' ');
    return words.map((word, idx) => {
      const globalIdx = offset + idx;
      const start = (globalIdx / totalWords) * 0.72;
      const end = start + 0.28;
      const t = Math.max(0, Math.min(1, (revealProgress - start) / (end - start)));
      const cleanWord = word.replace(/[()]/g, '');
      const isKw = KEYWORD_SET.has(cleanWord) || KEYWORD_SET.has(word);
      return (
        <span
          key={globalIdx}
          className={`reveal-word${isKw ? ' kw' : ''}`}
          style={{ '--t': t.toFixed(2) } as React.CSSProperties}
        >
          {word}{' '}
        </span>
      );
    });
  };

  const w1 = BIO_PARAGRAPH_1.split(' ').length;
  const w2 = BIO_PARAGRAPH_2.split(' ').length;
  const totalWords = w1 + w2;

  return (
    <section ref={sectionRef} id="about" className="about-slide slide-section">
      <div
        ref={cardRef}
        className="about-main"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div className="about-glass-bend" aria-hidden="true" />
        <div className="about-glass-edge" aria-hidden="true" />

        {/* Left Personal Portrait Slot (uses /images/gauri-surange.jpg with neutral fallback) */}
        <div className="about-left">
          <div className="about-portrait-stage">
            <div className="about-orb-back" aria-hidden="true" />
            <div className="about-photo-frame overflow-hidden">
              {!photoMissing ? (
                <img
                  src={PROFILE.photoUrl}
                  alt={PROFILE.fullName}
                  onError={() => setPhotoMissing(true)}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top rounded-[24px]"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-center p-7">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#B0D0E8] via-[#D8CCF2] to-[#FFC4A3] flex items-center justify-center shadow-md mb-5">
                    <span className="font-['Space_Grotesk'] text-[30px] font-bold text-[#1B2432] tracking-tight">
                      GS
                    </span>
                  </div>
                  <p className="font-['Sacramento'] text-[30px] text-[#245074] leading-none mb-2">
                    {PROFILE.displayName}
                  </p>
                  <p className="text-[12.5px] font-semibold text-[#3C4A60] leading-snug mb-2">
                    B.Tech Computer Engineering
                  </p>
                  <p className="text-[11px] text-[#5B6A82] leading-relaxed">
                    Add photo at
                    <br />
                    <code className="text-[10.5px] text-[#245074]">public/images/gauri-surange.jpg</code>
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Scroll-Revealed Narrative & Interactive Keyword Modals */}
        <div className="about-right">
          <div className="mb-5">
            <span className="section-kicker mb-3">About Me</span>
            <h2 className="font-['Space_Grotesk'] text-[clamp(1.75rem,3vw,2.4rem)] font-bold tracking-tight text-[#1B2432] leading-tight mt-3">
              Turning telemetry, audio &amp; data into clear decisions.
            </h2>
          </div>

          <p className="text-[16.5px] leading-[1.75] font-medium mb-4">
            {renderScrubbedWords(BIO_PARAGRAPH_1, 0, totalWords)}
          </p>
          <p className="text-[16.5px] leading-[1.75] font-medium mb-6">
            {renderScrubbedWords(BIO_PARAGRAPH_2, w1, totalWords)}
          </p>

          {/* Interactive Keyword Popover Chips */}
          <div className="flex flex-wrap items-center gap-2.5 mb-7 relative">
            {ABOUT_KEYWORDS.map((kw) => {
              const isOpen = activePill === kw.id;
              return (
                <div key={kw.id} className="relative">
                  <button
                    type="button"
                    className={`about-pill-btn${isOpen ? ' active' : ''}`}
                    onClick={() => setActivePill(isOpen ? null : kw.id)}
                    aria-expanded={isOpen}
                  >
                    <span>{kw.label}</span>
                    <ChevronRight
                      size={13}
                      className={`transition-transform duration-200 ${isOpen ? 'rotate-90' : ''}`}
                    />
                  </button>

                  {isOpen && (
                    <div className="about-pill-modal" role="dialog" aria-label={kw.title}>
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#245074]">
                          {kw.meta}
                        </span>
                        <button
                          type="button"
                          onClick={() => setActivePill(null)}
                          className="p-1 rounded-md text-[#5B6A82] hover:bg-[#F3F8FC] cursor-pointer"
                          aria-label="Close detail popover"
                        >
                          <X size={14} />
                        </button>
                      </div>
                      <h3 className="text-[14.5px] font-bold text-[#1B2432] mb-1.5">
                        {kw.title}
                      </h3>
                      <p className="text-[13px] text-[#3C4A60] leading-relaxed">{kw.body}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1B2432] text-white text-[14px] font-semibold hover:bg-[#245074] transition-colors cursor-pointer"
            >
              <FileText size={15} />
              <span>View Resume PDF</span>
            </button>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[rgba(27,36,50,0.16)] bg-white/90 text-[#1B2432] text-[14px] font-semibold hover:bg-[#B0D0E8]/45 transition-colors"
            >
              <Linkedin size={15} />
              <span>LinkedIn</span>
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[rgba(27,36,50,0.16)] bg-white/90 text-[#1B2432] text-[14px] font-semibold hover:bg-[#D8CCF2]/50 transition-colors"
            >
              <Github size={15} />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

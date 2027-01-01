import { useEffect, useRef, useState } from 'react';
import { ChevronUp, Github, Linkedin, Mail, MessageSquare, Phone, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function FloatingWidgets() {
  const [showTop, setShowTop] = useState(false);
  const [launching, setLaunching] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const topBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Signature reference rocket-launch animation flying into the navbar logo coin!
  const handleLaunchTop = () => {
    const btn = topBtnRef.current;
    const logo = document.querySelector('.logo-coin') as HTMLElement | null;
    if (btn && logo && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const bRect = btn.getBoundingClientRect();
      const lRect = logo.getBoundingClientRect();
      const dx = lRect.left + lRect.width / 2 - (bRect.left + bRect.width / 2);
      const dy = lRect.top + lRect.height / 2 - (bRect.top + bRect.height / 2);
      btn.style.setProperty('--fly-x', `${dx}px`);
      btn.style.setProperty('--fly-y', `${dy}px`);
      setLaunching(true);
      window.setTimeout(() => {
        logo.classList.add('logo-arrive-flash');
        window.setTimeout(() => logo.classList.remove('logo-arrive-flash'), 500);
      }, 720);
      window.setTimeout(() => setLaunching(false), 900);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Bottom-Left Scroll-to-Top Rocket Launcher */}
      <button
        ref={topBtnRef}
        type="button"
        onClick={handleLaunchTop}
        aria-label="Scroll back to top"
        className={`scroll-to-top${showTop ? ' visible' : ''}${launching ? ' launching' : ''}`}
      >
        <span className="relative flex items-center justify-center">
          <ChevronUp size={20} />
          <span className="scroll-glow-trail" aria-hidden="true" />
          <span className="scroll-sparkle scroll-sparkle-1" aria-hidden="true" />
          <span className="scroll-sparkle scroll-sparkle-2" aria-hidden="true" />
          <span className="scroll-sparkle scroll-sparkle-3" aria-hidden="true" />
        </span>
      </button>

      {/* Bottom-Right Floating "Say Hi" Contact Widget */}
      <div className="contact-widget">
        {panelOpen ? (
          <div className="contact-panel" role="dialog" aria-label="Quick contact links">
            <div className="flex items-start justify-between gap-2 mb-3">
              <div>
                <h3 className="font-['Space_Grotesk'] text-[16px] font-bold text-[#1B2432] leading-tight">
                  Say hi to Gauri
                </h3>
                <p className="text-[12px] text-[#5B6A82]">Direct verified channels</p>
              </div>
              <button
                type="button"
                onClick={() => setPanelOpen(false)}
                className="p-1.5 rounded-lg text-[#5B6A82] hover:bg-[#F3F8FC] cursor-pointer"
                aria-label="Close quick contact panel"
              >
                <X size={15} />
              </button>
            </div>

            <div className="flex flex-col gap-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-[#F3F8FC] hover:bg-[#B0D0E8]/45 text-[13px] font-semibold text-[#1B2432] transition-colors"
              >
                <Mail size={15} className="text-[#245074] shrink-0" />
                <span className="truncate">{PROFILE.email}</span>
              </a>
              <a
                href={`tel:${PROFILE.phoneRaw}`}
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-[#FFF7F2] hover:bg-[#FFC4A3]/45 text-[13px] font-semibold text-[#1B2432] transition-colors tabular-nums"
              >
                <Phone size={15} className="text-[#82401F] shrink-0" />
                <span>{PROFILE.phone}</span>
              </a>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-[rgba(27,36,50,0.12)] text-[12.5px] font-semibold text-[#1B2432] hover:bg-[#F3F8FC] transition-colors"
                >
                  <Github size={14} />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-[rgba(27,36,50,0.12)] text-[12.5px] font-semibold text-[#1B2432] hover:bg-[#D8CCF2]/45 transition-colors"
                >
                  <Linkedin size={14} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        ) : (
          <button
            type="button"
            className="sayhi-btn"
            onClick={() => setPanelOpen(true)}
            aria-label="Open quick contact widget"
          >
            <span className="sayhi-btn-glow" aria-hidden="true" />
            <MessageSquare size={16} />
            <span>Say Hi</span>
          </button>
        )}
      </div>
    </>
  );
}

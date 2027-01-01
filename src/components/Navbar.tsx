import { useEffect, useRef, useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';

export type AccentKey = 'blue' | 'lavender' | 'peach';

interface NavbarProps {
  activeSection: string;
  accent: AccentKey;
  onAccentChange: (a: AccentKey) => void;
  onOpenResume: () => void;
  onNavigate: (id: string) => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
];

const ACCENT_OPTIONS: { key: AccentKey; color: string; label: string }[] = [
  { key: 'blue', color: '#B0D0E8', label: 'Powder Blue' },
  { key: 'lavender', color: '#D8CCF2', label: 'Soft Lavender' },
  { key: 'peach', color: '#FFC4A3', label: 'Warm Sunset Peach' },
];

export function Navbar({ activeSection, accent, onAccentChange, onOpenResume, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [indicator, setIndicator] = useState({ left: 8, width: 76, opacity: 1 });
  const menuRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Measure active pill position for gooey SVG liquid indicator
  useEffect(() => {
    const update = () => {
      const container = menuRef.current;
      const activeBtn = btnRefs.current[activeSection];
      if (!container || !activeBtn) return;
      const cRect = container.getBoundingClientRect();
      const bRect = activeBtn.getBoundingClientRect();
      setIndicator({
        left: bRect.left - cRect.left,
        width: bRect.width,
        opacity: 1,
      });
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [activeSection]);

  const handleWaterMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--drop-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--drop-y', `${e.clientY - rect.top}px`);
  };

  return (
    <>
      <header className={`ref-navbar${scrolled ? ' scrolled' : ''}`}>
        {/* Zone 1: 3D Flipping Logo Coin + Expanding Say Hi Pill */}
        <div className="logo-wrap">
          <button
            type="button"
            className="logo-coin"
            aria-label="Scroll to top"
            onClick={() => onNavigate('home')}
          >
            <span className="logo-face logo-front">GS</span>
            <span className="logo-face logo-back">Gauri</span>
          </button>
          <button
            type="button"
            className="logo-sayhi"
            onClick={() => onNavigate('contact')}
            aria-label="Say hi"
          >
            <span className="logo-sayhi-wave" aria-hidden="true">👋</span>
            <span>Say Hi</span>
          </button>
        </div>

        {/* Zone 2: Center Gooey Liquid Glass Navigation Pill */}
        <nav className="desktop-menu" ref={menuRef} aria-label="Primary navigation">
          <div className="nav-liquid-goo" aria-hidden="true">
            <div
              className="nav-liquid-indicator"
              style={{
                transform: `translateX(${indicator.left}px)`,
                width: `${indicator.width}px`,
                opacity: indicator.opacity,
              }}
            />
          </div>
          <div
            className="nav-liquid-sheen"
            aria-hidden="true"
            style={{
              transform: `translateX(${indicator.left}px)`,
              width: `${indicator.width}px`,
              opacity: indicator.opacity,
            }}
          />
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              ref={(el) => {
                btnRefs.current[item.id] = el;
              }}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`nav-link-item${activeSection === item.id ? ' nav-active' : ''}`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Accent Swatches + Get in touch Pill + Circular Resume Download Icon */}
        <div className="nav-actions">
          <div className="accent-swatches hidden sm:inline-flex" role="group" aria-label="Accent color selector">
            {ACCENT_OPTIONS.map((opt) => (
              <button
                key={opt.key}
                type="button"
                title={opt.label}
                aria-label={`Switch accent to ${opt.label}`}
                aria-pressed={accent === opt.key}
                onClick={() => onAccentChange(opt.key)}
                className={`accent-dot-btn${accent === opt.key ? ' active' : ''}`}
                style={{ backgroundColor: opt.color }}
              />
            ))}
          </div>

          <button
            type="button"
            className="nav-cta-btn"
            onMouseMove={handleWaterMove}
            onClick={() => onNavigate('contact')}
          >
            <span className="water-droplet" aria-hidden="true" />
            <span className="relative z-10">Get in touch</span>
          </button>

          <button
            type="button"
            className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full border border-[rgba(30,36,48,0.14)] bg-white/90 text-[#1E2430] hover:bg-[#B0D0E8]/45 transition-all hover:scale-105 cursor-pointer shrink-0 shadow-sm"
            onClick={onOpenResume}
            aria-label="Download or preview resume"
            title="Resume PDF"
          >
            <FileText size={16} />
          </button>

          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[rgba(30,36,48,0.12)] bg-white/90 text-[#1E2430] cursor-pointer shrink-0"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="mobile-menu-drawer md:hidden" role="dialog" aria-label="Mobile menu">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onNavigate(item.id);
                }}
                className={`w-full text-left px-4 py-3 rounded-xl text-[15px] font-semibold transition-colors cursor-pointer ${
                  activeSection === item.id
                    ? 'bg-[#B0D0E8]/45 text-[#1B2432]'
                    : 'text-[#3C4A60] hover:bg-[#F3F8FC]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenResume();
              }}
              className="w-full text-left px-4 py-3 rounded-xl text-[15px] font-semibold text-[#1B2432] hover:bg-[#FFC4A3]/35 transition-colors flex items-center gap-2 cursor-pointer"
            >
              <FileText size={16} />
              <span>Preview Resume PDF</span>
            </button>
            <div className="flex items-center justify-between px-4 pt-3 mt-1 border-t border-[rgba(27,36,50,0.08)]">
              <span className="text-xs font-semibold text-[#5B6A82]">Palette Accent</span>
              <div className="flex items-center gap-2">
                {ACCENT_OPTIONS.map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    aria-label={opt.label}
                    onClick={() => onAccentChange(opt.key)}
                    className={`accent-dot-btn${accent === opt.key ? ' active' : ''}`}
                    style={{ backgroundColor: opt.color }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

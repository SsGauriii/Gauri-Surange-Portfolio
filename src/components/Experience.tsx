import { useEffect, useRef, useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight, MapPin, Plus } from 'lucide-react';
import { EXPERIENCES, ExperienceItem } from '../data/portfolioData';

function ExperienceCard({
  item,
  isCenter,
  onSelect,
}: {
  item: ExperienceItem;
  isCenter: boolean;
  onSelect: () => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);

  // Exact reference tilt: --ry = 12 * nx deg, --rx = -12 * ny deg
  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || !isCenter || window.innerWidth < 768) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--ry', `${(12 * nx).toFixed(2)}deg`);
    el.style.setProperty('--rx', `${(-12 * ny).toFixed(2)}deg`);
  };

  const handleLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  const badgeBg =
    item.tint === 'peach'
      ? 'bg-[#FFC4A3]/60 text-[#1E2430]'
      : item.tint === 'lavender'
        ? 'bg-[#D8CCF2]/65 text-[#1E2430]'
        : 'bg-[#B0D0E8]/60 text-[#1E2430]';

  const lineStroke =
    item.tint === 'peach'
      ? '#FFC4A3'
      : item.tint === 'lavender'
        ? '#D8CCF2'
        : '#B0D0E8';

  return (
    <div className="exp-slot" onClick={() => !isCenter && onSelect()}>
      <div className="exp-pop">
        <div
          ref={cardRef}
          onMouseMove={handleMove}
          onMouseLeave={handleLeave}
          className={`experience-card exp-tint-${item.tint}${isCenter ? ' active' : ' is-side'}`}
        >
          {/* Subtle Diagonal Geometric Accent Lines in Bottom-Right Corner */}
          <svg
            aria-hidden="true"
            viewBox="0 0 180 180"
            className="pointer-events-none absolute -bottom-4 -right-4 w-44 h-44 opacity-55"
          >
            <line x1="20" y1="180" x2="180" y2="20" stroke={lineStroke} strokeWidth="2.2" />
            <line x1="56" y1="180" x2="180" y2="56" stroke={lineStroke} strokeWidth="1.8" />
            <line x1="92" y1="180" x2="180" y2="92" stroke={lineStroke} strokeWidth="1.5" />
            <line x1="128" y1="180" x2="180" y2="128" stroke={lineStroke} strokeWidth="1.2" />
          </svg>

          {/* Card Header */}
          <div className="relative z-10">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <div
                  className={`w-12 h-12 rounded-2xl ${badgeBg} flex items-center justify-center font-['Space_Grotesk'] font-bold text-[15px] shrink-0 shadow-sm`}
                >
                  {item.initials}
                </div>
                <div className="min-w-0">
                  <h3 className="font-['Space_Grotesk'] text-[20px] font-bold text-[#1E2430] leading-tight truncate">
                    {item.company}
                  </h3>
                  <p className="text-[13.5px] font-bold text-[#245074] mt-0.5 truncate">
                    {item.role}
                  </p>
                </div>
              </div>
              <span
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold tracking-[0.06em] uppercase shrink-0 ${badgeBg}`}
              >
                {item.badgeText}
              </span>
            </div>

            {/* Meta Row with Date & Location Icons */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12.5px] font-medium text-[#5B6A82] mb-4 pb-3 border-b border-[rgba(30,36,48,0.08)]">
              <span className="inline-flex items-center gap-1.5">
                <Calendar size={13} className="text-[#245074]" />
                <span>{item.period}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={13} className="text-[#4F3D7C]" />
                <span>{item.location}</span>
              </span>
            </div>

            {/* Summary + Key Deliverables Bullets */}
            <div className="space-y-3.5 pr-1">
              <p className="text-[14px] leading-relaxed text-[#3C4A60]">{item.summary}</p>
              <ul className="space-y-2.5">
                {item.highlights.map((h, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-[13px] leading-[1.48] font-medium text-[#1E2430]"
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-[6px] w-1.5 h-1.5 rounded-full shrink-0 ${
                        item.tint === 'peach'
                          ? 'bg-[#D97A4A]'
                          : item.tint === 'lavender'
                            ? 'bg-[#7A62B8]'
                            : 'bg-[#2E6A99]'
                      }`}
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              {expanded && (
                <p className="pt-1 text-[12px] font-semibold text-[#5B6A82]">
                  {item.type} · {item.duration}
                </p>
              )}
            </div>
          </div>

          {/* Card Footer */}
          <div className="relative z-10 pt-4 mt-3 border-t border-[rgba(30,36,48,0.08)] flex items-end justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {item.tags.map((t) => (
                <span
                  key={t}
                  className="text-[11px] font-semibold text-[#3C4A60] bg-white/80 border border-[rgba(30,36,48,0.09)] px-2.5 py-0.5 rounded-full"
                >
                  {t}
                </span>
              ))}
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setExpanded((v) => !v);
              }}
              aria-label={
                expanded ? `Show less for ${item.company}` : `Show details for ${item.company}`
              }
              aria-expanded={expanded}
              className="w-10 h-10 rounded-full border border-[rgba(30,36,48,0.14)] bg-white text-[#1E2430] flex items-center justify-center shrink-0 hover:bg-[#FFC4A3] transition-colors shadow-sm cursor-pointer"
            >
              <Plus
                size={17}
                className={`transition-transform duration-300 ${expanded ? 'rotate-45' : ''}`}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(1); // Start centered on middle card (AICTE & IBM) so side cards peek nicely!

  // Exact reference per-slot IntersectionObserver with 80ms * index stagger & replay
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const slots = Array.from(section.querySelectorAll('.exp-slot'));
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      slots.forEach((s) => s.classList.add('exp-in-view'));
      return;
    }

    const timers = new Map<Element, number>();
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const target = entry.target;
          const prev = timers.get(target);
          if (prev) window.clearTimeout(prev);
          if (entry.isIntersecting) {
            const idx = slots.indexOf(target);
            timers.set(
              target,
              window.setTimeout(() => target.classList.add('exp-in-view'), 80 * idx)
            );
          } else {
            target.classList.remove('exp-in-view');
          }
        });
      },
      { threshold: 0.1 }
    );

    slots.forEach((s) => obs.observe(s));
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      obs.disconnect();
    };
  }, []);

  // Center the initial active card on mount
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const slot = track.querySelectorAll('.exp-slot')[1] as HTMLElement | undefined;
    if (slot) {
      track.scrollLeft = slot.offsetLeft - (track.clientWidth - slot.offsetWidth) / 2;
    }
  }, []);

  const scrollToCard = (idx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(EXPERIENCES.length - 1, idx));
    const slot = track.querySelectorAll('.exp-slot')[clamped] as HTMLElement | undefined;
    if (slot) {
      const targetLeft = slot.offsetLeft - (track.clientWidth - slot.offsetWidth) / 2;
      track.scrollTo({ left: targetLeft, behavior: 'smooth' });
      setActiveIdx(clamped);
    }
  };

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    let closest = 0;
    let minDist = Infinity;
    track.querySelectorAll('.exp-slot').forEach((child, i) => {
      const el = child as HTMLElement;
      const dist = Math.abs(el.offsetLeft + el.offsetWidth / 2 - center);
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
      id="experience"
      className="experience-section slide-section slide-sheet slide-sheet-round"
    >
      <div className="max-w-[1200px] mx-auto px-6 text-center mb-6">
        <span className="section-kicker mb-3">Experience</span>
        <h2 className="font-['Space_Grotesk'] text-[clamp(2.1rem,4vw,3.1rem)] font-bold tracking-tight text-[#1E2430] mt-3 leading-tight">
          Internships &amp; Applied Work
        </h2>
        <p className="text-[15.5px] text-[#5B6A82] mt-2 max-w-xl mx-auto">
          Swipe through my professional journey
        </p>
      </div>

      <div className="exp-wrapper">
        <div ref={trackRef} onScroll={handleTrackScroll} className="exp-carousel exp-carousel-center">
          {EXPERIENCES.map((item, idx) => (
            <ExperienceCard
              key={item.id}
              item={item}
              isCenter={idx === activeIdx}
              onSelect={() => scrollToCard(idx)}
            />
          ))}
        </div>
      </div>

      {/* Bottom Controls Row: Prev Chevron | Dot Pagination | Next Chevron (matching reference!) */}
      <div className="flex items-center justify-center gap-5 mt-3">
        <button
          type="button"
          className="exp-bottom-arrow"
          onClick={() => scrollToCard(activeIdx - 1)}
          disabled={activeIdx === 0}
          aria-label="Previous experience card"
        >
          <ChevronLeft size={18} />
        </button>

        <div className="flex items-center gap-2">
          {EXPERIENCES.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToCard(idx)}
              aria-label={`Jump to ${item.company}`}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeIdx
                  ? 'w-7 bg-[#1E2430]'
                  : 'w-2.5 bg-[#B0D0E8] hover:bg-[#FFC4A3]'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          className="exp-bottom-arrow"
          onClick={() => scrollToCard(activeIdx + 1)}
          disabled={activeIdx >= EXPERIENCES.length - 1}
          aria-label="Next experience card"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </section>
  );
}

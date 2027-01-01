import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, BookOpen, Briefcase, Github, Plus } from 'lucide-react';
import { EDUCATION_CARDS, PROFILE, SKILL_CATEGORIES } from '../data/portfolioData';

export function SkillsEducation() {
  const slideRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);
  const eduRef = useRef<HTMLDivElement>(null);
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const [eduInView, setEduInView] = useState(false);
  const [expandedEdu, setExpandedEdu] = useState<string | null>(null);

  // Exact --skills-p scroll-driven 3D blur/zoom transition from reference
  useEffect(() => {
    const el = skillsRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const clamp = (v: number) => Math.max(0, Math.min(1, v));
    let raf = 0;

    const update = () => {
      raf = 0;
      if (window.innerWidth < 768) {
        el.style.setProperty('--skills-p', '0');
        return;
      }
      const vh = window.innerHeight;
      const r = el.getBoundingClientRect();
      const enterZone = vh * 0.4;
      const enterP = clamp((r.top - (vh - enterZone)) / enterZone);
      const exitP = clamp(-r.bottom / vh);
      const raw = Math.max(enterP, exitP);
      const eased = raw * raw * (3 - 2 * raw);
      el.style.setProperty('--skills-p', eased.toFixed(4));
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

  // Education staggered pop-in observer
  useEffect(() => {
    const el = eduRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) setEduInView(true);
      },
      { threshold: 0.14 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={slideRef} className="skills-edu-slide slide-section slide-sheet slide-sheet-round">
      {/* === SKILLS SECTION === */}
      <section id="skills" ref={skillsRef} className="skills-layout-wrap">
        <div className="skills-layout">
          {/* Left 70%: Categorized Interactive Skills Grid */}
          <div className="flex-[7] min-w-0">
            <div className="mb-7">
              <span className="section-kicker mb-3">Skills</span>
              <h2 className="font-['Space_Grotesk'] text-[clamp(1.75rem,3vw,2.35rem)] font-bold tracking-tight text-[#1B2432] mt-3">
                Technical Stack &amp; Core Focus
              </h2>
              <p className="text-[14.5px] text-[#5B6A82] mt-1.5">
                Hover or click any skill to see where I applied it in internships and projects.
              </p>
            </div>

            <div className="flex flex-col gap-5">
              {SKILL_CATEGORIES.map((cat) => (
                <div
                  key={cat.label}
                  className="flex flex-col sm:flex-row sm:items-start gap-2.5 sm:gap-5"
                >
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5B6A82] sm:w-[96px] sm:pt-2 shrink-0">
                    {cat.label}
                  </span>
                  <div className="flex flex-wrap gap-2 flex-1 min-w-0">
                    {cat.skills.map((skill) => {
                      const key = `${cat.label}:${skill.name}`;
                      const isOpen = activeSkill === key;
                      return (
                        <div
                          key={key}
                          className="relative"
                          onMouseEnter={() => setActiveSkill(key)}
                          onMouseLeave={() => setActiveSkill((prev) => (prev === key ? null : prev))}
                        >
                          <button
                            type="button"
                            onClick={() => setActiveSkill(isOpen ? null : key)}
                            className={`skill-pill-btn${skill.active || isOpen ? ' active' : ''}`}
                            aria-expanded={isOpen}
                          >
                            <span>{skill.name}</span>
                          </button>
                          <div className={`skill-popup${isOpen ? ' open' : ''}`} role="tooltip">
                            {skill.detail}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right 30%: 2+1 Highlights Bento Grid (matching .da-cards) */}
          <div className="flex-[3] min-w-[260px]">
            <div className="da-cards">
              <div className="da-card bg-gradient-to-br from-[#FFF5EE] to-[#FFC4A3]/45">
                <Briefcase size={20} className="text-[#82401F] mb-4" />
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#82401F]">
                    3 Internships
                  </p>
                  <p className="font-['Space_Grotesk'] font-bold text-[15px] text-[#1B2432] leading-snug mt-0.5">
                    ML, Cloud &amp; Analytics
                  </p>
                </div>
              </div>

              <div className="da-card bg-gradient-to-br from-[#F6F3FC] to-[#D8CCF2]/55">
                <BookOpen size={20} className="text-[#4F3D7C] mb-4" />
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#4F3D7C]">
                    ICAIET 2027
                  </p>
                  <p className="font-['Space_Grotesk'] font-bold text-[15px] text-[#1B2432] leading-snug mt-0.5">
                    BADSS Paper
                  </p>
                </div>
              </div>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="da-card bg-gradient-to-br from-[#F2F7FC] to-[#B0D0E8]/50 group"
              >
                <div className="flex items-center justify-between mb-6">
                  <Github size={22} className="text-[#245074]" />
                  <ArrowUpRight
                    size={18}
                    className="text-[#245074] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#245074]">
                    Verified Source Code
                  </p>
                  <p className="font-['Space_Grotesk'] font-bold text-[17px] text-[#1B2432] mt-0.5">
                    github.com/{PROFILE.githubHandle}
                  </p>
                  <p className="text-[12.5px] text-[#3C4A60] mt-1">
                    8 repositories across ML, audio analysis, on-device CV &amp; Java Spring Boot.
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* === EDUCATION & CERTIFICATIONS SECTION === */}
      <section
        id="education"
        ref={eduRef}
        className={`w-full max-w-[1000px] mx-auto${eduInView ? ' edu-in-view' : ''}`}
      >
        <div className="text-center mb-7">
          <span className="section-kicker mb-3">Education &amp; Credentials</span>
          <h2 className="font-['Space_Grotesk'] text-[clamp(1.65rem,3vw,2.2rem)] font-bold tracking-tight text-[#1B2432] mt-3">
            Academic Background &amp; Certifications
          </h2>
        </div>

        <div className="edu-grid">
          {EDUCATION_CARDS.map((card, idx) => {
            const isOpen = expandedEdu === card.id;
            const bgTint =
              card.accent === 'peach'
                ? 'from-[#FFFFFF] via-[#FFF6F0] to-[#FFC4A3]/28'
                : card.accent === 'lavender'
                  ? 'from-[#FFFFFF] via-[#F6F3FC] to-[#D8CCF2]/32'
                  : 'from-[#FFFFFF] via-[#F2F7FC] to-[#B0D0E8]/32';

            return (
              <div
                key={card.id}
                className="edu-pop"
                style={{ transitionDelay: `${idx * 75}ms` }}
              >
                <article className={`edu-card bg-gradient-to-br ${bgTint}`}>
                  <div className="p-6 pr-16">
                    <p className="text-[11px] font-bold uppercase tracking-[0.13em] text-[#245074] mb-1.5">
                      {card.eyebrow}
                    </p>
                    <h3 className="font-['Space_Grotesk'] text-[20px] font-bold text-[#1B2432] leading-tight mb-1">
                      {card.degree}
                    </h3>
                    <p className="text-[14px] font-semibold text-[#4F3D7C] mb-1">{card.field}</p>
                    <p className="text-[13px] text-[#5B6A82] leading-snug mb-2">
                      {card.institution}
                    </p>
                    {card.score && (
                      <p className="text-[13px] font-bold text-[#1B2432] tabular-nums">
                        {card.score}
                      </p>
                    )}
                  </div>

                  {/* Circular Clip-Path Expanding Detail Drawer */}
                  <div className={`edu-expand${isOpen ? ' open' : ''}`} aria-hidden={!isOpen}>
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#245074] mb-1">
                      {card.period}
                    </p>
                    <h4 className="font-['Space_Grotesk'] text-[16.5px] font-bold text-[#1B2432] mb-2">
                      {card.degree}
                    </h4>
                    <div className="space-y-1.5 text-[12.5px] text-[#3C4A60] leading-relaxed mb-3">
                      {card.details.map((d, i) => (
                        <p key={i}>{d}</p>
                      ))}
                    </div>
                    <ul className="space-y-1 text-[12.5px] font-medium text-[#1B2432] list-disc pl-4">
                      {card.items.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => setExpandedEdu(isOpen ? null : card.id)}
                    aria-label={isOpen ? `Collapse ${card.degree}` : `Expand ${card.degree}`}
                    aria-expanded={isOpen}
                    className="absolute right-4 bottom-4 z-20 w-9 h-9 rounded-full border border-[rgba(27,36,50,0.14)] bg-white text-[#1B2432] flex items-center justify-center shadow-sm hover:bg-[#FFC4A3]/65 transition-colors cursor-pointer"
                  >
                    <Plus
                      size={16}
                      className={`transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}
                    />
                  </button>
                </article>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ContactFooterProps {
  onOpenResume: () => void;
}

const SPARKLES = [
  { x: 10, y: 20, s: 6, delay: 0, dur: 4.5, c: '#B0D0E8' },
  { x: 88, y: 18, s: 7, delay: 0.7, dur: 5.2, c: '#FFC4A3' },
  { x: 18, y: 78, s: 5, delay: 1.3, dur: 4.8, c: '#D8CCF2' },
  { x: 82, y: 72, s: 6, delay: 0.4, dur: 5.6, c: '#B0D0E8' },
  { x: 52, y: 14, s: 4, delay: 1.8, dur: 4.1, c: '#FFC4A3' },
  { x: 46, y: 84, s: 5, delay: 0.9, dur: 5.0, c: '#D8CCF2' },
];

export function ContactFooter({ onOpenResume }: ContactFooterProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);

  // Sticky note contact form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) setRevealed(true);
      },
      { threshold: 0.14 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError('Please enter your name and a short message.');
      return;
    }
    setError('');
    const subject = encodeURIComponent(`Portfolio inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim() || 'Not provided'}\n\n${message.trim()}`
    );
    const link = document.createElement('a');
    link.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    link.click();
    setSent(true);
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className={`contact-slide slide-section slide-sheet${revealed ? ' foot-revealed' : ''}`}
    >
      <div className="max-w-[1060px] w-full mx-auto">
        {/* Header */}
        <div className="text-center mb-10 foot-reveal">
          <span className="section-kicker mb-3">Contact</span>
          <h2 className="font-['Space_Grotesk'] text-[clamp(2.1rem,4vw,3.1rem)] font-bold tracking-tight text-[#1E2430] mt-3 leading-tight">
            Get in Touch
          </h2>
          <p className="text-[15.5px] text-[#5B6A82] mt-2 max-w-lg mx-auto">
            Open to AI/ML, Data Analytics, and Software Engineering internships or collaborations.
          </p>
        </div>

        {/* Two-Column Body: Quote Card with Drifting Particles | Physical Tilted Sticky Note */}
        <div className="grid grid-cols-1 lg:grid-cols-[410px_1fr] gap-8 items-stretch mb-8">
          {/* Soft Rounded Quote Card with Drifting Sparkle Dots */}
          <div className="foot-reveal foot-reveal-delay-1 flex">
            <div className="quote-sparkle-card w-full">
              {SPARKLES.map((sp, i) => (
                <span
                  key={i}
                  aria-hidden="true"
                  className="quote-particle"
                  style={
                    {
                      left: `${sp.x}%`,
                      top: `${sp.y}%`,
                      width: `${sp.s}px`,
                      height: `${sp.s}px`,
                      backgroundColor: sp.c,
                      animationDelay: `${sp.delay}s`,
                      animationDuration: `${sp.dur}s`,
                    } as React.CSSProperties
                  }
                />
              ))}

              <div className="relative z-10 text-center px-3">
                <span className="quote-big-mark" aria-hidden="true">
                  “
                </span>
                <p className="font-serif italic text-[clamp(1.2rem,2vw,1.45rem)] leading-relaxed text-[#1E2430] mb-5">
                  Good models begin with honest data, careful curiosity, and engineering that makes complex signals clear.
                </p>
                <p className="font-['Sacramento'] text-[30px] text-[#245074] leading-none">
                  — {PROFILE.displayName}
                </p>
                <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#5B6A82] mt-4">
                  {PROFILE.location}
                </p>
              </div>
            </div>
          </div>

          {/* Physical Tilted Sticky Note ("LEAVE A NOTE" / "SAY HELLO") */}
          <div className="foot-reveal foot-reveal-delay-2 flex flex-col">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#5B6A82] mb-3 pl-1">
              LEAVE A NOTE
            </span>

            <div className="foot-sticky w-full flex-1 flex flex-col justify-between">
              {/* Translucent Tape Strip (centered top) */}
              <div className="sticky-tape" aria-hidden="true" />

              {/* 3D Red Pushpin (top-right corner) */}
              <div className="sticky-red-pin" aria-hidden="true">
                <span className="sticky-red-pin-head" />
                <span className="sticky-red-pin-needle" />
              </div>

              <div className="relative z-10 pt-5">
                <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#7D3A1B] mb-5">
                  SAY HELLO
                </p>

                {sent ? (
                  <div className="text-center py-8">
                    <div className="success-badge">
                      <span className="success-ring" aria-hidden="true" />
                      <span className="w-14 h-14 rounded-full bg-[#1E2430] text-white flex items-center justify-center">
                        <Check size={28} />
                      </span>
                    </div>
                    <h3 className="font-['Space_Grotesk'] text-[22px] font-bold text-[#1E2430] mb-1">
                      Draft Ready in Your Email App
                    </h3>
                    <p className="text-[14px] text-[#3C4A60] max-w-sm mx-auto mb-5">
                      Prepared for <strong>{PROFILE.email}</strong>. You can also copy my address from the banner below.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSent(false);
                        setName('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="px-5 py-2 rounded-full bg-[#1E2430] text-white text-[13px] font-semibold cursor-pointer"
                    >
                      Write Another Note
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4 pr-2">
                    <div>
                      <label htmlFor="sticky-name" className="sr-only">
                        Your name
                      </label>
                      <input
                        id="sticky-name"
                        type="text"
                        placeholder="Your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="sticky-input"
                      />
                    </div>
                    <div>
                      <label htmlFor="sticky-email" className="sr-only">
                        Your email
                      </label>
                      <input
                        id="sticky-email"
                        type="email"
                        placeholder="your@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="sticky-input"
                      />
                    </div>
                    <div>
                      <label htmlFor="sticky-msg" className="sr-only">
                        Message
                      </label>
                      <textarea
                        id="sticky-msg"
                        rows={4}
                        placeholder="What's on your mind?"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="sticky-input resize-none pb-10"
                      />
                    </div>
                    {error && (
                      <p className="text-[12.5px] font-bold text-[#7D3A1B]" role="alert">
                        {error}
                      </p>
                    )}

                    {/* Floating Circular Dark Slate Send Button with Tilted Paper-Plane */}
                    <button
                      type="submit"
                      aria-label="Send note"
                      title="Prepare email"
                      className="sticky-send-fab"
                    >
                      <Send size={20} className="transform -rotate-12 translate-x-[1px] -translate-y-[1px]" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Rounded Warm Sunset Peach "LET'S DO THIS" Banner */}
        <div className="foot-reveal foot-reveal-delay-2 lets-do-this-banner">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#7D3A1B] mb-1">
                Ready to collaborate?
              </p>
              <h3 className="font-['Space_Grotesk'] text-[clamp(2rem,4.5vw,3.1rem)] font-extrabold tracking-tight text-[#1E2430] leading-none">
                LET&apos;S DO THIS
              </h3>
            </div>

            <div className="flex flex-col sm:items-end gap-3">
              <div className="relative flex flex-wrap items-center gap-2">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 text-[#1E2430] text-[14px] font-bold hover:bg-white transition-colors shadow-sm"
                >
                  <Mail size={15} className="text-[#245074]" />
                  <span>{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="w-9 h-9 rounded-full bg-white/85 border border-[rgba(30,36,48,0.1)] flex items-center justify-center text-[#1E2430] hover:bg-white cursor-pointer"
                  aria-label="Copy email address"
                  title="Copy email"
                >
                  {copied ? <Check size={14} className="text-[#245074]" /> : <Copy size={14} />}
                </button>
                {copied && (
                  <span className="copy-toast absolute -top-9 right-0 px-2.5 py-1 rounded-full bg-[#1E2430] text-white text-[11px] font-semibold whitespace-nowrap">
                    Copied email
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={`tel:${PROFILE.phoneRaw}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/75 text-[12.5px] font-bold text-[#1E2430] hover:bg-white transition-colors tabular-nums"
                >
                  <Phone size={13} />
                  <span>{PROFILE.phone}</span>
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/75 text-[12.5px] font-bold text-[#1E2430] hover:bg-white transition-colors"
                >
                  <Github size={13} />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/75 text-[12.5px] font-bold text-[#1E2430] hover:bg-white transition-colors"
                >
                  <Linkedin size={13} />
                  <span>LinkedIn</span>
                </a>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1E2430] text-white text-[12.5px] font-bold hover:bg-[#245074] transition-colors cursor-pointer"
                >
                  <FileText size={13} />
                  <span>Resume</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Compact Footer */}
      <footer className="max-w-[1060px] w-full mx-auto pt-5 pb-2 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[13px] text-[#5B6A82]">
        <span>
          Designed and Developed by{' '}
          <strong className="text-[#1E2430] font-bold">{PROFILE.displayName}</strong>
        </span>
        <span aria-hidden="true">·</span>
        <span>{PROFILE.location}</span>
        <span aria-hidden="true">·</span>
        <span className="tabular-nums">© 2027</span>
      </footer>
    </section>
  );
}

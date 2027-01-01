import { useEffect, useState } from 'react';

interface PreloaderProps {
  onDone: () => void;
}

export function Preloader({ onDone }: PreloaderProps) {
  const [phase, setPhase] = useState<'in' | 'hold' | 'out'>('in');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onDone();
      return;
    }

    const t1 = window.setTimeout(() => setPhase('hold'), 500);
    const t2 = window.setTimeout(() => setPhase('out'), 1950);
    const t3 = window.setTimeout(() => onDone(), 2400);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [onDone]);

  return (
    <div
      aria-hidden={phase === 'out'}
      style={{
        position: 'fixed',
        inset: 0,
        background: '#FFFFFF',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '18px',
        zIndex: 999999,
        opacity: phase === 'out' ? 0 : 1,
        transition: 'opacity 0.5s ease',
        pointerEvents: phase === 'out' ? 'none' : 'auto',
      }}
    >
      <div
        style={{
          position: 'relative',
          width: '92px',
          height: '92px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: phase === 'in' ? 'scale(0.84)' : 'scale(1)',
          opacity: phase === 'in' ? 0 : 1,
          transition: 'transform 0.5s cubic-bezier(0.34, 1.4, 0.64, 1), opacity 0.4s ease',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: '-8px',
            borderRadius: '50%',
            background: 'conic-gradient(from 0deg, #B0D0E8, #D8CCF2, #FFC4A3, #B0D0E8)',
            opacity: 0.72,
            filter: 'blur(6px)',
            animation: 'orbSlowRotate 3.4s linear infinite',
          }}
        />
        <div
          style={{
            position: 'relative',
            width: '84px',
            height: '84px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #B0D0E8 0%, #D8CCF2 52%, #FFC4A3 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 14px 36px rgba(27, 36, 50, 0.14), inset 0 1px 0 rgba(255,255,255,0.85)',
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700,
            fontSize: '26px',
            letterSpacing: '-0.03em',
            color: '#1B2432',
          }}
        >
          GS
        </div>
      </div>
      <span
        style={{
          fontFamily: "'Sacramento', cursive",
          fontSize: '28px',
          color: '#275377',
          opacity: phase === 'in' ? 0 : 1,
          transform: phase === 'in' ? 'translateY(6px)' : 'translateY(0)',
          transition: 'all 0.45s cubic-bezier(0.22, 1, 0.36, 1) 0.1s',
        }}
      >
        Gauri Surange
      </span>
    </div>
  );
}

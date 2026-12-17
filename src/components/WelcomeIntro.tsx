import React, { useEffect, useState } from 'react';
import { BRAND_LOGO_URL } from '../data/catalog';

interface WelcomeIntroProps {
  onComplete: () => void;
}

export const WelcomeIntro: React.FC<WelcomeIntroProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState<'reveal' | 'exit' | 'done'>('reveal');

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const exitDelay = prefersReducedMotion ? 500 : 1450;
    const doneDelay = prefersReducedMotion ? 850 : 2050;

    const exitTimer = window.setTimeout(() => {
      setPhase('exit');
    }, exitDelay);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
      onComplete();
    }, doneDelay);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  const handleEnterNow = () => {
    if (phase !== 'reveal') return;
    setPhase('exit');
    window.setTimeout(() => {
      setPhase('done');
      onComplete();
    }, 650);
  };

  if (phase === 'done') {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-label="Welcome to Ethel Luxury Hair Studio"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center px-6 overflow-hidden bg-[#1A1012] text-[#FBF8F5] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        phase === 'exit' ? 'opacity-0 -translate-y-4 pointer-events-none' : 'opacity-100 translate-y-0'
      }`}
    >
      {/* Subtle luxury champagne & rose-gold light halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(212,180,117,0.18)_0%,rgba(143,45,73,0.14)_38%,rgba(26,16,18,0.98)_76%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-[#D4B475]/8 blur-3xl animate-ethel-shimmer"
      />

      {/* Delicate double hairline atelier frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 sm:inset-8 border border-[#D4B475]/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 sm:inset-10 border border-[#D4B475]/10"
      />

      {/* Center Welcome Monogram */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-xl">
        <div className="animate-ethel-crown flex items-center justify-center w-36 h-36 sm:w-44 sm:h-44 rounded-full border-2 border-[#D4B475]/60 bg-[#FBF8F5] p-3 shadow-[0_0_55px_rgba(212,180,117,0.28)] mb-6 overflow-hidden">
          <img
            src={BRAND_LOGO_URL}
            alt="Ethel Luxury Hair Studio Logo"
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain"
          />
        </div>

        <p
          className="animate-ethel-fade-up text-[11px] sm:text-xs uppercase tracking-[0.38em] text-[#D4B475] font-medium mb-2"
          style={{ animationDelay: '180ms' }}
        >
          Welcome to Ethel
        </p>

        <h1
          className="animate-ethel-fade-up font-serif text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[0.04em] text-[#FBF8F5]"
          style={{ animationDelay: '320ms' }}
        >
          Ethel Luxury Hair Studio
        </h1>

        <div
          className="animate-ethel-fade-up flex items-center gap-3 my-6 w-44"
          style={{ animationDelay: '580ms' }}
          aria-hidden="true"
        >
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#D4B475]/70" />
          <span className="w-1.5 h-1.5 rotate-45 bg-[#D4B475]" />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#D4B475]/70" />
        </div>

        <p
          className="animate-ethel-fade-up font-serif italic text-2xl sm:text-3xl text-[#F5E6C8] tracking-wide"
          style={{ animationDelay: '720ms' }}
        >
          Where Every Woman Wears Her Crown
        </p>

        <button
          type="button"
          onClick={handleEnterNow}
          className="animate-ethel-fade-up mt-10 px-6 py-2.5 text-xs uppercase tracking-[0.22em] text-[#E6D5B8] border border-[#D4B475]/35 hover:border-[#D4B475] hover:text-[#FBF8F5] transition-colors cursor-pointer whitespace-nowrap min-h-[40px]"
          style={{ animationDelay: '950ms' }}
        >
          Enter Boutique
        </button>
      </div>
    </div>
  );
};

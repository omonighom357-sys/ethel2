import React, { useState } from 'react';
import { BRAND_LOGO_URL } from '../data/catalog';

export const EthelCrownIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 32 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M3 19.5L1.5 6.5L9.5 12.5L16 3L22.5 12.5L30.5 6.5L29 19.5H3Z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M5 22.5H27"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <circle cx="16" cy="2.2" r="1.2" fill="currentColor" />
    <circle cx="1.5" cy="5.5" r="1" fill="currentColor" />
    <circle cx="30.5" cy="5.5" r="1" fill="currentColor" />
  </svg>
);

export const EthelLogoMark: React.FC<{ dark?: boolean; compact?: boolean }> = ({
  dark = false,
  compact = false,
}) => (
  <div className="flex items-center gap-3 whitespace-nowrap shrink-0">
    <div
      className={`flex items-center justify-center overflow-hidden shrink-0 ${
        dark
          ? `rounded-xl bg-[#FBF8F5] border border-[#D4B475]/55 p-1 shadow-[0_4px_16px_rgba(0,0,0,0.28)] ${
              compact ? 'w-11 h-11' : 'w-14 h-14'
            }`
          : `${compact ? 'w-11 h-11' : 'w-13 h-13 sm:w-14 sm:h-14'}`
      }`}
    >
      <img
        src={BRAND_LOGO_URL}
        alt="Ethel Luxury Hair Studio Logo"
        referrerPolicy="no-referrer"
        className={`w-full h-full object-contain ${dark ? '' : 'mix-blend-multiply'}`}
      />
    </div>
    <div className="flex flex-col leading-none text-left">
      <span
        className={`font-serif tracking-[0.06em] font-semibold ${
          compact ? 'text-xl' : 'text-2xl'
        } ${dark ? 'text-[#FBF8F5]' : 'text-[#26181A]'}`}
      >
        Ethel
      </span>
      <span
        className={`text-[9px] uppercase tracking-[0.26em] font-medium mt-0.5 ${
          dark ? 'text-[#D4B475]' : 'text-[#8C6D3F]'
        }`}
      >
        Luxury Hair Studio
      </span>
    </div>
  </div>
);

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  fallbackSubtitle = 'Ethel Luxury Hair Studio',
}) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F4ECE6] via-[#FBF8F5] to-[#F3E1E6] border border-[#B89352]/20"
        role="img"
        aria-label={alt}
      >
        <div className="w-16 h-16 rounded-full border border-[#B89352]/40 bg-white/90 p-1.5 flex items-center justify-center mb-3 overflow-hidden">
          <img
            src={BRAND_LOGO_URL}
            alt="Ethel Logo"
            className="w-full h-full object-contain"
          />
        </div>
        <p className="font-serif text-xl font-semibold text-[#26181A]">{fallbackTitle}</p>
        <p className="text-xs tracking-[0.18em] uppercase text-[#8C6D3F] mt-1">{fallbackSubtitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

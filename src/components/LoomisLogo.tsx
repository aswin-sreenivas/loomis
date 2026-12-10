import React from 'react';

interface LoomisLogoProps {
  variant?: 'compact' | 'crest';
  className?: string;
}

const LOGO_SRC = '/assets/aistudio/loomis_f0d7caff.jpg';

/**
 * Displays the official Loomis Hampers brand logo asset.
 * - `compact`: Circular framed logo mark paired with single-line brand wordmark for the navbar.
 * - `crest`: Full uncropped crest artwork blended seamlessly on warm ivory surfaces.
 */
export const LoomisLogo: React.FC<LoomisLogoProps> = ({ variant = 'compact', className = '' }) => {
  if (variant === 'crest') {
    return (
      <div className={`inline-flex items-center justify-center select-none ${className}`}>
        <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-[#FAF6EF] border border-[#C6A66A]/45 p-2 shadow-sm flex items-center justify-center overflow-hidden">
          <img
            src={LOGO_SRC}
            alt="Loomis Hampers Official Logo"
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain mix-blend-multiply"
          />
        </div>
      </div>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none ${className}`}>
      <span className="w-10 h-10 rounded-full bg-[#FAF6EF] border border-[#C6A66A]/50 overflow-hidden flex items-center justify-center shrink-0 shadow-2xs">
        <img
          src={LOGO_SRC}
          alt="Loomis Hampers Logo"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover scale-110 mix-blend-multiply"
        />
      </span>
      <span className="font-serif text-xl sm:text-[22px] tracking-tight text-[#542E20] font-medium">
        Loomis <span className="italic font-normal text-[#BD837D]">Hampers</span>
      </span>
    </span>
  );
};

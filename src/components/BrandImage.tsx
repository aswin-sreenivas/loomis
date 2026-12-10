import React, { useState } from 'react';
import { Gift } from 'lucide-react';

interface BrandImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const BrandImage: React.FC<BrandImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F3E9DF] via-[#FAF6EF] to-[#D6A09B]/25 text-[#542E20] p-6 text-center ${className}`}
      >
        <div className="w-12 h-12 rounded-full border border-[#C6A66A]/60 bg-[#FFFDF8] flex items-center justify-center mb-3">
          <Gift className="w-5 h-5 text-[#BD837D]" strokeWidth={1.5} />
        </div>
        <span className="font-serif text-sm italic text-[#542E20]/80">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { BrandImage } from './BrandImage';
import { IMAGES } from '../data/catalog';

interface HeroProps {
  onExploreClick: () => void;
  onCustomGiftClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick, onCustomGiftClick }) => {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#FAF6EF] pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24"
    >
      {/* Subtle botanical & champagne gold accent lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-[480px] h-[480px] rounded-full bg-[#D6A09B]/10 blur-3xl -translate-y-1/3 translate-x-1/4"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 w-[380px] h-[380px] rounded-full bg-[#C6A66A]/10 blur-3xl translate-y-1/3 -translate-x-1/4"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 flex flex-col justify-center py-4 lg:py-10">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs sm:text-sm tracking-[0.18em] uppercase text-[#77734F] font-medium mb-5"
            >
              Personalized Gifting · Hampers · Bouquets
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-[clamp(2.4rem,4.4vw,4rem)] leading-[1.1] tracking-tight text-[#542E20] font-normal max-w-xl"
            >
              Make Every Moment{' '}
              <span className="italic text-[#BD837D]">A Little More</span>{' '}
              Beautiful.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 text-base sm:text-lg leading-relaxed text-[#542E20]/80 max-w-lg"
            >
              Thoughtfully curated hampers, beautiful bouquets, and unforgettable gifts made with love.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={onExploreClick}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#542E20] text-[#FFFDF8] text-sm font-medium tracking-wide hover:bg-[#382117] transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Explore Our Collection</span>
                <ArrowRight className="w-4 h-4 text-[#C6A66A] transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={onCustomGiftClick}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-[#C6A66A] bg-[#FFFDF8] text-[#542E20] text-sm font-medium tracking-wide hover:bg-[#F3E9DF] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Create Your Custom Gift</span>
              </button>
            </motion.div>

            {/* Quiet Craft Specialties Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.34 }}
              className="mt-12 pt-6 border-t border-[#C6A66A]/30 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#542E20]/75"
            >
              <span>Hand-Wrapped Keepsakes</span>
              <span aria-hidden="true" className="text-[#C6A66A]">·</span>
              <span>Floral &amp; Chocolate Bouquets</span>
              <span aria-hidden="true" className="text-[#C6A66A]">·</span>
              <span>Made to Order</span>
            </motion.div>
          </div>

          {/* Right Editorial Photography Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex items-stretch"
          >
            <div className="relative w-full min-h-[340px] sm:min-h-[440px] lg:min-h-[520px] p-2.5 sm:p-3 rounded-2xl border border-[#C6A66A]/45 bg-[#FFFDF8] shadow-[0_24px_60px_-15px_rgba(84,46,32,0.12)]">
              <div className="relative w-full h-full rounded-[10px] overflow-hidden bg-[#F3E9DF]">
                <BrandImage
                  src={IMAGES.heroHamper}
                  alt="Loomis Hampers signature woven gift basket with blush pink garden roses, satin-wrapped gift boxes, and gold accents"
                  fallbackTitle="Signature Blush Garden Hamper"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Subtle floating caption strip inside frame bottom-left */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="hidden sm:block absolute bottom-6 left-6 right-6 sm:right-auto sm:max-w-xs bg-[#FFFDF8]/95 backdrop-blur-sm border border-[#C6A66A]/40 rounded-xl px-4 py-3 shadow-sm"
              >
                <p className="text-[11px] uppercase tracking-[0.15em] text-[#77734F]">
                  Curated by Hand
                </p>
                <p className="font-serif text-sm text-[#542E20] mt-0.5">
                  Blush ribbons, fresh blooms &amp; personalized keepsakes.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

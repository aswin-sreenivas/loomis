import React from 'react';
import { motion } from 'motion/react';
import { BrandImage } from './BrandImage';
import { LoomisLogo } from './LoomisLogo';
import { IMAGES } from '../data/catalog';

export const BrandStory: React.FC = () => {
  return (
    <section id="about" className="bg-[#F3E9DF] py-20 lg:py-28 border-y border-[#C6A66A]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Flat-lay Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="p-2.5 rounded-2xl border border-[#C6A66A]/40 bg-[#FFFDF8]">
              <div className="aspect-[4/3] rounded-[10px] overflow-hidden bg-[#FAF6EF]">
                <BrandImage
                  src={IMAGES.editorialStory}
                  alt="Loomis Hampers studio table with satin ribbons, dried florals, gold wax seal, and ivory keepsake gift box"
                  fallbackTitle="The Loomis Studio Table"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Brand Story Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="mb-6">
              <LoomisLogo variant="crest" className="items-start" />
            </div>

            <p className="text-xs uppercase tracking-[0.18em] text-[#77734F] font-medium mb-3">
              Our Philosophy
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.15] text-[#542E20] font-normal">
              The Art of Thoughtful Gifting
            </h2>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#542E20]/85 max-w-xl">
              At Loomis Hampers, we believe the smallest details create the most beautiful memories.
              Every hamper, bouquet, and wrapped gift is thoughtfully put together to make someone feel special.
            </p>

            <p className="mt-4 text-base leading-relaxed text-[#542E20]/75 max-w-xl">
              From selecting harmonious blush and ivory tones to folding crisp textured papers and tying
              double-faced satin bows, every piece leaves our studio ready to celebrate life’s sweetest milestones.
            </p>

            <div className="mt-8 pt-6 border-t border-[#C6A66A]/35 grid grid-cols-3 gap-4 max-w-md">
              <div>
                <p className="font-serif text-lg text-[#542E20]">Curated</p>
                <p className="text-xs text-[#542E20]/70 mt-0.5">To your story</p>
              </div>
              <div>
                <p className="font-serif text-lg text-[#542E20]">Wrapped</p>
                <p className="text-xs text-[#542E20]/70 mt-0.5">With satin &amp; florals</p>
              </div>
              <div>
                <p className="font-serif text-lg text-[#542E20]">Personal</p>
                <p className="text-xs text-[#542E20]/70 mt-0.5">In every detail</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

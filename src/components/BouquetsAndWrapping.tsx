import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import {
  BOUQUET_STYLES,
  CollectionFilter,
  IMAGES,
  WRAPPING_ELEMENTS,
} from '../data/catalog';
import { BrandImage } from './BrandImage';

interface BouquetsAndWrappingProps {
  onExploreBouquetFilter: (filter: CollectionFilter) => void;
  onEnquireWrapping: () => void;
}

export const BouquetsAndWrapping: React.FC<BouquetsAndWrappingProps> = ({
  onExploreBouquetFilter,
  onEnquireWrapping,
}) => {
  return (
    <>
      {/* Section H: Our Bouquets */}
      <section id="bouquets" className="bg-[#FAF6EF] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14">
            <div className="max-w-xl">
              <p className="text-xs uppercase tracking-[0.18em] text-[#77734F] font-medium mb-3">
                Floral &amp; Confectionery Artistry
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.15] text-[#542E20] font-normal">
                Flowers That Speak Without Words
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#542E20]/75 max-w-md leading-relaxed">
              From hand-tied fresh flower bouquets to rich chocolate arrangements and bespoke mixed designs, every bouquet is layered for drama and grace.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {BOUQUET_STYLES.map((style, idx) => (
              <motion.article
                key={style.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group rounded-2xl bg-[#FFFDF8] border border-[#C6A66A]/30 overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F3E9DF]">
                  <BrandImage
                    src={style.image}
                    alt={style.title}
                    fallbackTitle={style.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#BD837D] font-medium">
                      {style.subtitle}
                    </p>
                    <h3 className="mt-1.5 font-serif text-2xl text-[#542E20] font-normal">
                      {style.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#542E20]/75">
                      {style.description}
                    </p>

                    <ul className="mt-5 pt-4 border-t border-[#C6A66A]/20 space-y-1.5 text-xs text-[#542E20]/80">
                      {style.highlights.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <span aria-hidden="true" className="text-[#C6A66A]">—</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onExploreBouquetFilter(style.filterKey)}
                    className="mt-6 inline-flex items-center gap-2 text-xs font-medium tracking-wide text-[#542E20] hover:text-[#BD837D] transition-colors cursor-pointer self-start"
                  >
                    <span>Explore {style.title}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#C6A66A]" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Section I: Gift Wrapping Studio */}
      <section
        id="gift-wrapping"
        className="bg-[#FFFDF8] py-20 lg:py-28 border-t border-[#C6A66A]/20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Visual Storytelling Collage */}
            <div className="lg:col-span-6 space-y-5">
              <div className="p-2.5 rounded-2xl border border-[#C6A66A]/40 bg-[#FAF6EF]">
                <div className="aspect-[4/3] rounded-[10px] overflow-hidden bg-[#F3E9DF]">
                  <BrandImage
                    src={IMAGES.giftWrapping}
                    alt="Stacked luxury gift boxes wrapped in textured ivory paper with dusty rose satin ribbons and calligraphy gift tag"
                    fallbackTitle="Signature Gift Wrapping"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-5">
                <div className="p-2 rounded-xl border border-[#C6A66A]/35 bg-[#FAF6EF]">
                  <div className="aspect-[4/3] rounded-lg overflow-hidden bg-[#F3E9DF]">
                    <BrandImage
                      src={IMAGES.wrappingCraft}
                      alt="Blush and champagne satin ribbon spools, brass scissors, dried florals, and hand-lettered ivory gift tags"
                      fallbackTitle="Ribbon & Tag Craft"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="rounded-xl bg-[#F3E9DF] border border-[#C6A66A]/35 p-5 flex flex-col justify-center">
                  <p className="text-xs uppercase tracking-[0.15em] text-[#77734F]">
                    Finishing Touch
                  </p>
                  <p className="mt-2 font-serif text-lg sm:text-xl text-[#542E20] leading-snug">
                    Bring your own gift—we dress it in signature Loomis layers.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Wrapping Craft Breakdown */}
            <div className="lg:col-span-6">
              <p className="text-xs uppercase tracking-[0.18em] text-[#77734F] font-medium mb-3">
                The Presentation Studio
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.15] text-[#542E20] font-normal">
                Beautifully Wrapped. Thoughtfully Presented.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#542E20]/80">
                First impressions linger. Whether you are gifting a single keepsake or a full bridal trousseau, we elevate presentation into part of the gift itself.
              </p>

              <div className="mt-8 divide-y divide-[#C6A66A]/25 border-y border-[#C6A66A]/25">
                {WRAPPING_ELEMENTS.map((el) => (
                  <div key={el.id} className="py-4">
                    <h3 className="font-serif text-lg text-[#542E20]">{el.title}</h3>
                    <p className="mt-1 text-sm text-[#542E20]/75 leading-relaxed">{el.detail}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={onEnquireWrapping}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#542E20] text-[#FFFDF8] text-sm font-medium tracking-wide hover:bg-[#382117] transition-colors cursor-pointer"
                >
                  <span>Book Custom Gift Wrapping</span>
                  <ArrowRight className="w-4 h-4 text-[#C6A66A]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

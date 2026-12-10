import React from 'react';
import { ArrowUpRight, Flower2, Gift, HeartHandshake, Sparkles, Instagram } from 'lucide-react';
import { motion } from 'motion/react';
import { GALLERY_POSTS, GalleryPost, PROCESS_STEPS } from '../data/catalog';
import { BrandImage } from './BrandImage';
import { INSTAGRAM_URL } from '../utils/whatsapp';

interface HowItWorksAndGalleryProps {
  onSelectGalleryPost: (post: GalleryPost) => void;
}

const STEP_ICONS = [Gift, Flower2, HeartHandshake, Sparkles];

export const HowItWorksAndGallery: React.FC<HowItWorksAndGalleryProps> = ({
  onSelectGalleryPost,
}) => {
  return (
    <>
      {/* Section J: How It Works */}
      <section className="bg-[#FAF6EF] py-20 lg:py-28 border-t border-[#C6A66A]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-xs uppercase tracking-[0.18em] text-[#77734F] font-medium mb-3">
              Simple &amp; Personal
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#542E20] font-normal">
              From Your Thought to Their Smile
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {PROCESS_STEPS.map((step, index) => {
              const Icon = STEP_ICONS[index % STEP_ICONS.length];
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="rounded-2xl bg-[#FFFDF8] border border-[#C6A66A]/30 p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-serif text-3xl text-[#C6A66A] tabular-nums">
                        {step.number}
                      </span>
                      <div className="w-10 h-10 rounded-full bg-[#F3E9DF] border border-[#C6A66A]/35 flex items-center justify-center text-[#542E20]">
                        <Icon className="w-4 h-4 text-[#BD837D]" strokeWidth={1.75} />
                      </div>
                    </div>
                    <h3 className="font-serif text-xl text-[#542E20] font-normal">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#542E20]/75">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section K: Gallery / Instagram Showcase */}
      <section
        id="gallery"
        className="bg-[#F3E9DF] py-20 lg:py-28 border-t border-[#C6A66A]/25"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl">
              <p className="text-xs uppercase tracking-[0.18em] text-[#77734F] font-medium mb-3">
                Instagram &amp; Studio Showcase
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#542E20] font-normal">
                A Little Peek Into Our World
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#542E20]/75">
                A curated preview of our hamper styling, floral wrapping, and ribbon craft. Visit{' '}
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[#C6A66A] underline-offset-4 hover:text-[#382117]"
                >
                  @loomis_hampers
                </a>{' '}
                for our latest real-world creations.
              </p>
            </div>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-lg bg-[#542E20] text-[#FFFDF8] text-xs sm:text-sm font-medium tracking-wide hover:bg-[#382117] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <Instagram className="w-4 h-4 text-[#D6A09B]" />
              <span>Follow @loomis_hampers</span>
              <ArrowUpRight className="w-4 h-4 text-[#C6A66A]" />
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {GALLERY_POSTS.map((post, idx) => (
              <motion.button
                key={post.id}
                type="button"
                onClick={() => onSelectGalleryPost(post)}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="group relative aspect-square rounded-2xl overflow-hidden bg-[#FFFDF8] border border-[#C6A66A]/35 text-left cursor-pointer"
              >
                <BrandImage
                  src={post.image}
                  alt={post.title}
                  fallbackTitle={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#382117]/80 via-[#382117]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col justify-end p-4 sm:p-5">
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#D6A09B]">
                    {post.category}
                  </span>
                  <p className="font-serif text-base sm:text-lg text-[#FFFDF8] mt-0.5">
                    {post.title}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

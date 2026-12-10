import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { CATEGORIES, CategoryItem, CollectionFilter } from '../data/catalog';
import { BrandImage } from './BrandImage';

interface CategoryGridProps {
  onSelectCategory: (category: CategoryItem) => void;
  onQuickFilter?: (filter: CollectionFilter) => void;
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({ onSelectCategory }) => {
  return (
    <section id="categories" className="bg-[#FAF6EF] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14">
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-[0.18em] text-[#77734F] font-medium mb-3">
              Curated Categories
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#542E20] font-normal">
              Shop by Category
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#542E20]/75 max-w-md">
            Explore our bespoke gifting specialties, each tailored to your occasion, palette, and personal touches.
          </p>
        </div>

        {/* 6 Premium Category Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {CATEGORIES.map((category, idx) => (
            <motion.article
              key={category.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="group rounded-2xl bg-[#FFFDF8] border border-[#C6A66A]/30 overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-15px_rgba(84,46,32,0.12)] flex flex-col"
            >
              <button
                type="button"
                onClick={() => onSelectCategory(category)}
                className="text-left flex flex-col h-full cursor-pointer"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F3E9DF]">
                  <BrandImage
                    src={category.image}
                    alt={category.title}
                    fallbackTitle={category.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="font-serif text-xl text-[#542E20] font-normal group-hover:text-[#BD837D] transition-colors">
                      {category.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#542E20]/75">
                      {category.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#C6A66A]/20 flex items-center justify-between text-xs font-medium tracking-wide text-[#542E20]">
                    <span>Explore collection</span>
                    <ArrowUpRight className="w-4 h-4 text-[#C6A66A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

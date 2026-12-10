import React from 'react';
import { Eye, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import {
  COLLECTION_FILTERS,
  CollectionFilter,
  CollectionSample,
  FEATURED_COLLECTIONS,
} from '../data/catalog';
import { BrandImage } from './BrandImage';
import { buildWhatsAppUrl, formatProductEnquiryMessage } from '../utils/whatsapp';

interface FeaturedCollectionsProps {
  activeFilter: CollectionFilter;
  onFilterChange: (filter: CollectionFilter) => void;
  onViewDetails: (item: CollectionSample) => void;
}

export const FeaturedCollections: React.FC<FeaturedCollectionsProps> = ({
  activeFilter,
  onFilterChange,
  onViewDetails,
}) => {
  const filteredItems =
    activeFilter === 'All'
      ? FEATURED_COLLECTIONS
      : FEATURED_COLLECTIONS.filter((item) => item.category === activeFilter);

  return (
    <section id="collections" className="bg-[#FFFDF8] py-20 lg:py-28 border-t border-[#C6A66A]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Sample Showcase Disclaimer */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.18em] text-[#77734F] font-medium mb-3">
              Featured Sample Showcase
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#542E20] font-normal">
              Signature Styles &amp; Gift Inspiration
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#542E20]/75 leading-relaxed">
              The pieces below are curated sample concepts illustrating our styling, floral pairings, and packaging craft. Every order is custom-composed and quoted individually upon enquiry.
            </p>
          </div>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter sample collections"
          className="flex flex-wrap items-center gap-2 pb-8 mb-10 border-b border-[#C6A66A]/25"
        >
          {COLLECTION_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onFilterChange(filter)}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#542E20] text-[#FFFDF8]'
                    : 'bg-[#FAF6EF] text-[#542E20]/80 border border-[#C6A66A]/30 hover:bg-[#F3E9DF] hover:text-[#382117]'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* 3-Column Product Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {filteredItems.map((item) => {
            const whatsappUrl = buildWhatsAppUrl(
              formatProductEnquiryMessage({
                itemName: item.name,
                category: item.category,
              })
            );

            return (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="group rounded-2xl bg-[#FAF6EF] border border-[#C6A66A]/30 overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-15px_rgba(84,46,32,0.1)]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F3E9DF]">
                  <BrandImage
                    src={item.image}
                    alt={item.name}
                    fallbackTitle={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    {/* Clean unboxed metadata with typographic separator */}
                    <div className="flex items-center gap-2 text-xs text-[#77734F] font-medium">
                      <span>{item.category}</span>
                      <span aria-hidden="true" className="text-[#C6A66A]">·</span>
                      <span>Sample Concept</span>
                    </div>

                    <h3 className="mt-2 font-serif text-xl text-[#542E20] font-normal">
                      {item.name}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#542E20]/75">
                      {item.shortDescription}
                    </p>

                    <p className="mt-3 text-xs font-medium text-[#BD837D]">
                      {item.priceDisplay}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#C6A66A]/25 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onViewDetails(item)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-[#C6A66A]/60 bg-[#FFFDF8] text-[#542E20] text-xs font-medium hover:bg-[#F3E9DF] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#BD837D]" />
                      <span>View details</span>
                    </button>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-[#542E20] text-[#FFFDF8] text-xs font-medium hover:bg-[#382117] transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#D6A09B]" />
                      <span>Order via WhatsApp</span>
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

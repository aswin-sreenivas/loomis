import React from 'react';
import { Instagram, MessageCircle } from 'lucide-react';
import { INSTAGRAM_URL } from '../utils/whatsapp';

interface FooterProps {
  onOpenWhatsApp: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenWhatsApp }) => {
  return (
    <footer className="bg-[#382117] text-[#FAF6EF] border-t border-[#C6A66A]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-[#FAF6EF]/15">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-4 bg-[#FAF6EF] px-4 py-3 rounded-2xl border border-[#C6A66A]/50">
              <img
                src="/assets/aistudio/loomis_f0d7caff.jpg"
                alt="Loomis Hampers Logo"
                referrerPolicy="no-referrer"
                className="w-16 h-16 object-contain mix-blend-multiply shrink-0"
              />
              <div>
                <p className="font-serif text-xl text-[#542E20] leading-tight">
                  Loomis <span className="italic text-[#BD837D]">Hampers</span>
                </p>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#77734F] mt-0.5">
                  Personalized Gifting
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#FAF6EF]/80 max-w-sm">
              Thoughtfully curated gift hampers, floral and chocolate bouquets, and personalized luxury gift wrapping crafted to make every moment unforgettable.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h3 className="font-serif text-base text-[#FFFDF8] mb-4">Explore</h3>
            <ul className="space-y-2.5 text-sm text-[#FAF6EF]/75">
              <li>
                <a href="#categories" className="hover:text-[#D6A09B] transition-colors">
                  Shop by Category
                </a>
              </li>
              <li>
                <a href="#collections" className="hover:text-[#D6A09B] transition-colors">
                  Sample Collections
                </a>
              </li>
              <li>
                <a href="#custom-gift" className="hover:text-[#D6A09B] transition-colors">
                  Custom Gift Builder
                </a>
              </li>
              <li>
                <a href="#bouquets" className="hover:text-[#D6A09B] transition-colors">
                  Our Bouquets
                </a>
              </li>
              <li>
                <a href="#gift-wrapping" className="hover:text-[#D6A09B] transition-colors">
                  Gift Wrapping
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-serif text-base text-[#FFFDF8]">Connect With Loomis</h3>
            <p className="text-sm text-[#FAF6EF]/75 leading-relaxed">
              Every hamper and bouquet is made to order. Reach out via WhatsApp or Instagram to plan your gift.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenWhatsApp}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#D6A09B] text-[#382117] text-xs font-semibold hover:bg-[#FAF6EF] transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Enquiry</span>
              </button>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#C6A66A]/60 text-[#FAF6EF] text-xs font-medium hover:bg-[#FAF6EF]/10 transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#D6A09B]" />
                <span>@loomis_hampers</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Sample Note */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#FAF6EF]/60">
          <p>© {new Date().getFullYear()} Loomis Hampers. Personalized Gifting &amp; Creative Packaging.</p>
          <p>Showcase items represent sample concepts; final pricing &amp; contents are tailored on enquiry.</p>
        </div>
      </div>
    </footer>
  );
};

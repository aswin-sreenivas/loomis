import React, { useEffect, useState } from 'react';
import { Instagram, Menu, MessageCircle, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { LoomisLogo } from './LoomisLogo';
import { INSTAGRAM_URL } from '../utils/whatsapp';

interface NavbarProps {
  onOpenSearch: () => void;
  onOpenWhatsApp: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Shop', href: '#categories' },
  { label: 'Hampers', href: '#collections' },
  { label: 'Bouquets', href: '#bouquets' },
  { label: 'Gift Wrapping', href: '#gift-wrapping' },
  { label: 'About', href: '#about' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenSearch, onOpenWhatsApp }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showAnnouncement, setShowAnnouncement] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Slim non-sticky announcement bar to preserve mobile sticky viewport budget */}
      {showAnnouncement && (
        <div className="bg-[#542E20] text-[#FFFDF8] text-xs tracking-wide border-b border-[#C6A66A]/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-9 flex items-center justify-between gap-4">
            <span className="hidden sm:inline-block w-5" aria-hidden="true" />
            <p className="text-center truncate font-normal">
              Make every moment unforgettable <span className="text-[#C6A66A] mx-1.5">|</span> Personalized gifting by Loomis
            </p>
            <button
              type="button"
              onClick={() => setShowAnnouncement(false)}
              aria-label="Dismiss announcement"
              className="text-[#FFFDF8]/75 hover:text-[#FFFDF8] p-1 transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Sticky 3-Zone Navigation Bar */}
      <header
        className={`sticky top-0 z-40 transition-colors duration-200 ${
          scrolled
            ? 'bg-[#FAF6EF]/95 backdrop-blur-md border-b border-[#C6A66A]/30 shadow-[0_4px_24px_rgba(84,46,32,0.05)]'
            : 'bg-[#FAF6EF]/80 backdrop-blur-sm border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          {/* Left: Brand Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="focus-visible:outline-[#C6A66A] rounded-md"
            aria-label="Loomis Hampers Home"
          >
            <LoomisLogo variant="compact" />
          </a>

          {/* Center: Clean single-line editorial nav links */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="group relative py-1 text-sm font-medium text-[#542E20]/85 hover:text-[#382117] transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
                <span className="absolute left-0 bottom-0 w-full h-[1.5px] bg-[#C6A66A] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
              </a>
            ))}
          </nav>

          {/* Right: Search, Instagram, WhatsApp Contact */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search collections"
              className="w-10 h-10 rounded-lg flex items-center justify-center text-[#542E20] hover:bg-[#F3E9DF] transition-colors cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.75} />
            </button>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Loomis Hampers on Instagram"
              className="w-10 h-10 rounded-lg flex items-center justify-center text-[#542E20] hover:bg-[#F3E9DF] transition-colors"
            >
              <Instagram className="w-[18px] h-[18px]" strokeWidth={1.75} />
            </a>

            <button
              type="button"
              onClick={onOpenWhatsApp}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#542E20] text-[#FFFDF8] text-xs font-medium tracking-wide hover:bg-[#382117] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#D6A09B]" strokeWidth={2} />
              <span>WhatsApp</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden w-10 h-10 rounded-lg flex items-center justify-center text-[#542E20] hover:bg-[#F3E9DF] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#382117]/40 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-0 right-0 bottom-0 w-80 max-w-[85vw] bg-[#FAF6EF] border-l border-[#C6A66A]/30 p-6 flex flex-col justify-between shadow-2xl"
              aria-label="Mobile Navigation"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#C6A66A]/25">
                  <LoomisLogo variant="compact" />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-[#542E20] hover:bg-[#F3E9DF] cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col gap-1">
                  {NAV_LINKS.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.href);
                      }}
                      className="px-3 py-3 rounded-lg font-serif text-lg text-[#542E20] hover:bg-[#F3E9DF] transition-colors"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="pt-6 border-t border-[#C6A66A]/25 space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenWhatsApp();
                  }}
                  className="w-full py-3 px-4 rounded-lg bg-[#542E20] text-[#FFFDF8] text-sm font-medium flex items-center justify-center gap-2 hover:bg-[#382117] transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-[#D6A09B]" />
                  <span>Enquire via WhatsApp</span>
                </button>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-lg border border-[#C6A66A]/50 text-[#542E20] text-sm font-medium flex items-center justify-center gap-2 hover:bg-[#F3E9DF] transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#BD837D]" />
                  <span>@loomis_hampers</span>
                </a>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

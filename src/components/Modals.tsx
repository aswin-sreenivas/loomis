import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  Instagram,
  MessageCircle,
  Search,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CATEGORIES,
  CollectionSample,
  FEATURED_COLLECTIONS,
  GalleryPost,
} from '../data/catalog';
import { BrandImage } from './BrandImage';
import {
  INSTAGRAM_URL,
  buildWhatsAppUrl,
  formatProductEnquiryMessage,
} from '../utils/whatsapp';

/* 1. Product / Sample Concept Detail Modal */
interface ProductDetailModalProps {
  item: CollectionSample | null;
  onClose: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({ item, onClose }) => {
  const [recipientName, setRecipientName] = useState('');
  const [ribbonPreference, setRibbonPreference] = useState('Blush Pink & Ivory');
  const [note, setNote] = useState('');

  useEffect(() => {
    setRecipientName('');
    setRibbonPreference('Blush Pink & Ivory');
    setNote('');
  }, [item]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (item) window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#382117]/50 backdrop-blur-xs"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-product-title"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#FFFDF8] border border-[#C6A66A]/45 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close details"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#FAF6EF] border border-[#C6A66A]/40 flex items-center justify-center text-[#542E20] hover:bg-[#F3E9DF] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Image */}
              <div className="md:col-span-5 bg-[#F3E9DF] min-h-[260px]">
                <BrandImage
                  src={item.image}
                  alt={item.name}
                  fallbackTitle={item.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Details & Personalization */}
              <div className="md:col-span-7 p-6 sm:p-8 space-y-5">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#77734F] font-medium">
                    <span>{item.category}</span>
                    <span aria-hidden="true" className="text-[#C6A66A]">·</span>
                    <span>Sample Concept</span>
                  </div>
                  <h3
                    id="modal-product-title"
                    className="mt-1.5 font-serif text-2xl sm:text-3xl text-[#542E20]"
                  >
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#BD837D]">
                    {item.priceDisplay}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#542E20]/80">
                    {item.fullDescription}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#C6A66A]/25">
                  <h4 className="text-xs uppercase tracking-[0.14em] text-[#77734F] font-medium mb-2">
                    Sample Composition
                  </h4>
                  <ul className="space-y-1.5 text-sm text-[#542E20]/85">
                    {item.sampleContents.map((line) => (
                      <li key={line} className="flex items-start gap-2">
                        <span aria-hidden="true" className="text-[#C6A66A] mt-0.5">—</span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#C6A66A]/25 space-y-3">
                  <h4 className="text-xs uppercase tracking-[0.14em] text-[#77734F] font-medium">
                    Customize Your Enquiry
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Recipient name (optional)"
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                      className="rounded-lg border border-[#C6A66A]/45 bg-[#FAF6EF] px-3 py-2 text-sm text-[#542E20] placeholder:text-[#542E20]/40 focus:border-[#542E20] focus:outline-none"
                    />
                    <select
                      aria-label="Preferred ribbon palette"
                      value={ribbonPreference}
                      onChange={(e) => setRibbonPreference(e.target.value)}
                      className="rounded-lg border border-[#C6A66A]/45 bg-[#FAF6EF] px-3 py-2 text-sm text-[#542E20] focus:border-[#542E20] focus:outline-none"
                    >
                      <option>Blush Pink &amp; Ivory</option>
                      <option>Champagne Gold &amp; Cream</option>
                      <option>Dusty Rose &amp; Chocolate</option>
                      <option>Custom Color Palette</option>
                    </select>
                  </div>
                  <input
                    type="text"
                    placeholder="Occasion, card message, or special requests..."
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="w-full rounded-lg border border-[#C6A66A]/45 bg-[#FAF6EF] px-3 py-2 text-sm text-[#542E20] placeholder:text-[#542E20]/40 focus:border-[#542E20] focus:outline-none"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <a
                    href={buildWhatsAppUrl(
                      formatProductEnquiryMessage({
                        itemName: item.name,
                        category: item.category,
                        recipientName,
                        ribbonPreference,
                        note,
                      })
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 px-5 rounded-lg bg-[#542E20] text-[#FFFDF8] text-sm font-medium flex items-center justify-center gap-2 hover:bg-[#382117] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#D6A09B]" />
                    <span>Order via WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

/* 2. Search Modal */
interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectCollectionItem: (item: CollectionSample) => void;
  onNavigateToSection: (anchor: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  open,
  onClose,
  onSelectCollectionItem,
  onNavigateToSection,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const normalized = query.trim().toLowerCase();
  const matchedCategories = CATEGORIES.filter(
    (c) =>
      c.title.toLowerCase().includes(normalized) ||
      c.description.toLowerCase().includes(normalized)
  );
  const matchedSamples = FEATURED_COLLECTIONS.filter(
    (s) =>
      s.name.toLowerCase().includes(normalized) ||
      s.category.toLowerCase().includes(normalized) ||
      s.shortDescription.toLowerCase().includes(normalized)
  );

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#382117]/45 backdrop-blur-xs"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search Loomis Hampers"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-2xl rounded-2xl bg-[#FFFDF8] border border-[#C6A66A]/45 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[#C6A66A]/25">
              <Search className="w-4 h-4 text-[#BD837D] shrink-0" />
              <input
                type="text"
                autoFocus
                placeholder="Search hampers, flower bouquets, chocolate bouquets, gift wrapping..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="flex-1 bg-transparent text-sm text-[#542E20] placeholder:text-[#542E20]/45 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[#542E20]/70 hover:bg-[#F3E9DF] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-5 space-y-6">
              {matchedCategories.length > 0 && (
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#77734F] font-medium mb-2.5">
                    Categories
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {matchedCategories.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => {
                          onClose();
                          onNavigateToSection(cat.anchorTarget);
                        }}
                        className="flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-[#FAF6EF] hover:bg-[#F3E9DF] text-left text-sm text-[#542E20] transition-colors cursor-pointer"
                      >
                        <span>{cat.title}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#C6A66A]" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchedSamples.length > 0 && (
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#77734F] font-medium mb-2.5">
                    Sample Concepts
                  </p>
                  <div className="space-y-2">
                    {matchedSamples.map((sample) => (
                      <button
                        key={sample.id}
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectCollectionItem(sample);
                        }}
                        className="w-full flex items-center gap-3.5 p-2.5 rounded-xl hover:bg-[#FAF6EF] text-left transition-colors cursor-pointer"
                      >
                        <div className="w-12 h-12 rounded-lg overflow-hidden bg-[#F3E9DF] shrink-0">
                          <BrandImage
                            src={sample.image}
                            alt={sample.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-serif text-base text-[#542E20] truncate">
                            {sample.name}
                          </p>
                          <p className="text-xs text-[#77734F] truncate">
                            {sample.category} · Sample Concept
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchedCategories.length === 0 && matchedSamples.length === 0 && (
                <div className="py-8 text-center">
                  <p className="font-serif text-lg text-[#542E20]">
                    Looking for something bespoke?
                  </p>
                  <p className="mt-1 text-sm text-[#542E20]/70">
                    Share your idea in our Custom Gift Builder and we will craft it for you.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigateToSection('#custom-gift');
                    }}
                    className="mt-4 px-5 py-2.5 rounded-lg bg-[#542E20] text-[#FFFDF8] text-xs font-medium cursor-pointer"
                  >
                    Create Your Custom Gift
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

/* 3. WhatsApp Quick Contact Modal */
interface WhatsAppQuickModalProps {
  open: boolean;
  onClose: () => void;
  onGoToCustomForm: () => void;
}

export const WhatsAppQuickModal: React.FC<WhatsAppQuickModalProps> = ({
  open,
  onClose,
  onGoToCustomForm,
}) => {
  const [message, setMessage] = useState(
    'Hello Loomis Hampers! I would love to enquire about a personalized gift hamper / bouquet.'
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#382117]/50 backdrop-blur-xs"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="wa-modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-md rounded-2xl bg-[#FFFDF8] border border-[#C6A66A]/45 p-6 sm:p-7 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#C6A66A]/25">
              <div>
                <p className="text-[11px] uppercase tracking-[0.15em] text-[#77734F] font-medium">
                  Personal Gifting Concierge
                </p>
                <h3 id="wa-modal-title" className="font-serif text-2xl text-[#542E20] mt-1">
                  Enquire via WhatsApp
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close WhatsApp enquiry"
                className="w-9 h-9 rounded-lg flex items-center justify-center text-[#542E20]/70 hover:bg-[#F3E9DF] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="quick-wa-msg"
                  className="block text-xs uppercase tracking-wider text-[#542E20]/75 mb-2"
                >
                  Your Message
                </label>
                <textarea
                  id="quick-wa-msg"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-lg border border-[#C6A66A]/45 bg-[#FAF6EF] px-3.5 py-2.5 text-sm text-[#542E20] focus:border-[#542E20] focus:outline-none resize-none"
                />
              </div>

              <div className="flex gap-2.5">
                <a
                  href={buildWhatsAppUrl(message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-4 rounded-lg bg-[#542E20] text-[#FFFDF8] text-sm font-medium flex items-center justify-center gap-2 hover:bg-[#382117] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#D6A09B]" />
                  <span>Open WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="py-3 px-4 rounded-lg border border-[#C6A66A]/60 bg-[#FAF6EF] text-[#542E20] text-sm font-medium flex items-center justify-center gap-1.5 hover:bg-[#F3E9DF] transition-colors cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4 text-[#77734F]" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="pt-3 border-t border-[#C6A66A]/20 flex items-center justify-between text-xs text-[#542E20]/75">
                <span>Want to specify occasion &amp; colors?</span>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onGoToCustomForm();
                  }}
                  className="font-medium text-[#542E20] underline decoration-[#C6A66A] underline-offset-4 hover:text-[#BD837D] cursor-pointer"
                >
                  Use Custom Builder
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

/* 4. Gallery Lightbox Modal */
interface GalleryLightboxModalProps {
  post: GalleryPost | null;
  onClose: () => void;
}

export const GalleryLightboxModal: React.FC<GalleryLightboxModalProps> = ({ post, onClose }) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (post) window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [post, onClose]);

  return (
    <AnimatePresence>
      {post && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#382117]/65 backdrop-blur-xs"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={post.title}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-xl rounded-2xl bg-[#FFFDF8] border border-[#C6A66A]/45 overflow-hidden shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-[#FFFDF8]/90 border border-[#C6A66A]/40 flex items-center justify-center text-[#542E20] hover:bg-[#F3E9DF] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="aspect-square bg-[#F3E9DF]">
              <BrandImage
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.15em] text-[#77734F]">
                  {post.category} · Studio Preview
                </p>
                <h3 className="font-serif text-xl text-[#542E20] mt-1">{post.title}</h3>
                <p className="mt-1 text-sm text-[#542E20]/75">{post.caption}</p>
              </div>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#542E20] text-[#FFFDF8] text-xs font-medium whitespace-nowrap shrink-0 hover:bg-[#382117] transition-colors self-start sm:self-center"
              >
                <Instagram className="w-3.5 h-3.5 text-[#D6A09B]" />
                <span>@loomis_hampers</span>
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

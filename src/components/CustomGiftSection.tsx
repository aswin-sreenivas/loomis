import React, { useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle, RotateCcw } from 'lucide-react';
import {
  CustomGiftEnquiry,
  buildWhatsAppUrl,
  formatCustomGiftEnquiryMessage,
} from '../utils/whatsapp';

const OCCASIONS = [
  'Birthday',
  'Anniversary',
  'Wedding / Engagement',
  'Baby Shower',
  'Congratulations',
  'Thank You',
  'Festive Celebration',
  'Just Because',
];

const BUDGET_TIERS = [
  'Modest & Thoughtful (Petite Keepsake)',
  'Signature Celebration (Mid-Range)',
  'Grand Luxury Bespoke',
  'Flexible — Suggest Options',
];

const GIFT_TYPES = [
  'Customized Gift Hamper',
  'Flower Bouquet',
  'Chocolate Bouquet',
  'Mixed Bouquet & Hamper',
  'Luxury Gift Wrapping Only',
];

const COLOR_PALETTES = [
  { label: 'Blush Pink & Ivory', swatch: '#D6A09B' },
  { label: 'Champagne Gold & Cream', swatch: '#C6A66A' },
  { label: 'Dusty Rose & Chocolate', swatch: '#BD837D' },
  { label: 'Muted Olive & Warm Sand', swatch: '#77734F' },
  { label: 'Soft Pastel Mix', swatch: '#E7C8C2' },
  { label: 'Custom Color Request', swatch: '#542E20' },
];

export const CustomGiftSection: React.FC = () => {
  const [form, setForm] = useState<CustomGiftEnquiry>({
    occasion: 'Birthday',
    recipientName: '',
    budgetRange: BUDGET_TIERS[1],
    giftType: GIFT_TYPES[0],
    preferredColors: COLOR_PALETTES[0].label,
    customMessage: '',
    additionalRequirements: '',
  });

  const [generatedMessage, setGeneratedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formatted = formatCustomGiftEnquiryMessage(form);
    setGeneratedMessage(formatted);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!generatedMessage) return;
    try {
      await navigator.clipboard.writeText(generatedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setGeneratedMessage(null);
    setCopied(false);
  };

  return (
    <section
      id="custom-gift"
      className="bg-[#F3E9DF] py-20 lg:py-28 border-y border-[#C6A66A]/25"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Editorial Guidance */}
          <div className="lg:col-span-5">
            <p className="text-xs uppercase tracking-[0.18em] text-[#77734F] font-medium mb-3">
              Bespoke Gifting Studio
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.15] text-[#542E20] font-normal">
              Your Gift. Your Story. Your Way.
            </h2>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#542E20]/85">
              Have something special in mind? Let us bring your gifting ideas to life with a
              personalized creation made just for your loved ones.
            </p>

            <div className="mt-10 space-y-6 pt-8 border-t border-[#C6A66A]/35">
              <div>
                <h3 className="font-serif text-lg text-[#542E20]">Tailored to Their Personality</h3>
                <p className="mt-1 text-sm text-[#542E20]/75 leading-relaxed">
                  Share favorite treats, meaningful colors, or keepsake ideas and we will compose a balanced hamper around them.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-lg text-[#542E20]">Handwritten Card &amp; Styling</h3>
                <p className="mt-1 text-sm text-[#542E20]/75 leading-relaxed">
                  Every custom gift includes ribbon coordination, floral finishing touches, and your custom card message.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-lg text-[#542E20]">Direct Personal Consultation</h3>
                <p className="mt-1 text-sm text-[#542E20]/75 leading-relaxed">
                  Submitting your brief creates a ready-to-send WhatsApp enquiry so we can confirm details and pricing directly with you.
                </p>
              </div>
            </div>
          </div>

          {/* Right Interactive Form / Generated WhatsApp Summary */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-[#FFFDF8] border border-[#C6A66A]/40 p-6 sm:p-8 lg:p-10 shadow-[0_20px_50px_-20px_rgba(84,46,32,0.12)]">
              {!generatedMessage ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Occasion & Recipient Name */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="occasion"
                        className="block text-xs font-medium uppercase tracking-wider text-[#542E20]/80 mb-2"
                      >
                        Occasion
                      </label>
                      <select
                        id="occasion"
                        value={form.occasion}
                        onChange={(e) => setForm({ ...form, occasion: e.target.value })}
                        className="w-full rounded-lg border border-[#C6A66A]/45 bg-[#FAF6EF] px-3.5 py-2.5 text-sm text-[#542E20] focus:border-[#542E20] focus:outline-none"
                      >
                        {OCCASIONS.map((occ) => (
                          <option key={occ} value={occ}>
                            {occ}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="recipientName"
                        className="block text-xs font-medium uppercase tracking-wider text-[#542E20]/80 mb-2"
                      >
                        Recipient Name
                      </label>
                      <input
                        id="recipientName"
                        type="text"
                        placeholder="e.g., Ananya, Mom & Dad"
                        value={form.recipientName}
                        onChange={(e) => setForm({ ...form, recipientName: e.target.value })}
                        className="w-full rounded-lg border border-[#C6A66A]/45 bg-[#FAF6EF] px-3.5 py-2.5 text-sm text-[#542E20] placeholder:text-[#542E20]/40 focus:border-[#542E20] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Gift Type & Budget Range */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="giftType"
                        className="block text-xs font-medium uppercase tracking-wider text-[#542E20]/80 mb-2"
                      >
                        Preferred Gift Type
                      </label>
                      <select
                        id="giftType"
                        value={form.giftType}
                        onChange={(e) => setForm({ ...form, giftType: e.target.value })}
                        className="w-full rounded-lg border border-[#C6A66A]/45 bg-[#FAF6EF] px-3.5 py-2.5 text-sm text-[#542E20] focus:border-[#542E20] focus:outline-none"
                      >
                        {GIFT_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="budgetRange"
                        className="block text-xs font-medium uppercase tracking-wider text-[#542E20]/80 mb-2"
                      >
                        Budget Range
                      </label>
                      <select
                        id="budgetRange"
                        value={form.budgetRange}
                        onChange={(e) => setForm({ ...form, budgetRange: e.target.value })}
                        className="w-full rounded-lg border border-[#C6A66A]/45 bg-[#FAF6EF] px-3.5 py-2.5 text-sm text-[#542E20] focus:border-[#542E20] focus:outline-none"
                      >
                        {BUDGET_TIERS.map((tier) => (
                          <option key={tier} value={tier}>
                            {tier}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Preferred Colors Swatch Selector */}
                  <div>
                    <span className="block text-xs font-medium uppercase tracking-wider text-[#542E20]/80 mb-2.5">
                      Preferred Color Palette
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {COLOR_PALETTES.map((palette) => {
                        const selected = form.preferredColors === palette.label;
                        return (
                          <button
                            key={palette.label}
                            type="button"
                            onClick={() => setForm({ ...form, preferredColors: palette.label })}
                            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg border text-left text-xs sm:text-sm transition-colors cursor-pointer ${
                              selected
                                ? 'border-[#542E20] bg-[#F3E9DF] text-[#382117] font-medium'
                                : 'border-[#C6A66A]/35 bg-[#FAF6EF] text-[#542E20]/80 hover:bg-[#F3E9DF]/60'
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className="w-4 h-4 rounded-full border border-[#542E20]/20 shrink-0"
                              style={{ backgroundColor: palette.swatch }}
                            />
                            <span className="truncate">{palette.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Custom Message */}
                  <div>
                    <label
                      htmlFor="customMessage"
                      className="block text-xs font-medium uppercase tracking-wider text-[#542E20]/80 mb-2"
                    >
                      Custom Card Message
                    </label>
                    <textarea
                      id="customMessage"
                      rows={2}
                      placeholder="Write the message you would like us to pen on the gift tag or card..."
                      value={form.customMessage}
                      onChange={(e) => setForm({ ...form, customMessage: e.target.value })}
                      className="w-full rounded-lg border border-[#C6A66A]/45 bg-[#FAF6EF] px-3.5 py-2.5 text-sm text-[#542E20] placeholder:text-[#542E20]/40 focus:border-[#542E20] focus:outline-none resize-none"
                    />
                  </div>

                  {/* Additional Requirements */}
                  <div>
                    <label
                      htmlFor="additionalRequirements"
                      className="block text-xs font-medium uppercase tracking-wider text-[#542E20]/80 mb-2"
                    >
                      Additional Requirements
                    </label>
                    <textarea
                      id="additionalRequirements"
                      rows={2}
                      placeholder="Favorite chocolates, preferred delivery date, dietary preferences, or theme notes..."
                      value={form.additionalRequirements}
                      onChange={(e) =>
                        setForm({ ...form, additionalRequirements: e.target.value })
                      }
                      className="w-full rounded-lg border border-[#C6A66A]/45 bg-[#FAF6EF] px-3.5 py-2.5 text-sm text-[#542E20] placeholder:text-[#542E20]/40 focus:border-[#542E20] focus:outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 rounded-lg bg-[#542E20] text-[#FFFDF8] text-sm font-medium tracking-wide hover:bg-[#382117] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 text-[#D6A09B]" />
                    <span>Create My Custom Gift</span>
                  </button>
                </form>
              ) : (
                /* Generated WhatsApp Enquiry Card */
                <div className="space-y-6">
                  <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#C6A66A]/30">
                    <div>
                      <p className="text-xs uppercase tracking-[0.15em] text-[#77734F] font-medium">
                        Enquiry Ready
                      </p>
                      <h3 className="font-serif text-2xl text-[#542E20] mt-1">
                        Your Personalized Gift Brief
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#542E20]/80 hover:text-[#382117] px-3 py-1.5 rounded-lg border border-[#C6A66A]/40 hover:bg-[#F3E9DF] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Edit Brief</span>
                    </button>
                  </div>

                  <div className="rounded-xl bg-[#FAF6EF] border border-[#C6A66A]/35 p-5">
                    <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#542E20]">
                      {generatedMessage}
                    </pre>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={buildWhatsAppUrl(generatedMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-3.5 px-5 rounded-lg bg-[#542E20] text-[#FFFDF8] text-sm font-medium flex items-center justify-center gap-2 hover:bg-[#382117] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-[#D6A09B]" />
                      <span>Send via WhatsApp</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-75" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="sm:w-auto py-3.5 px-5 rounded-lg border border-[#C6A66A] bg-[#FFFDF8] text-[#542E20] text-sm font-medium flex items-center justify-center gap-2 hover:bg-[#F3E9DF] transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-[#77734F]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 text-[#BD837D]" />
                          <span>Copy Enquiry</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

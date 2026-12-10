export interface CategoryItem {
  id: string;
  title: string;
  description: string;
  image: string;
  filterKey: CollectionFilter;
  anchorTarget: string;
}

export type CollectionFilter =
  | 'All'
  | 'Birthday Hampers'
  | 'Anniversary Hampers'
  | 'Surprise Boxes'
  | 'Luxury Gift Hampers'
  | 'Floral Bouquets'
  | 'Chocolate Bouquets';

export interface CollectionSample {
  id: string;
  name: string;
  category: Exclude<CollectionFilter, 'All'>;
  shortDescription: string;
  fullDescription: string;
  sampleContents: string[];
  personalizationOptions: string[];
  image: string;
  priceDisplay: string;
  isSample: true;
}

export interface BouquetShowcaseItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
  filterKey: CollectionFilter;
}

export interface WrappingElement {
  id: string;
  title: string;
  detail: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface GalleryPost {
  id: string;
  title: string;
  caption: string;
  category: string;
  image: string;
}

export const IMAGES = {
  heroHamper: '/src/assets/images/hero_luxury_hamper_1795268670460.jpg',
  editorialStory: '/src/assets/images/editorial_gifting_story_1795268670004.jpg',
  flowerBouquet: '/src/assets/images/category_flower_bouquet_1795268670703.jpg',
  chocolateBouquet: '/src/assets/images/category_chocolate_bouquet_1795268670413.jpg',
  giftWrapping: '/src/assets/images/category_gift_wrapping_1795268670036.jpg',
  surpriseHamper: '/src/assets/images/category_surprise_hamper_1795268670547.jpg',
  mixedBouquet: '/src/assets/images/bouquet_mixed_arrangement_1795268670241.jpg',
  wrappingCraft: '/src/assets/images/wrapping_craft_detail_1795268670925.jpg',
} as const;

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'gift-hampers',
    title: 'Gift Hampers',
    description: 'Hand-woven baskets and rigid keepsake boxes curated around your recipient’s favorite moments.',
    image: IMAGES.heroHamper,
    filterKey: 'Luxury Gift Hampers',
    anchorTarget: '#collections',
  },
  {
    id: 'flower-bouquets',
    title: 'Flower Bouquets',
    description: 'Soft garden blooms layered in textured ivory wrapping and tied with flowing satin ribbons.',
    image: IMAGES.flowerBouquet,
    filterKey: 'Floral Bouquets',
    anchorTarget: '#collections',
  },
  {
    id: 'chocolate-bouquets',
    title: 'Chocolate Bouquets',
    description: 'Artisan chocolates and truffles styled into celebratory arrangements with delicate floral accents.',
    image: IMAGES.chocolateBouquet,
    filterKey: 'Chocolate Bouquets',
    anchorTarget: '#collections',
  },
  {
    id: 'gift-wrapping',
    title: 'Gift Wrapping',
    description: 'Signature paper folds, satin ribbons, dried florals, and hand-lettered tags for your own gifts.',
    image: IMAGES.giftWrapping,
    filterKey: 'All',
    anchorTarget: '#gift-wrapping',
  },
  {
    id: 'personalized-gifts',
    title: 'Personalized Gifts',
    description: 'Bespoke keepsakes, custom color palettes, and heartfelt card notes tailored to one person.',
    image: IMAGES.editorialStory,
    filterKey: 'Surprise Boxes',
    anchorTarget: '#custom-gift',
  },
  {
    id: 'special-occasions',
    title: 'Special Occasion Gifts',
    description: 'Thoughtful birthday, anniversary, bridal, and milestone surprises crafted with care.',
    image: IMAGES.surpriseHamper,
    filterKey: 'Anniversary Hampers',
    anchorTarget: '#collections',
  },
];

export const COLLECTION_FILTERS: CollectionFilter[] = [
  'All',
  'Birthday Hampers',
  'Anniversary Hampers',
  'Surprise Boxes',
  'Luxury Gift Hampers',
  'Floral Bouquets',
  'Chocolate Bouquets',
];

export const FEATURED_COLLECTIONS: CollectionSample[] = [
  {
    id: 'sample-blush-garden-hamper',
    name: 'The Blush Garden Keepsake Hamper',
    category: 'Luxury Gift Hampers',
    shortDescription: 'Woven hamper concept pairing fresh garden roses, wrapped keepsakes, and gourmet treats.',
    fullDescription:
      'A signature sample concept illustrating how Loomis Hampers balances fresh blooms, individually wrapped gift boxes, and artisanal indulgences inside a reusable woven hamper.',
    sampleContents: [
      'Woven rattan presentation basket with leather-style straps',
      'Fresh blush floral arrangement with eucalyptus foliage',
      'Individually ribbon-tied gift boxes customized to your theme',
      'Curated confectioneries & handwritten keepsake card',
    ],
    personalizationOptions: [
      'Blush Pink, Dusty Rose, or Champagne Gold ribbon palette',
      'Custom calligraphy gift tag with recipient name',
      'Flexible item curation based on your chosen budget',
    ],
    image: IMAGES.heroHamper,
    priceDisplay: 'Sample Concept · Quoted on Enquiry',
    isSample: true,
  },
  {
    id: 'sample-celebration-box',
    name: 'Ivory & Rose Milestone Box',
    category: 'Anniversary Hampers',
    shortDescription: 'Rigid linen-textured box concept with floral posy, candle, chocolates, and greeting card.',
    fullDescription:
      'An intimate celebration sample designed for anniversaries and milestone moments. Every element sits nestled in soft cream tissue inside a blush-lined rigid box.',
    sampleContents: [
      'Structured keepsake box with blush interior',
      'Miniature floral posy in a satin-tied vessel',
      'Scented amber glass candle & artisan truffle box',
      'Personalized milestone note card',
    ],
    personalizationOptions: [
      'Custom box lid lettering or monogrammed gift tag',
      'Choice of candle scent & chocolate assortment',
      'Tailored color scheme to match the occasion',
    ],
    image: IMAGES.surpriseHamper,
    priceDisplay: 'Sample Concept · Quoted on Enquiry',
    isSample: true,
  },
  {
    id: 'sample-peony-rose-bouquet',
    name: 'Blush Rose & Peony Editorial Bouquet',
    category: 'Floral Bouquets',
    shortDescription: 'Layered Korean-style ivory paper wrap with dusty rose satin ribbon and soft blooms.',
    fullDescription:
      'A timeless floral sample highlighting lush blush roses, creamy peonies, and muted olive eucalyptus folded into multi-layer matte cream paper.',
    sampleContents: [
      'Seasonal blush garden roses & ivory peonies',
      'Muted olive eucalyptus & delicate filler blooms',
      'Textured cream floral paper layers',
      'Trailing dusty-rose satin ribbon bow',
    ],
    personalizationOptions: [
      'Choice of flower color palette (Blush, Ivory, Peach, or Pastel)',
      'Custom handwritten enclosure card',
      'Optional matching mini gift box pairing',
    ],
    image: IMAGES.flowerBouquet,
    priceDisplay: 'Sample Concept · Quoted on Enquiry',
    isSample: true,
  },
  {
    id: 'sample-golden-truffle-bouquet',
    name: 'Golden Truffle & Rose Bouquet',
    category: 'Chocolate Bouquets',
    shortDescription: 'Celebratory arrangement blending gourmet chocolate bars, gold truffles, and silk roses.',
    fullDescription:
      'Designed for sweet-toothed celebrations, this sample chocolate bouquet pairs favorite chocolate bars and foil-wrapped truffles with delicate blush roses and baby’s breath.',
    sampleContents: [
      'Assorted gourmet chocolate bars & golden foil truffles',
      'Blush pink roses & airy white baby’s breath',
      'Champagne-gold & warm cream layered wrap',
      'Chocolate brown satin ribbon finish',
    ],
    personalizationOptions: [
      'Selection of recipient’s favorite chocolate brands or dark/milk mix',
      'Custom occasion topper or name tag',
      'Fresh or faux floral accents',
    ],
    image: IMAGES.chocolateBouquet,
    priceDisplay: 'Sample Concept · Quoted on Enquiry',
    isSample: true,
  },
  {
    id: 'sample-birthday-surprise-suite',
    name: 'The Curated Birthday Surprise Box',
    category: 'Birthday Hampers',
    shortDescription: 'Thoughtful birthday curation finished with wax seals, dried florals, and satin ribbons.',
    fullDescription:
      'A celebratory birthday sample concept crafted around personal touches—from favorite snacks and self-care keepsakes to a custom wax-sealed birthday letter.',
    sampleContents: [
      'Keepsake gift box lined with crisp cream tissue',
      'Personalized birthday stationery with gold wax seal',
      'Dried floral mini bundle & satin ribbon detailing',
      'Custom-picked birthday gifts tailored to your brief',
    ],
    personalizationOptions: [
      'Recipient’s name embossed or hand-lettered on the tag',
      'Choice of themed treats, accessories, or keepsakes',
      'Matching birthday balloon or mini bouquet add-on',
    ],
    image: IMAGES.editorialStory,
    priceDisplay: 'Sample Concept · Quoted on Enquiry',
    isSample: true,
  },
  {
    id: 'sample-mixed-surprise-bouquet',
    name: 'Velvet Ribbon Mixed Gift Bouquet',
    category: 'Surprise Boxes',
    shortDescription: 'A romantic blend of fresh blush blooms, golden chocolates, and textured linen paper.',
    fullDescription:
      'Part bouquet, part surprise gift—this sample combines creamy spray roses, blush blooms, and golden-wrapped chocolates in soft linen wrapping.',
    sampleContents: [
      'Blush & ivory spray roses with olive foliage',
      'Gold-foil chocolates integrated seamlessly among blooms',
      'Natural cream linen-style wrap',
      'Long velvet dusty-rose ribbon tails',
    ],
    personalizationOptions: [
      'Adjustable ratio of fresh flowers to chocolates',
      'Custom message tag tucked inside the wrap',
      'Ideal for birthdays, proposals, or thank-you gestures',
    ],
    image: IMAGES.mixedBouquet,
    priceDisplay: 'Sample Concept · Quoted on Enquiry',
    isSample: true,
  },
];

export const BOUQUET_STYLES: BouquetShowcaseItem[] = [
  {
    id: 'bouquet-flower',
    title: 'Flower Bouquets',
    subtitle: 'Fresh Seasonal Blooms',
    description:
      'Soft blush roses, ivory peonies, and delicate foliage sculpted into airy bouquets wrapped in signature cream paper.',
    highlights: ['Hand-tied floral styling', 'Korean & linen paper folds', 'Satin ribbon finish'],
    image: IMAGES.flowerBouquet,
    filterKey: 'Floral Bouquets',
  },
  {
    id: 'bouquet-chocolate',
    title: 'Chocolate Bouquets',
    subtitle: 'Sweet Indulgences',
    description:
      'Rich truffles and gourmet bars arranged with floral artistry so every bite feels like a celebration.',
    highlights: ['Custom chocolate selection', 'Gold & champagne accents', 'Long-lasting keepsake blooms'],
    image: IMAGES.chocolateBouquet,
    filterKey: 'Chocolate Bouquets',
  },
  {
    id: 'bouquet-mixed',
    title: 'Mixed & Personalized Bouquets',
    subtitle: 'Bespoke Arrangements',
    description:
      'The best of both worlds—fresh flowers paired with chocolates, small keepsakes, and custom color harmonies.',
    highlights: ['Flowers + chocolates combined', 'Custom color palette', 'Handwritten greeting tag'],
    image: IMAGES.mixedBouquet,
    filterKey: 'Surprise Boxes',
  },
];

export const WRAPPING_ELEMENTS: WrappingElement[] = [
  {
    id: 'wrap-paper',
    title: 'Textured Wrapping Papers',
    detail: 'Cotton-feel ivory sheets, matte blush papers, and natural linen-finish wraps chosen for tactile elegance.',
  },
  {
    id: 'wrap-ribbons',
    title: 'Silk & Satin Ribbons',
    detail: 'Double-faced satin and velvet ribbons in dusty rose, blush pink, champagne gold, and chocolate brown.',
  },
  {
    id: 'wrap-boxes',
    title: 'Keepsake Boxes & Baskets',
    detail: 'Rigid magnetic boxes and hand-woven hampers designed to be treasured long after the celebration.',
  },
  {
    id: 'wrap-florals',
    title: 'Botanical & Wax Accents',
    detail: 'Pressed baby’s breath, dried lavender, eucalyptus sprigs, and champagne-gold wax seals for heirloom charm.',
  },
  {
    id: 'wrap-tags',
    title: 'Personalized Gift Tags',
    detail: 'Gold-rimmed ivory cards lettered with your recipient’s name and your heartfelt personal note.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Choose Your Gift',
    description:
      'Browse our signature hamper, bouquet, and wrapping styles—or start from scratch with an idea of your own.',
  },
  {
    number: '02',
    title: 'Personalize It',
    description:
      'Share the occasion, recipient’s name, preferred color palette, treats, and your heartfelt message.',
  },
  {
    number: '03',
    title: 'We Prepare It With Love',
    description:
      'Every ribbon is tied by hand, every floral stem is placed with care, and every box is thoughtfully styled.',
  },
  {
    number: '04',
    title: 'Make Someone’s Day',
    description:
      'Present a one-of-a-kind unboxing moment that feels deeply personal, refined, and unforgettable.',
  },
];

export const GALLERY_POSTS: GalleryPost[] = [
  {
    id: 'gal-1',
    title: 'The Blush Garden Hamper',
    caption: 'Hand-woven basket styled with blush garden roses and satin-wrapped keepsake boxes.',
    category: 'Gift Hampers',
    image: IMAGES.heroHamper,
  },
  {
    id: 'gal-2',
    title: 'Ribbons & Wax Seals',
    caption: 'Inside the wrapping studio—embossed ivory tags, dried blooms, and champagne-gold wax stamps.',
    category: 'Gift Wrapping',
    image: IMAGES.editorialStory,
  },
  {
    id: 'gal-3',
    title: 'Layered Ivory Florals',
    caption: 'Soft garden roses and peonies nestled inside textured cream paper with dusty rose silk.',
    category: 'Flower Bouquets',
    image: IMAGES.flowerBouquet,
  },
  {
    id: 'gal-4',
    title: 'Golden Truffle Bouquet',
    caption: 'Artisan dark chocolates and gold-wrapped truffles paired with delicate blush blooms.',
    category: 'Chocolate Bouquets',
    image: IMAGES.chocolateBouquet,
  },
  {
    id: 'gal-5',
    title: 'Stacked Keepsake Boxes',
    caption: 'Textured ivory boxes finished with blush satin bows, dried florals, and gold-edged tags.',
    category: 'Gift Wrapping',
    image: IMAGES.giftWrapping,
  },
  {
    id: 'gal-6',
    title: 'Mixed Floral & Chocolate',
    caption: 'Velvet dusty-rose ribbons trailing beneath a bespoke mixed flower and chocolate arrangement.',
    category: 'Personalized Bouquets',
    image: IMAGES.mixedBouquet,
  },
];

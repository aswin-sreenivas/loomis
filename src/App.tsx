/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { CategoryItem, CollectionFilter, CollectionSample, GalleryPost } from './data/catalog';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BrandStory } from './components/BrandStory';
import { CategoryGrid } from './components/CategoryGrid';
import { FeaturedCollections } from './components/FeaturedCollections';
import { CustomGiftSection } from './components/CustomGiftSection';
import { BouquetsAndWrapping } from './components/BouquetsAndWrapping';
import { HowItWorksAndGallery } from './components/HowItWorksAndGallery';
import { Footer } from './components/Footer';
import {
  GalleryLightboxModal,
  ProductDetailModal,
  SearchModal,
  WhatsAppQuickModal,
} from './components/Modals';

export default function App() {
  const [activeFilter, setActiveFilter] = useState<CollectionFilter>('All');
  const [selectedSample, setSelectedSample] = useState<CollectionSample | null>(null);
  const [selectedGalleryPost, setSelectedGalleryPost] = useState<GalleryPost | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [whatsAppOpen, setWhatsAppOpen] = useState(false);

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectCategory = (category: CategoryItem) => {
    if (category.anchorTarget === '#collections') {
      setActiveFilter(category.filterKey);
    }
    scrollToSection(category.anchorTarget);
  };

  const handleExploreBouquetFilter = (filter: CollectionFilter) => {
    setActiveFilter(filter);
    scrollToSection('#collections');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EF] text-[#542E20]">
      <Navbar
        onOpenSearch={() => setSearchOpen(true)}
        onOpenWhatsApp={() => setWhatsAppOpen(true)}
      />

      <main className="flex-1">
        <Hero
          onExploreClick={() => scrollToSection('#collections')}
          onCustomGiftClick={() => scrollToSection('#custom-gift')}
        />

        <BrandStory />

        <CategoryGrid onSelectCategory={handleSelectCategory} />

        <FeaturedCollections
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          onViewDetails={(item) => setSelectedSample(item)}
        />

        <CustomGiftSection />

        <BouquetsAndWrapping
          onExploreBouquetFilter={handleExploreBouquetFilter}
          onEnquireWrapping={() => scrollToSection('#custom-gift')}
        />

        <HowItWorksAndGallery
          onSelectGalleryPost={(post) => setSelectedGalleryPost(post)}
        />
      </main>

      <Footer onOpenWhatsApp={() => setWhatsAppOpen(true)} />

      {/* Interactive Modals */}
      <ProductDetailModal
        item={selectedSample}
        onClose={() => setSelectedSample(null)}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectCollectionItem={(item) => setSelectedSample(item)}
        onNavigateToSection={scrollToSection}
      />

      <WhatsAppQuickModal
        open={whatsAppOpen}
        onClose={() => setWhatsAppOpen(false)}
        onGoToCustomForm={() => scrollToSection('#custom-gift')}
      />

      <GalleryLightboxModal
        post={selectedGalleryPost}
        onClose={() => setSelectedGalleryPost(null)}
      />
    </div>
  );
}

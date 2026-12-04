import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useJewellery } from '../../context/JewelleryContext';

const CIRCULAR_CATEGORIES = [
  {
    id: 'jhumka',
    name: 'Jhumkas & Earrings',
    displayName: 'JHUMKA',
    subtitle: 'Explore Collection',
    image: '/images/categories/cat-jhumka.jpg',
    fallbackImage: '/images/hero/03_earrings_focus.png',
    categoryId: 'earrings'
  },
  {
    id: 'necklace',
    name: 'Royal Necklaces',
    displayName: 'NECKLACE',
    subtitle: 'Explore Collection',
    image: '/images/categories/cat-necklace.jpg',
    fallbackImage: '/images/hero/04_necklace_focus.png',
    categoryId: 'necklaces'
  },
  {
    id: 'bangles',
    name: 'Bangles & Kadas',
    displayName: 'BANGLES & KADAS',
    subtitle: 'Explore Collection',
    image: '/images/categories/cat-bangles.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1611591475870-b184f475fdf9?q=80&w=800&auto=format&fit=crop',
    categoryId: 'bangles'
  },
  {
    id: 'solitaires',
    name: 'Solitaires & Rings',
    displayName: 'RINGS & SOLITAIRES',
    subtitle: 'Explore Collection',
    image: '/images/categories/cat-rings.jpg',
    fallbackImage: '/images/hero/01_ring_focus.png',
    categoryId: 'solitaires'
  },
  {
    id: 'bridal',
    name: 'Bridal Trousseau',
    displayName: 'BRIDAL SETS',
    subtitle: 'Explore Collection',
    image: '/images/categories/cat-bridal.jpg',
    fallbackImage: '/images/hero/05_traditional_saree_full_jewellery.png',
    categoryId: 'bridal'
  },
  {
    id: 'mangalsutra',
    name: 'Sacred Mangalsutra',
    displayName: 'MANGALSUTRA',
    subtitle: 'Explore Collection',
    image: '/images/categories/cat-mangalsutra.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop',
    categoryId: 'necklaces'
  },
  {
    id: 'nath',
    name: 'Royal Bridal Naths',
    displayName: 'NATHS & PINS',
    subtitle: 'Explore Collection',
    image: '/images/categories/cat-nath.jpg',
    fallbackImage: '/images/hero/02_nose_pin_focus.png',
    categoryId: 'bridal'
  },
  {
    id: 'silver',
    name: '999 Pure Silver',
    displayName: 'FINE SILVER & COINS',
    subtitle: 'Explore Collection',
    image: '/images/categories/cat-silver.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop',
    categoryId: 'silver'
  }
];

export const CircularCategoriesSection = () => {
  const { setActiveCategoryFilter } = useJewellery();

  const handleCategorySelect = (categoryId) => {
    if (categoryId) {
      setActiveCategoryFilter(categoryId);
    }
    const el = document.getElementById('catalogue');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="circular-categories" 
      className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-luxury-black via-[#111014] to-luxury-black border-y border-luxury-gold-muted/20 relative overflow-hidden select-none"
    >
      {/* Background subtle radial illumination */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-luxury-gold-champagne/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        
        {/* Section Header with Royal Flourish */}
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <div className="flex items-center justify-center gap-3 text-luxury-gold-champagne/80 mb-2.5">
            <div className="w-10 sm:w-16 h-[1px] bg-gradient-to-r from-transparent via-luxury-gold-champagne/60 to-luxury-gold-champagne" />
            <span className="text-sm select-none leading-none text-luxury-gold-champagne">❦</span>
            <div className="w-10 sm:w-16 h-[1px] bg-gradient-to-l from-transparent via-luxury-gold-champagne/60 to-luxury-gold-champagne" />
          </div>

          <p className="font-serif italic text-xl sm:text-2xl text-luxury-gold-champagne mb-1">
            Curated Jewellery Maisons
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-luxury-ivory tracking-tight">
            Explore By Category
          </h2>

          <p className="text-xs sm:text-sm text-luxury-ivory-muted/80 font-sans mt-2.5 max-w-lg mx-auto">
            Discover timeless Indian artistry across 8 specialized domains, handcrafted in 22K hallmark gold & certified natural diamonds.
          </p>
        </div>

        {/* 8 Circular Category Items Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-6 sm:gap-8 lg:gap-6 justify-items-center">
          {CIRCULAR_CATEGORIES.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              onClick={() => handleCategorySelect(item.categoryId)}
              className="group flex flex-col items-center cursor-pointer text-center w-full max-w-[170px]"
            >
              {/* Outer Golden Concentric Ring with Droplet Ornament */}
              <div className="relative p-2 rounded-full border border-luxury-gold-champagne/50 group-hover:border-luxury-gold-champagne transition-all duration-400 group-hover:shadow-[0_0_25px_rgba(229,196,131,0.25)]">
                
                {/* Inner Image Circular Capsule */}
                <div className="w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 lg:w-32 lg:h-32 xl:w-36 xl:h-36 rounded-full overflow-hidden border border-luxury-gold-champagne/40 bg-gradient-to-b from-[#38101e] to-[#1c080f] relative shadow-lg">
                  <img
                    src={item.image}
                    alt={item.name}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = item.fallbackImage;
                    }}
                    className="w-full h-full object-cover filter contrast-[1.08] brightness-100 group-hover:scale-110 transition-transform duration-600 ease-out"
                    loading="lazy"
                  />

                  {/* Gentle warm vignette overlay */}
                  <div className="absolute inset-0 bg-radial-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                </div>

                {/* Bottom Teardrop Ornament (Matching user reference) */}
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 flex items-center justify-center text-luxury-gold-champagne transition-transform duration-300 group-hover:scale-125">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5 drop-shadow-[0_1px_4px_rgba(229,196,131,0.7)]">
                    <path d="M12 2L14 8.5L20 10.5L15 14.5L16.5 21L12 17.5L7.5 21L9 14.5L4 10.5L10 8.5L12 2Z" />
                  </svg>
                </div>
              </div>

              {/* Title Typography (Clean Uppercase Serif) */}
              <h3 className="font-serif text-xs sm:text-sm font-bold tracking-[0.16em] uppercase text-luxury-ivory group-hover:text-luxury-gold-champagne transition-colors mt-5 mb-1">
                {item.displayName}
              </h3>

              {/* Subtle Call to Action Link */}
              <div className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] text-luxury-ivory-muted/70 group-hover:text-luxury-gold-champagne transition-colors font-sans tracking-wide">
                <span>Explore Collection</span>
                <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1" />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

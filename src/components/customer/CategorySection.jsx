import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Gem } from 'lucide-react';
import { useJewellery } from '../../context/JewelleryContext';

const MAISON_CATEGORIES = [
  {
    id: 'bridal',
    name: 'Bridal &\nPolki Sets',
    singleLineName: 'Bridal & Polki Sets',
    itemCount: 28,
    image: '/images/categories/cat-bridal.jpg',
    fallback: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'necklaces',
    name: 'Royal Gold\nNecklaces',
    singleLineName: 'Royal Gold Necklaces',
    itemCount: 42,
    image: '/images/categories/cat-necklace.jpg',
    fallback: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'solitaires',
    name: 'Certified Solitaires\n& Rings',
    singleLineName: 'Certified Solitaires & Rings',
    itemCount: 35,
    image: '/images/categories/cat-rings.jpg',
    fallback: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'bangles',
    name: 'Antique Bangles\n& Kadas',
    singleLineName: 'Antique Bangles & Kadas',
    itemCount: 31,
    image: '/images/categories/cat-bangles.jpg',
    fallback: 'https://images.unsplash.com/photo-1611591475870-b184f475fdf9?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'earrings',
    name: 'Heritage Jhumkas\n& Chandbalis',
    singleLineName: 'Heritage Jhumkas & Chandbalis',
    itemCount: 24,
    image: '/images/categories/cat-jhumka.jpg',
    fallback: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'mangalsutra',
    name: 'Sacred\nMangalsutra',
    singleLineName: 'Sacred Mangalsutra',
    itemCount: 18,
    image: '/images/categories/cat-mangalsutra.jpg',
    fallback: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'bridal-naths',
    name: 'Imperial\nBridal Naths',
    singleLineName: 'Imperial Bridal Naths',
    itemCount: 15,
    image: '/images/categories/cat-nath.jpg',
    fallback: '/images/hero/02_nose_pin_focus.png'
  },
  {
    id: 'silver',
    name: '999 Pure Silver\n& Coins',
    singleLineName: '999 Pure Silver & Coins',
    itemCount: 19,
    image: '/images/categories/cat-silver.jpg',
    fallback: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop'
  }
];

export const CategorySection = () => {
  const { setActiveCategoryFilter } = useJewellery();
  const scrollContainerRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleSelectCategory = (categoryId) => {
    // Map to valid filter if needed
    const filterId = categoryId === 'bridal-naths' ? 'bridal' : categoryId === 'mangalsutra' ? 'necklaces' : categoryId;
    setActiveCategoryFilter(filterId);
    const el = document.getElementById('catalogue');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scroll = (direction) => {
    if (!scrollContainerRef.current) return;
    const scrollAmount = 340;
    scrollContainerRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth'
    });
  };

  // Smooth continuous auto-scroll in one row, pauses on hover
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    let animationFrameId;
    let lastTime = performance.now();

    const step = (now) => {
      const elapsed = now - lastTime;
      lastTime = now;

      if (!isHovered && container) {
        // Scroll ~35px per second
        container.scrollLeft += (elapsed * 0.035);

        // Infinite loop wrap-around
        if (container.scrollLeft >= container.scrollWidth - container.clientWidth - 5) {
          container.scrollLeft = 0;
        }
      }
      animationFrameId = requestAnimationFrame(step);
    };

    animationFrameId = requestAnimationFrame(step);

    return () => cancelAnimationFrame(animationFrameId);
  }, [isHovered]);

  return (
    <section className="py-14 sm:py-18 bg-[#0C0C0E] border-t border-luxury-gold-muted/15 relative overflow-hidden select-none">
      {/* Background ambient gold glow */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[500px] h-[250px] bg-luxury-gold-champagne/4 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
        
        {/* ================= Header (Exact match to Reference Screenshot) ================= */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 sm:mb-10">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold text-luxury-ivory tracking-tight leading-tight">
              Explore Our <span className="text-luxury-gold-champagne font-serif italic font-normal">Jewellery</span> Maisons
            </h2>
          </div>

          {/* Right Header Description & Scroll Navigation Arrows */}
          <div className="flex items-center gap-4 sm:gap-6 self-start md:self-auto">
            <div className="hidden lg:block w-[1px] h-10 bg-luxury-gold-champagne/30" />
            <p className="text-xs sm:text-sm text-luxury-ivory-muted/90 max-w-xs font-sans leading-relaxed hidden sm:block">
              From masterful craftsmanship to certified brilliance, discover our exclusive maisons.
            </p>

            <div className="flex items-center gap-2">
              <button
                onClick={() => scroll('left')}
                className="w-10 h-10 rounded-full border border-luxury-gold-champagne/40 hover:border-luxury-gold-champagne text-luxury-ivory hover:text-luxury-gold-champagne flex items-center justify-center transition-all bg-luxury-black/60 hover:bg-luxury-gold-champagne/10 backdrop-blur-sm"
                aria-label="Previous categories"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => scroll('right')}
                className="w-10 h-10 rounded-full border border-luxury-gold-champagne/40 hover:border-luxury-gold-champagne text-luxury-ivory hover:text-luxury-gold-champagne flex items-center justify-center transition-all bg-luxury-black/60 hover:bg-luxury-gold-champagne/10 backdrop-blur-sm"
                aria-label="Next categories"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* ================= Compact, Stylish Auto-Scrolling Single Row ================= */}
        <div
          ref={scrollContainerRef}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="flex items-center gap-5 sm:gap-6 overflow-x-auto scroll-smooth py-2 px-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden cursor-grab active:cursor-grabbing"
        >
          {/* Duplicate array once to allow infinite seamless looping */}
          {[...MAISON_CATEGORIES, ...MAISON_CATEGORIES].map((cat, idx) => (
            <motion.div
              key={`${cat.id}-${idx}`}
              whileHover={{ y: -4, scale: 1.015 }}
              transition={{ duration: 0.3 }}
              onClick={() => handleSelectCategory(cat.id)}
              className="group relative flex-shrink-0 w-[270px] sm:w-[310px] md:w-[330px] h-[190px] sm:h-[210px] rounded-2xl overflow-hidden cursor-pointer border border-luxury-gold-champagne/50 hover:border-luxury-gold-champagne shadow-[0_4px_20px_rgba(0,0,0,0.6)] hover:shadow-[0_0_25px_rgba(229,196,131,0.28)] transition-all duration-400 bg-[#16151A]"
            >
              {/* Product Background Image with Warm Golden Studio Ambiance */}
              <img
                src={cat.image}
                alt={cat.singleLineName}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = cat.fallback;
                }}
                className="w-full h-full object-cover filter brightness-[0.78] contrast-[1.05] group-hover:scale-108 group-hover:brightness-[0.88] transition-transform duration-700 ease-out"
                loading="lazy"
              />

              {/* Seamless Dark Gradient Vignette for Text Contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/35 to-transparent pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-r from-luxury-black/50 via-transparent to-transparent pointer-events-none" />

              {/* Top-Right Badge: 💎 {count} Masterpieces (Matching Reference Screenshot) */}
              <div className="absolute top-3.5 right-3.5 z-10 flex items-center gap-1.5 px-3 py-1 rounded-full bg-luxury-black/75 backdrop-blur-md border border-luxury-gold-champagne/45 text-[10.5px] sm:text-[11px] font-sans font-medium text-luxury-gold-light tracking-wide shadow-md">
                <Gem className="w-3 h-3 text-luxury-gold-champagne fill-luxury-gold-champagne/30" />
                <span>{cat.itemCount} Masterpieces</span>
              </div>

              {/* Bottom Details: Category Title & Golden Circle Arrow Button */}
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 z-10 flex items-end justify-between gap-3">
                <h3 className="font-serif text-base sm:text-lg font-bold text-luxury-ivory leading-snug whitespace-pre-line group-hover:text-luxury-gold-champagne transition-colors drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                  {cat.name}
                </h3>

                {/* Golden Circle Arrow Button (Matching Reference) */}
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-luxury-gold-champagne/60 group-hover:border-luxury-gold-champagne group-hover:bg-luxury-gold-champagne group-hover:text-luxury-black text-luxury-gold-champagne flex items-center justify-center transition-all shrink-0 bg-luxury-black/50 backdrop-blur-sm">
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

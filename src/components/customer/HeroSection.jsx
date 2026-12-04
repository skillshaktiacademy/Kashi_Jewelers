import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { useJewellery } from '../../context/JewelleryContext';

const HERO_SLIDES = [
  {
    id: 1,
    scriptTagline: 'Shine Every Moment',
    tagline: 'Imperial Bridal Trousseau 2026',
    title: 'Premium Jewellery Collection',
    subtitle: 'Explore beautiful designs crafted for modern royalty with a sacred touch of timeless tradition.',
    image: '/images/hero/hero-model-1.jpg',
    category: 'bridal',
    primaryCta: 'Explore Collection',
    secondaryCta: '3D Bespoke Atelier',
    alt: 'Indian model wearing 22K antique gold temple choker necklace and matching jhumkas'
  },
  {
    id: 2,
    scriptTagline: 'Uncut Splendour',
    tagline: 'Haute Joaillerie Polki Suite',
    title: 'Syndicate Polki & Zambian Emeralds',
    subtitle: 'Hand-set uncut diamonds paired with luminous emerald drops, forged in certified 22K hallmarked gold.',
    image: '/images/hero/hero-model-2.jpg',
    category: 'necklaces',
    primaryCta: 'Explore Polki Sets',
    secondaryCta: 'Showroom Rates',
    alt: 'Indian model wearing Syndicate Polki necklace with Zambian emerald drops'
  },
  {
    id: 3,
    scriptTagline: 'Sacred Heritage',
    tagline: 'Royal Varanasi Court Heirlooms',
    title: 'Elegance That Becomes Your Legacy',
    subtitle: 'Heirloom bridal jewellery featuring Basra pearls, intricate kundan collars, and authentic artisan craftsmanship.',
    image: '/images/hero/hero-model-3.jpg',
    category: 'bridal',
    primaryCta: 'Explore Royal Trousseau',
    secondaryCta: 'Gold Calculator',
    alt: 'Royal Indian bride wearing Basra pearl and Kundan collar necklace'
  },
  {
    id: 4,
    scriptTagline: 'Pure Contemporary Light',
    tagline: 'Haute Joaillerie Solitaires',
    title: 'Mastery of Light & Pure Fire',
    subtitle: 'Scintillating round brilliant and marquise diamond cuts set in 18K white gold with natural GIA certified excellence.',
    image: '/images/hero/hero-model-4.jpg',
    category: 'solitaires',
    primaryCta: 'Explore Solitaires',
    secondaryCta: 'Value Estimator',
    alt: 'Indian model wearing modern 18K white gold diamond necklace and earrings'
  }
];

export const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { setActiveCategoryFilter, setIsShowroomModalOpen, setIsCalculatorOpen } = useJewellery();

  // Automatic slide rotation
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[currentSlide];

  const handlePrimaryClick = (categoryId) => {
    if (categoryId) {
      setActiveCategoryFilter(categoryId);
    }
    const el = document.getElementById('catalogue');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSecondaryClick = (ctaText) => {
    if (ctaText.includes('3D')) {
      const el = document.getElementById('three-showcase');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (ctaText.includes('Estimator') || ctaText.includes('Calculator')) {
      setIsCalculatorOpen(true);
    } else if (ctaText.includes('Salon') || ctaText.includes('QR')) {
      setIsShowroomModalOpen(true);
    }
  };

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  return (
    <section 
      id="hero" 
      className="relative w-full min-h-[88vh] lg:min-h-[94vh] flex items-center overflow-hidden bg-luxury-black select-none"
    >
      {/* ================= 1. FULL-BLEED IMMERSIVE ARTWORK — SHIFTED RIGHT & BROUGHT TO FRONT ================= */}
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
        >
          {/* Full-bleed Editorial Image with Vivid Color & Smooth Zoom (Shifted Right & Front) */}
          <motion.img
            src={slide.image}
            alt={slide.alt}
            initial={{ scale: 1.0 }}
            animate={{ scale: 1.07 }}
            transition={{ 
              duration: 8, 
              ease: [0.25, 0.1, 0.25, 1],
              repeat: Infinity,
              repeatType: "reverse"
            }}
            className="w-full h-full object-cover object-[center_top] sm:object-[center_15%] lg:object-[92%_center] xl:object-[95%_center] filter contrast-[1.05] brightness-100"
            loading="eager"
          />

          {/* Left-Only Scrim Gradient (Protects text readability on left while leaving right model 100% luminous in front) */}
          <div className="absolute inset-y-0 left-0 w-full lg:w-[58%] bg-gradient-to-r from-luxury-black via-luxury-black/85 to-transparent pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-luxury-black/30 lg:hidden pointer-events-none" />
          <div className="absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-luxury-black via-luxury-black/50 to-transparent pointer-events-none" />
        </motion.div>
      </AnimatePresence>

      {/* Floating Ambient Sparkles (Belonging naturally to the scene) */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-1.5 h-1.5 rounded-full bg-luxury-gold-champagne/70 blur-[0.5px] animate-float" />
        <div className="absolute top-1/3 right-1/3 w-2 h-2 rounded-full bg-luxury-gold-light/40 blur-[1px] animate-pulse-subtle" />
        <div className="absolute bottom-1/3 left-1/3 w-2 h-2 rounded-full bg-luxury-gold-base/50 blur-[0.5px] animate-float" style={{ animationDelay: '3s' }} />
      </div>

      {/* ================= 2. SEAMLESS EDITORIAL TYPOGRAPHY & CTAs (DIRECTLY OVER ARTWORK, ZERO BOXES) ================= */}
      <div className="relative z-20 w-full max-w-[1560px] mx-auto px-6 sm:px-10 lg:px-16 py-20 lg:py-28">
        <div className="max-w-2xl lg:max-w-3xl xl:max-w-4xl">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -22 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
              className="space-y-6 sm:space-y-7"
            >
              {/* Flourish Divider Ornament & Cursive Script Tagline (Matching User Benchmark) */}
              <div className="space-y-2 pt-2">
                <div className="flex items-center gap-3 text-luxury-gold-champagne/80">
                  <div className="w-10 sm:w-16 h-[1.5px] bg-gradient-to-r from-transparent via-luxury-gold-champagne/60 to-luxury-gold-champagne" />
                  <span className="text-base select-none leading-none text-luxury-gold-champagne">❦</span>
                  <div className="w-10 sm:w-16 h-[1.5px] bg-gradient-to-l from-transparent via-luxury-gold-champagne/60 to-luxury-gold-champagne" />
                </div>

                <p className="font-serif italic text-2xl sm:text-3xl md:text-4xl text-luxury-gold-champagne tracking-wide drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)] font-normal">
                  {slide.scriptTagline}
                </p>
              </div>

              {/* Majestic Serif Headline (Printed directly into the scene) */}
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[76px] font-bold tracking-tight text-luxury-ivory leading-[1.06] drop-shadow-[0_4px_30px_rgba(0,0,0,0.95)]">
                {slide.title}
              </h1>

              {/* Short, elegant, uncluttered description (floating naturally) */}
              <p className="text-base sm:text-lg md:text-xl text-luxury-ivory-soft/90 font-sans font-light leading-relaxed max-w-xl drop-shadow-[0_2px_16px_rgba(0,0,0,0.9)]">
                {slide.subtitle}
              </p>

              {/* Seamless Action Buttons (Natural part of the composition, not inside a card) */}
              <div className="flex flex-wrap items-center gap-4 sm:gap-5 pt-3">
                <button
                  onClick={() => handlePrimaryClick(slide.category)}
                  className="group px-9 py-4 rounded-full bg-gradient-to-r from-luxury-gold-antique via-luxury-gold-champagne to-luxury-gold-base text-luxury-black font-bold text-xs uppercase tracking-[0.22em] shadow-[0_4px_30px_rgba(212,175,55,0.45)] hover:shadow-[0_6px_40px_rgba(212,175,55,0.65)] hover:opacity-95 transition-all duration-300 transform hover:-translate-y-0.5 flex items-center gap-3"
                >
                  <span>{slide.primaryCta}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                </button>

                <button
                  onClick={() => handleSecondaryClick(slide.secondaryCta)}
                  className="group px-7 py-4 rounded-full border border-luxury-gold-champagne/40 hover:border-luxury-gold-champagne text-luxury-ivory hover:text-luxury-gold-champagne font-semibold text-xs uppercase tracking-[0.18em] transition-all duration-300 flex items-center gap-2.5 backdrop-blur-[4px] hover:bg-luxury-black/30"
                >
                  <Sparkles className="w-3.5 h-3.5 text-luxury-gold-champagne/80 group-hover:text-luxury-gold-champagne" />
                  <span>{slide.secondaryCta}</span>
                </button>
              </div>

              {/* Delicate Hallmark Trust Line */}
              <div className="pt-8 flex items-center gap-5 text-xs text-luxury-ivory-muted/90 font-sans tracking-wide">
                <span className="text-luxury-ivory-soft/90 drop-shadow-[0_1px_6px_rgba(0,0,0,0.8)]">
                  100% BIS Hallmarked 916 & 750
                </span>
                <span className="text-luxury-gold-champagne/50">•</span>
                <span className="text-luxury-ivory-soft/90 drop-shadow-[0_1px_6px_rgba(0,0,0,0.8)]">
                  Natural GIA & IGI Certified Solitaires
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

        </div>
      </div>

      {/* ================= 3. MINIMALIST EDITORIAL NAVIGATION CONTROLS (FLOATING ON ARTWORK) ================= */}
      <div className="absolute bottom-8 right-6 sm:right-12 lg:right-16 z-30 flex items-center gap-5">
        {/* Slide Counter (01 / 05) */}
        <span className="font-mono text-xs text-luxury-ivory font-medium tracking-widest drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
          0{slide.id} <span className="text-luxury-ivory-muted/60">/ 0{HERO_SLIDES.length}</span>
        </span>

        {/* Minimal Progress Dots */}
        <div className="flex items-center gap-1.5">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-1 rounded-full transition-all duration-500 ${
                currentSlide === idx 
                  ? 'w-8 bg-luxury-gold-champagne shadow-[0_0_10px_rgba(229,196,131,0.6)]' 
                  : 'w-2 bg-white/20 hover:bg-white/40'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Minimal Circular Controls */}
        <div className="flex items-center gap-2 ml-2">
          <button
            onClick={prevSlide}
            className="w-10 h-10 rounded-full border border-white/20 hover:border-luxury-gold-champagne text-white/80 hover:text-luxury-gold-champagne flex items-center justify-center transition-all duration-300 backdrop-blur-md hover:bg-luxury-black/40"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={nextSlide}
            className="w-10 h-10 rounded-full border border-white/20 hover:border-luxury-gold-champagne text-white/80 hover:text-luxury-gold-champagne flex items-center justify-center transition-all duration-300 backdrop-blur-md hover:bg-luxury-black/40"
            aria-label="Next slide"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Seamless bottom fade into BoardRatesSection */}
      <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-luxury-black to-transparent pointer-events-none z-20" />
    </section>
  );
};

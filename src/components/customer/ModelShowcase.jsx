import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Sparkles } from 'lucide-react';
import { MODEL_EDITORIALS } from '../../data/mockData';

export const ModelShowcase = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => setCurrentIndex((prev) => (prev - 1 + MODEL_EDITORIALS.length) % MODEL_EDITORIALS.length);
  const next = () => setCurrentIndex((prev) => (prev + 1) % MODEL_EDITORIALS.length);

  const editorial = MODEL_EDITORIALS[currentIndex];

  return (
    <section className="py-20 lg:py-28 bg-[#0C0C0E] border-t border-luxury-gold-muted/15 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-luxury-gold-champagne mb-3">
              <Sparkles className="w-3.5 h-3.5 text-luxury-gold-champagne" />
              <span>Editorial Spotlight</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-luxury-ivory tracking-tight">
              Adorned in Royalty
            </h2>
          </div>

          {/* Slider buttons */}
          <div className="flex items-center gap-3 mt-4 md:mt-0">
            <button
              onClick={prev}
              className="w-11 h-11 rounded-full bg-luxury-black border border-luxury-gold-muted/30 hover:border-luxury-gold-champagne text-luxury-ivory flex items-center justify-center transition-colors"
              aria-label="Previous editorial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={next}
              className="w-11 h-11 rounded-full bg-luxury-black border border-luxury-gold-muted/30 hover:border-luxury-gold-champagne text-luxury-ivory flex items-center justify-center transition-colors"
              aria-label="Next editorial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Carousel Showcase Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={editorial.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden bg-gradient-to-r from-[#17171D] to-[#121215] border border-luxury-gold-muted/30 shadow-2xl items-center"
          >
            {/* Left Image */}
            <div className="lg:col-span-7 h-96 sm:h-[460px] overflow-hidden relative">
              <img
                src={editorial.image}
                alt={editorial.title}
                className="w-full h-full object-cover filter contrast-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-transparent via-transparent to-[#17171D] opacity-80" />
            </div>

            {/* Right Editorial Story */}
            <div className="lg:col-span-5 p-8 sm:p-12 space-y-6">
              <Quote className="w-10 h-10 text-luxury-gold-champagne/40" />

              <p className="font-serif text-xl sm:text-2xl text-luxury-ivory italic leading-relaxed">
                {editorial.designerQuote}
              </p>

              <div className="pt-4 border-t border-luxury-gold-muted/20">
                <h3 className="font-serif text-2xl font-bold text-luxury-gold-champagne">
                  {editorial.title}
                </h3>
                <p className="text-xs text-luxury-ivory-muted font-sans mt-1">
                  {editorial.subtitle}
                </p>
              </div>

              <div className="flex gap-2">
                {MODEL_EDITORIALS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentIndex(i)}
                    className={`h-1 rounded-full transition-all ${
                      currentIndex === i ? 'w-8 bg-luxury-gold-champagne' : 'w-2 bg-luxury-gold-muted/30'
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};


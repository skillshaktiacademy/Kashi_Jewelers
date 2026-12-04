import React from 'react';
import { Calendar, Store, Sparkles, PhoneCall } from 'lucide-react';
import { useJewellery } from '../../context/JewelleryContext';

export const EditorialBanner = () => {
  const { setIsShowroomModalOpen } = useJewellery();

  return (
    <section className="relative py-24 sm:py-32 overflow-hidden bg-luxury-black border-y border-luxury-gold-muted/20">
      {/* Background with luxury parallax feel */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1599643477877-530eb83abc8e?q=80&w=1600&auto=format&fit=crop"
          alt="Luxury Bridal Setting"
          className="w-full h-full object-cover filter brightness-[0.3] contrast-[1.1]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-luxury-black via-luxury-black/80 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-luxury-gold-champagne mb-4">
            <Sparkles className="w-3.5 h-3.5 text-luxury-gold-champagne" />
            <span>Private Bridal Concierge</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-luxury-ivory leading-tight mb-6">
            Reserve Your Private Salon & Trousseau Viewing
          </h2>

          <p className="text-xs sm:text-sm md:text-base text-luxury-ivory-soft/90 font-sans leading-relaxed mb-8">
            Experience an exclusive private appointment in our Varanasi or Delhi Flagship Salon. Enjoy complimentary champagne and bespoke jewellery curation with our Senior Gemologists.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => setIsShowroomModalOpen(true)}
              className="px-7 py-4 rounded-xl bg-gradient-to-r from-luxury-gold-antique via-luxury-gold-champagne to-luxury-gold-base text-luxury-black font-bold text-xs uppercase tracking-[0.2em] shadow-luxury-glow hover:opacity-95 transition-all"
            >
              Request In-Store Table QR Demo
            </button>

            <a
              href="tel:+919839012345"
              className="px-6 py-4 rounded-xl glass-luxury hover:bg-luxury-charcoal text-luxury-ivory font-semibold text-xs uppercase tracking-[0.15em] flex items-center gap-2 transition-colors border border-luxury-gold-muted/40"
            >
              <PhoneCall className="w-4 h-4 text-luxury-gold-champagne" />
              <span>Direct Concierge: +91 98390 12345</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};


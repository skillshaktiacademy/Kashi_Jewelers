import React from 'react';
import { motion } from 'framer-motion';
import { Calculator, Sparkles, TrendingUp, ShieldCheck, ArrowRight, Scale, Clock, RefreshCw } from 'lucide-react';
import { useJewellery } from '../../context/JewelleryContext';

export const BoardRatesSection = () => {
  const { rates, setIsCalculatorOpen } = useJewellery();

  const RATE_CARDS = [
    {
      id: 'gold24k',
      purityName: '24K Pure Gold',
      fineness: '999 Fine Bullion',
      badge: 'Sovereign Standard',
      price: rates.gold24k,
      unit: '10 Grams',
      perGram: (rates.gold24k / 10).toFixed(0),
      purityPercent: '99.9%',
      description: 'Investment grade 24 karat bullion bars & minted coins.',
      isPopular: false,
      color: 'from-amber-500/10 via-yellow-500/5 to-transparent',
      borderColor: 'border-luxury-gold-muted/30 hover:border-luxury-gold-champagne/70'
    },
    {
      id: 'gold22k',
      purityName: '22K Hallmark Gold',
      fineness: '916 BIS Hallmark',
      badge: 'Most Popular for Bridal',
      price: rates.gold22k,
      unit: '10 Grams',
      perGram: (rates.gold22k / 10).toFixed(0),
      purityPercent: '91.6%',
      description: 'Imperial bridal sets, temple nakshi chokers & heirloom bangles.',
      isPopular: true,
      color: 'from-luxury-gold-antique/20 via-luxury-gold-champagne/10 to-transparent',
      borderColor: 'border-luxury-gold-champagne/60 hover:border-luxury-gold-champagne'
    },
    {
      id: 'gold18k',
      purityName: '18K Diamond Grade',
      fineness: '750 BIS Hallmark',
      badge: 'Solitaires & Rings',
      price: rates.gold18k,
      unit: '10 Grams',
      perGram: (rates.gold18k / 10).toFixed(0),
      purityPercent: '75.0%',
      description: 'Engineered for solitaire prongs, eternity bands & platinum alloys.',
      isPopular: false,
      color: 'from-yellow-600/10 via-amber-600/5 to-transparent',
      borderColor: 'border-luxury-gold-muted/30 hover:border-luxury-gold-champagne/70'
    },
    {
      id: 'silver999',
      purityName: '999 Fine Silver',
      fineness: 'Pure Sterling Bullion',
      badge: 'Sacred Art & Heirlooms',
      price: rates.silver999,
      unit: '1 Kilogram',
      perGram: (rates.silver999 / 1000).toFixed(1),
      purityPercent: '99.9%',
      description: 'Solid silver puja vessels, hand-embossed payals & bullion bars.',
      isPopular: false,
      color: 'from-slate-400/10 via-slate-300/5 to-transparent',
      borderColor: 'border-slate-400/30 hover:border-slate-300'
    }
  ];

  return (
    <section className="py-14 sm:py-20 bg-gradient-to-b from-[#0C0C0E] via-[#101014] to-[#0C0C0E] border-b border-luxury-gold-muted/20 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-luxury-gold-champagne/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-luxury-gold-muted/20">
          <div>
            <div className="flex items-center gap-2.5 mb-2.5">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-xs uppercase tracking-[0.25em] font-semibold text-luxury-gold-champagne font-mono">
                Live Showroom Board Rates
              </span>
              <span className="text-xs text-luxury-ivory-muted/70 font-mono hidden sm:inline">
                • Refreshed: {rates.lastUpdated}
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-luxury-ivory tracking-tight leading-tight">
              Today's Official Bullion & Gold Rates
            </h2>
            <p className="text-xs sm:text-sm text-luxury-ivory-muted font-sans mt-2 max-w-xl">
              Certified daily board rates synchronized directly across our Varanasi and New Delhi flagship salons.
            </p>
          </div>

          {/* Calculator Quick Action */}
          <button
            onClick={() => setIsCalculatorOpen(true)}
            className="self-start md:self-end px-5 py-3 rounded-xl bg-gradient-to-r from-luxury-gold-antique via-luxury-gold-champagne to-luxury-gold-base text-luxury-black font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-luxury-glow hover:opacity-95 transition-all shrink-0"
          >
            <Calculator className="w-4 h-4" />
            <span>Open Value Estimator</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Big Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {RATE_CARDS.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onClick={() => setIsCalculatorOpen(true)}
              className={`p-6 sm:p-7 rounded-3xl bg-[#141419] bg-gradient-to-b ${card.color} border ${card.borderColor} shadow-xl hover:shadow-luxury-glow transition-all duration-300 flex flex-col justify-between cursor-pointer group relative overflow-hidden`}
            >
              {/* Top Banner Tag */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] uppercase font-mono tracking-wider px-2.5 py-1 rounded-full bg-luxury-black/70 border border-luxury-gold-muted/30 text-luxury-gold-champagne">
                    {card.fineness}
                  </span>
                  
                  {card.isPopular && (
                    <span className="text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-luxury-gold-champagne text-luxury-black shadow-sm">
                      Popular
                    </span>
                  )}
                </div>

                {/* Metal Name */}
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-luxury-ivory group-hover:text-luxury-gold-champagne transition-colors">
                  {card.purityName}
                </h3>
                <p className="text-[11px] text-luxury-ivory-muted font-sans mt-1 line-clamp-1">
                  {card.description}
                </p>

                {/* Big Price Display */}
                <div className="mt-6 pt-5 border-t border-luxury-gold-muted/15">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-luxury-ivory-muted block">
                    Board Rate ({card.unit})
                  </span>
                  <div className="font-serif text-3xl sm:text-[34px] font-bold text-luxury-gold-champagne tracking-tight mt-1 leading-none">
                    ₹{card.price.toLocaleString('en-IN')}
                  </div>
                  
                  <div className="flex items-center justify-between mt-3 text-xs text-luxury-ivory-soft/80 font-mono">
                    <span>Rate / Gram:</span>
                    <strong className="text-luxury-ivory font-bold">₹{card.perGram}/g</strong>
                  </div>
                </div>
              </div>

              {/* Bottom Card Footer */}
              <div className="mt-6 pt-4 border-t border-luxury-gold-muted/15 flex items-center justify-between text-[11px]">
                <span className="text-luxury-ivory-muted font-sans flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-luxury-gold-champagne" />
                  <span>{card.purityPercent} Verified</span>
                </span>

                <span className="text-luxury-gold-champagne font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Calculate →
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Transparency Footnote */}
        <div className="mt-8 pt-6 border-t border-luxury-gold-muted/15 flex flex-wrap items-center justify-between gap-4 text-xs text-luxury-ivory-muted font-sans">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-4 h-4 text-luxury-gold-champagne" />
            <span>Gupta Jewellers guarantees transparent itemised billing with in-house XRF Karatmeter testing.</span>
          </div>

          <div className="flex items-center gap-4 text-[11px] text-luxury-ivory-soft/75 font-mono">
            <span>• Zero Hidden Deductions</span>
            <span>• 100% Exchange Value</span>
            <span>• BIS Unique HUID</span>
          </div>
        </div>

      </div>
    </section>
  );
};


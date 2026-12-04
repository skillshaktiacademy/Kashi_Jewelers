import React from 'react';
import { Calculator, Sparkles, TrendingUp, Clock } from 'lucide-react';
import { useJewellery } from '../../context/JewelleryContext';

export const RateTicker = () => {
  const { rates, setIsCalculatorOpen } = useJewellery();

  return (
    <div className="bg-gradient-to-r from-[#121215] via-[#1b1a16] to-[#121215] border-b border-luxury-gold-muted/20 text-xs py-2 px-4 transition-colors">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-luxury-ivory-soft">
        {/* Left: Live Market Label */}
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-[10px] sm:text-xs uppercase tracking-widest font-semibold text-luxury-gold-champagne flex items-center gap-1 font-mono">
            Showroom Board Rates
          </span>
          <span className="hidden md:inline-block text-[11px] text-luxury-ivory-muted/70">
            • Refreshed: {rates.lastUpdated}
          </span>
        </div>

        {/* Center: Live Rates Ticker */}
        <div className="flex items-center gap-4 sm:gap-6 overflow-x-auto text-[11px] font-mono scrollbar-none py-0.5">
          <div className="flex items-center gap-1.5 whitespace-nowrap">
            <span className="text-luxury-ivory-muted">Gold 24K (999):</span>
            <span className="text-luxury-gold-champagne font-bold">₹{rates.gold24k.toLocaleString('en-IN')}/10g</span>
          </div>

          <div className="flex items-center gap-1.5 whitespace-nowrap">
            <span className="text-luxury-ivory-muted">Gold 22K (916):</span>
            <span className="text-luxury-gold-champagne font-bold">₹{rates.gold22k.toLocaleString('en-IN')}/10g</span>
          </div>

          <div className="flex items-center gap-1.5 whitespace-nowrap">
            <span className="text-luxury-ivory-muted">Gold 18K (750):</span>
            <span className="text-luxury-gold-champagne font-bold">₹{rates.gold18k.toLocaleString('en-IN')}/10g</span>
          </div>

          <div className="flex items-center gap-1.5 whitespace-nowrap">
            <span className="text-luxury-ivory-muted">Silver 999:</span>
            <span className="text-slate-300 font-bold">₹{rates.silver999.toLocaleString('en-IN')}/kg</span>
          </div>
        </div>

        {/* Right: Calculator CTA Button */}
        <button
          onClick={() => setIsCalculatorOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-luxury-gold-champagne/15 hover:bg-luxury-gold-champagne/25 border border-luxury-gold-champagne/30 text-luxury-gold-champagne text-[11px] font-medium transition-colors"
        >
          <Calculator className="w-3 h-3" />
          <span>Value Calculator</span>
        </button>
      </div>
    </div>
  );
};


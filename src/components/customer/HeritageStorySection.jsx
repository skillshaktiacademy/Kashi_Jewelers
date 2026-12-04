import React from 'react';
import { Sparkles, Award, Shield, CheckCircle2 } from 'lucide-react';

export const HeritageStorySection = () => {
  return (
    <section className="py-20 lg:py-28 bg-[#0F0F13] border-t border-luxury-gold-muted/15 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-luxury-gold-champagne/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Dual Photography Stage */}
          <div className="lg:col-span-6 relative">
            <div className="relative z-10 w-4/5 rounded-3xl overflow-hidden border border-luxury-gold-muted/30 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1000&auto=format&fit=crop"
                alt="Heritage Artisan Goldsmith"
                className="w-full h-[420px] object-cover filter contrast-[1.05]"
              />
            </div>

            {/* Overlapping offset image featuring the authentic Kashi artwork */}
            <div className="absolute right-0 -bottom-10 w-3/5 rounded-3xl overflow-hidden border-2 border-luxury-gold-champagne/60 shadow-luxury-glow z-20 bg-[#12110e]">
              <img
                src="/images/kashi-artwork.jpg"
                alt="Ganga Kashi Forever Master Artwork"
                className="w-full h-72 object-cover object-center filter contrast-[1.08] hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* 50 Years Badge */}
            <div className="absolute top-6 left-6 z-30 p-4 rounded-2xl bg-luxury-black/90 backdrop-blur-md border border-luxury-gold-champagne/50 text-center shadow-lg">
              <span className="font-serif text-3xl font-bold text-luxury-gold-champagne block">52+</span>
              <span className="text-[9px] uppercase tracking-widest text-luxury-ivory-soft font-mono">Years of Trust</span>
            </div>
          </div>

          {/* Right: Narrative Editorial */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-luxury-gold-champagne">
              <Sparkles className="w-3.5 h-3.5 text-luxury-gold-champagne" />
              <span>Varanasi Goldsmith Legacy</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-luxury-ivory tracking-tight leading-[1.15]">
              Where Sacred Temple Heritage Meets Haute Joaillerie
            </h2>

            <p className="text-xs sm:text-sm text-luxury-ivory-soft/90 font-sans leading-relaxed">
              Founded along the timeless ghats of Varanasi in 1974, Gupta Jewellers began with a sacred vow: to preserve the dying arts of <strong>ancient nakshi temple carving</strong>, hand-drawn filigree, and authentic syndicate polki jadau.
            </p>

            <p className="text-xs sm:text-sm text-luxury-ivory-muted font-sans leading-relaxed">
              Every creation undergoes rigorous testing on in-house XRF Karatmeters and carries the Government of India BIS 6-digit Hallmark (HUID). Our solitaires are accompanied by sealed GIA and IGI gemological certificates ensuring zero compromise in beauty and authenticity.
            </p>

            {/* Credo Pillars */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-luxury-gold-muted/20">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-bold text-luxury-ivory">
                  <CheckCircle2 className="w-4 h-4 text-luxury-gold-champagne shrink-0" />
                  <span>Master Karigars</span>
                </div>
                <p className="text-[11px] text-luxury-ivory-muted pl-6">
                  Over 140 third-generation hereditary artisans in our private atelier.
                </p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-bold text-luxury-ivory">
                  <CheckCircle2 className="w-4 h-4 text-luxury-gold-champagne shrink-0" />
                  <span>Transparent Pricing</span>
                </div>
                <p className="text-[11px] text-luxury-ivory-muted pl-6">
                  Clear itemised bill of gold weight, stones, making charge and GST.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


import React from 'react';
import { ShieldCheck, Gem, Scale, RefreshCw } from 'lucide-react';

export const TrustCertifications = () => {
  const PILLARS = [
    {
      title: '100% BIS Hallmarked',
      subtitle: 'Laser engraved with unique 6-digit HUID code for foolproof purity assurance',
      icon: ShieldCheck
    },
    {
      title: 'IGI & GIA Certified',
      subtitle: 'Each natural diamond is authenticated by the world’s leading gemological institutes',
      icon: Gem
    },
    {
      title: 'Complete Price Transparency',
      subtitle: 'Zero hidden costs. Clear itemised breakdown of gold weight, making charges & GST',
      icon: Scale
    },
    {
      title: 'Lifetime Buyback & Exchange',
      subtitle: 'Assured 100% gold exchange value and guaranteed buyback policy across India',
      icon: RefreshCw
    }
  ];

  return (
    <section className="py-16 sm:py-20 bg-[#0C0C0E] border-t border-luxury-gold-muted/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {PILLARS.map((p, i) => {
            const Icon = p.icon;
            return (
              <div
                key={i}
                className="p-6 rounded-2xl bg-[#141419] border border-luxury-gold-muted/20 hover:border-luxury-gold-champagne/40 transition-colors flex flex-col items-center text-center group"
              >
                <div className="w-12 h-12 rounded-2xl bg-luxury-gold-champagne/10 border border-luxury-gold-champagne/30 flex items-center justify-center text-luxury-gold-champagne mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-lg font-bold text-luxury-ivory mb-2">
                  {p.title}
                </h3>
                <p className="text-xs text-luxury-ivory-muted font-sans leading-relaxed">
                  {p.subtitle}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};


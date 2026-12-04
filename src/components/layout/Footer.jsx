import React, { useState } from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Phone, Mail, MapPin, Heart, Check } from 'lucide-react';

export const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="bg-[#08080A] text-luxury-ivory border-t border-luxury-gold-muted/20 relative pt-16 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-luxury-gold-muted/15">
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-14 w-auto overflow-hidden rounded-xl border border-luxury-gold-champagne/40 p-0.5 bg-gradient-to-b from-[#241e17] to-[#12110e]">
                <img
                  src="/images/kashi-artwork.jpg"
                  alt="Kashi Jewellers Logo"
                  className="h-full w-auto object-contain rounded-lg"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold tracking-[0.2em] uppercase gold-gradient-text leading-tight">
                  KASHI
                </span>
                <span className="text-[9px] tracking-[0.3em] uppercase text-luxury-gold-muted font-sans font-medium">
                  By Gupta Jewellers • Estd 1974
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-luxury-ivory-muted font-sans leading-relaxed max-w-sm">
              Makers of imperial bridal trousseaus, syndicate polki heirlooms, and certified solitaire masterworks. Hand-chiseled by hereditary goldsmiths of Varanasi since 1974.
            </p>

            <div className="pt-2 flex items-center gap-3 text-xs text-luxury-gold-champagne">
              <ShieldCheck className="w-4 h-4" />
              <span>Government of India BIS Hallmarked Jeweller</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-luxury-gold-muted font-mono">
              High Jewellery
            </h4>
            <ul className="space-y-2 text-xs text-luxury-ivory-soft font-sans">
              <li><a href="#catalogue" className="hover:text-luxury-gold-champagne transition-colors">Imperial Bridal Sets</a></li>
              <li><a href="#catalogue" className="hover:text-luxury-gold-champagne transition-colors">Temple Nakshi Gold</a></li>
              <li><a href="#catalogue" className="hover:text-luxury-gold-champagne transition-colors">Syndicate Polki Collars</a></li>
              <li><a href="#catalogue" className="hover:text-luxury-gold-champagne transition-colors">Solitaire Engagement Rings</a></li>
              <li><a href="#catalogue" className="hover:text-luxury-gold-champagne transition-colors">Sterling Silver Heirlooms</a></li>
            </ul>
          </div>

          {/* Services & Trust */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-luxury-gold-muted font-mono">
              Guest Services
            </h4>
            <ul className="space-y-2 text-xs text-luxury-ivory-soft font-sans">
              <li><a href="#three-showcase" className="hover:text-luxury-gold-champagne transition-colors">3D Bespoke Simulator</a></li>
              <li><a href="#boutique" className="hover:text-luxury-gold-champagne transition-colors">Private Salon Reservation</a></li>
              <li><span className="cursor-pointer hover:text-luxury-gold-champagne transition-colors">XRF Karatmeter Testing</span></li>
              <li><span className="cursor-pointer hover:text-luxury-gold-champagne transition-colors">Lifetime Buyback Guarantee</span></li>
              <li><span className="cursor-pointer hover:text-luxury-gold-champagne transition-colors">Custom Jewellery Designing</span></li>
            </ul>
          </div>

          {/* Private Newsletter */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-luxury-gold-muted font-mono">
              The Atelier Gazette
            </h4>
            <p className="text-xs text-luxury-ivory-muted font-sans">
              Receive private salon invitations and previews of new high jewellery collections.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full bg-luxury-black border border-luxury-gold-muted/40 rounded-xl px-3.5 py-2.5 text-xs text-luxury-ivory placeholder:text-luxury-ivory-muted/60 focus:outline-none focus:border-luxury-gold-champagne"
                  required
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1.5 bottom-1.5 px-3 rounded-lg bg-luxury-gold-champagne text-luxury-black text-xs font-semibold hover:bg-luxury-gold-light transition-colors flex items-center justify-center"
                >
                  {subscribed ? <Check className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
                </button>
              </div>
              {subscribed && (
                <p className="text-[11px] text-emerald-400">Thank you for subscribing to our private previews.</p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Credits & OCN Business Plus attribution */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-luxury-ivory-muted font-sans">
          <p>© {new Date().getFullYear()} Gupta Jewellers Ltd. All Rights Reserved. All gold prices indicative.</p>

          <div className="flex items-center gap-2 text-luxury-gold-champagne/90">
            <span>Crafted with pride by</span>
            <strong className="text-luxury-ivory font-semibold tracking-wide">Our City Nirman Pvt Ltd (OCN Business Plus)</strong>
          </div>
        </div>
      </div>
    </footer>
  );
};


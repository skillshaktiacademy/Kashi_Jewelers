import React from 'react';
import { MapPin, Clock, Phone, Mail, Navigation, Sparkles } from 'lucide-react';

export const BoutiqueLocator = () => {
  const BOUTIQUES = [
    {
      city: 'Varanasi Flagship Maison',
      type: 'Heritage Salon & Vault',
      address: 'D-32/12, Godowlia Crossing, Near Kashi Vishwanath Corridor, Varanasi, UP 221001',
      hours: 'Mon – Sun: 10:30 AM – 9:00 PM',
      phone: '+91 (0542) 245-8890',
      amenities: 'Valet Parking • Private Bridal Suite • High-Speed Karatmeter Testing'
    },
    {
      city: 'New Delhi High Jewellery Salon',
      type: 'Solitaire & Polki Atelier',
      address: 'Gallery 4, South Extension Part II, New Delhi, DL 110049',
      hours: 'Tue – Sun: 11:00 AM – 8:30 PM (Mon Closed)',
      phone: '+91 (011) 4120-4488',
      amenities: 'VIP Champagne Lounge • GIA Diamond Consultation • Bespoke 3D Studio'
    }
  ];

  return (
    <section id="boutique" className="py-20 lg:py-28 bg-[#0F0F13] border-t border-luxury-gold-muted/15 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-luxury-gold-champagne mb-3">
            <Sparkles className="w-3.5 h-3.5 text-luxury-gold-champagne" />
            <span>Showroom Presence</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-luxury-ivory tracking-tight">
            Visit Our Flagship Boutiques
          </h2>
          <p className="text-xs sm:text-sm text-luxury-ivory-muted font-sans mt-3">
            Immerse yourself in our private viewing salons where each piece is unveiled with heirloom hospitality.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {BOUTIQUES.map((b, i) => (
            <div
              key={i}
              className="p-8 rounded-3xl bg-[#141419] border border-luxury-gold-muted/30 shadow-xl space-y-6 hover:border-luxury-gold-champagne/60 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-luxury-gold-champagne block mb-1">
                    {b.type}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-luxury-ivory">
                    {b.city}
                  </h3>
                </div>

                <div className="w-10 h-10 rounded-full bg-luxury-gold-champagne/15 border border-luxury-gold-champagne/30 text-luxury-gold-champagne flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
              </div>

              <div className="space-y-3 text-xs text-luxury-ivory-soft font-sans">
                <div className="flex items-start gap-3">
                  <Navigation className="w-4 h-4 text-luxury-gold-champagne shrink-0 mt-0.5" />
                  <span>{b.address}</span>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-luxury-gold-champagne shrink-0" />
                  <span>{b.hours}</span>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-luxury-gold-champagne shrink-0" />
                  <span className="font-mono">{b.phone}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-luxury-gold-muted/20 text-[11px] text-luxury-ivory-muted">
                <span className="font-semibold text-luxury-gold-champagne">Salon Amenities:</span> {b.amenities}
              </div>

              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(b.address)}`}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 rounded-xl bg-luxury-black/70 hover:bg-luxury-charcoal border border-luxury-gold-muted/40 text-luxury-gold-champagne text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
              >
                <Navigation className="w-4 h-4" />
                Get Driving Directions
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


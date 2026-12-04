import React from 'react';
import { Star, ShieldCheck, Sparkles, Quote } from 'lucide-react';
import { useJewellery } from '../../context/JewelleryContext';

export const ReviewsSection = () => {
  const { reviews } = useJewellery();
  const approvedReviews = reviews.filter(r => r.approved !== false);

  return (
    <section className="py-20 lg:py-28 bg-[#0D0D10] border-t border-luxury-gold-muted/15 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-luxury-gold-champagne mb-3">
            <Sparkles className="w-3.5 h-3.5 text-luxury-gold-champagne" />
            <span>Patron Testimonials</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-luxury-ivory tracking-tight">
            Loved By Generations
          </h2>
          <p className="text-xs sm:text-sm text-luxury-ivory-muted font-sans mt-3">
            For half a century, India’s foremost royal families and bridal connoisseurs have trusted Gupta Jewellers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {approvedReviews.map((rev) => (
            <div
              key={rev.id}
              className="p-8 rounded-3xl bg-gradient-to-b from-[#18181F] to-[#121215] border border-luxury-gold-muted/25 shadow-xl flex flex-col justify-between hover:border-luxury-gold-champagne/50 transition-colors"
            >
              <div>
                {/* Stars */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-luxury-gold-champagne text-luxury-gold-champagne" />
                  ))}
                </div>

                <h3 className="font-serif text-lg font-bold text-luxury-ivory mb-2">
                  "{rev.title}"
                </h3>

                <p className="text-xs sm:text-sm text-luxury-ivory-soft/80 font-sans leading-relaxed">
                  {rev.comment}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-luxury-gold-muted/20 flex items-center justify-between text-xs">
                <div>
                  <h4 className="font-semibold text-luxury-ivory">{rev.author}</h4>
                  <span className="text-[11px] text-luxury-ivory-muted">{rev.city} • {rev.date}</span>
                </div>

                {rev.verified && (
                  <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-medium">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Verified Patron
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


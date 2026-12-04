import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, ShieldCheck, Sparkles, Store, Calendar, ArrowRight, Check, Share2, Award } from 'lucide-react';
import { useJewellery } from '../../context/JewelleryContext';

export const ProductModal = () => {
  const { selectedProduct, setSelectedProduct, wishlist, toggleWishlist, createShowroomRequest } = useJewellery();
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [requested, setRequested] = useState(false);
  const [appointmentBooked, setAppointmentBooked] = useState(false);

  if (!selectedProduct) return null;

  const isWishlisted = wishlist.includes(selectedProduct.id);
  const gallery = selectedProduct.gallery && selectedProduct.gallery.length > 0 
    ? selectedProduct.gallery 
    : [selectedProduct.image];

  const handleShowroomRequest = () => {
    createShowroomRequest({
      product: selectedProduct,
      customerName: 'Showroom Client',
      counter: 'Counter 02 - Royal Bridal Suite',
      notes: `Requested in-person presentation for ${selectedProduct.name} (${selectedProduct.sku})`
    });
    setRequested(true);
    setTimeout(() => setRequested(false), 3500);
  };

  const handleBookAppointment = () => {
    setAppointmentBooked(true);
    setTimeout(() => setAppointmentBooked(false), 3500);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedProduct(null)}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          className="relative w-full max-w-4xl bg-[#141419] border border-luxury-gold-muted/40 rounded-3xl shadow-2xl z-10 overflow-hidden text-luxury-ivory my-8 max-h-[90vh] flex flex-col"
        >
          {/* Header Controls */}
          <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
            <button
              onClick={() => toggleWishlist(selectedProduct.id)}
              className="w-10 h-10 rounded-full bg-luxury-black/70 border border-luxury-gold-muted/30 hover:border-luxury-gold-champagne flex items-center justify-center transition-colors backdrop-blur-md"
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-luxury-ivory'}`} />
            </button>
            <button
              onClick={() => setSelectedProduct(null)}
              className="w-10 h-10 rounded-full bg-luxury-black/70 border border-luxury-gold-muted/30 hover:border-luxury-gold-champagne flex items-center justify-center transition-colors backdrop-blur-md text-luxury-ivory"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="overflow-y-auto p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Left: Gallery Showcase */}
            <div className="md:col-span-6 flex flex-col space-y-4">
              <div className="relative h-80 sm:h-96 rounded-2xl overflow-hidden bg-gradient-to-b from-[#1e1e26] to-[#121215] border border-luxury-gold-muted/30 flex items-center justify-center p-6">
                <img
                  src={gallery[activeImageIndex] || selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-contain filter drop-shadow-[0_20px_30px_rgba(0,0,0,0.8)]"
                />

                {selectedProduct.showcase3dAvailable && (
                  <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-luxury-black/85 border border-luxury-gold-champagne/40 text-[10px] uppercase tracking-wider text-luxury-gold-champagne flex items-center gap-1.5 backdrop-blur-md">
                    <Sparkles className="w-3 h-3 text-luxury-gold-champagne" />
                    3D Configurable Piece
                  </span>
                )}
              </div>

              {/* Thumbnails */}
              {gallery.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {gallery.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all shrink-0 bg-luxury-black ${
                        activeImageIndex === idx ? 'border-luxury-gold-champagne scale-105' : 'border-luxury-gold-muted/30 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {/* Trust badges row */}
              <div className="grid grid-cols-2 gap-2 pt-2 text-[11px] text-luxury-ivory-soft/80">
                <div className="p-2.5 rounded-xl bg-luxury-black/60 border border-luxury-gold-muted/20 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-luxury-gold-champagne shrink-0" />
                  <span>BIS Hallmarked 6-Digit HUID</span>
                </div>
                <div className="p-2.5 rounded-xl bg-luxury-black/60 border border-luxury-gold-muted/20 flex items-center gap-2">
                  <Award className="w-4 h-4 text-luxury-gold-champagne shrink-0" />
                  <span>100% Certified Diamonds</span>
                </div>
              </div>
            </div>

            {/* Right: Specifications & CTAs */}
            <div className="md:col-span-6 flex flex-col justify-between space-y-5">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-luxury-gold-champagne">
                    {selectedProduct.collection}
                  </span>
                  <span className="text-luxury-ivory-muted">•</span>
                  <span className="text-[11px] uppercase tracking-wider text-luxury-ivory-muted font-mono">
                    SKU: {selectedProduct.sku}
                  </span>
                </div>

                <h1 className="font-serif text-2xl sm:text-3xl font-bold text-luxury-ivory leading-snug">
                  {selectedProduct.name}
                </h1>

                <div className="mt-3 flex items-baseline gap-3">
                  <span className="font-serif text-3xl font-bold text-luxury-gold-champagne">
                    ₹{selectedProduct.price.toLocaleString('en-IN')}
                  </span>
                  <span className="text-xs text-luxury-ivory-muted">
                    (Approximate Indicative Total incl. GST)
                  </span>
                </div>
              </div>

              {/* Product Description */}
              <p className="text-xs sm:text-sm text-luxury-ivory-soft leading-relaxed font-sans">
                {selectedProduct.description}
              </p>

              {/* Specifications Matrix */}
              <div className="rounded-2xl bg-luxury-black/70 border border-luxury-gold-muted/25 p-4 space-y-2.5 text-xs">
                <div className="flex justify-between py-1 border-b border-luxury-gold-muted/15">
                  <span className="text-luxury-ivory-muted">Precious Metal:</span>
                  <span className="text-luxury-ivory font-medium">{selectedProduct.metal}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-luxury-gold-muted/15">
                  <span className="text-luxury-ivory-muted">Purity Standard:</span>
                  <span className="text-luxury-ivory font-medium">{selectedProduct.purity}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-luxury-gold-muted/15">
                  <span className="text-luxury-ivory-muted">Gross Weight:</span>
                  <span className="text-luxury-ivory font-mono font-medium">{selectedProduct.grossWeight}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-luxury-gold-muted/15">
                  <span className="text-luxury-ivory-muted">Net Gold Weight:</span>
                  <span className="text-luxury-ivory font-mono font-medium">{selectedProduct.netGoldWeight}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-luxury-gold-muted/15">
                  <span className="text-luxury-ivory-muted">Gemstones & Cuts:</span>
                  <span className="text-luxury-ivory font-medium text-right max-w-[60%]">{selectedProduct.gemstones}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-luxury-ivory-muted">Lab Certification:</span>
                  <span className="text-luxury-gold-champagne font-medium">{selectedProduct.certification}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-2">
                <button
                  onClick={handleShowroomRequest}
                  className={`w-full py-3.5 px-6 rounded-xl font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-all shadow-luxury-glow ${
                    requested 
                      ? 'bg-emerald-600 text-white' 
                      : 'bg-gradient-to-r from-luxury-gold-antique via-luxury-gold-champagne to-luxury-gold-base text-luxury-black hover:opacity-95'
                  }`}
                >
                  {requested ? (
                    <>
                      <Check className="w-4 h-4" />
                      Table Request Placed! View in Showroom Queue
                    </>
                  ) : (
                    <>
                      <Store className="w-4 h-4" />
                      Request to View in Showroom (QR Demo)
                    </>
                  )}
                </button>

                <button
                  onClick={handleBookAppointment}
                  className="w-full py-3 px-6 rounded-xl bg-luxury-black/70 border border-luxury-gold-champagne/40 hover:bg-luxury-charcoal text-luxury-gold-champagne font-semibold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-colors"
                >
                  {appointmentBooked ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      Private Bridal Suite Reserved!
                    </>
                  ) : (
                    <>
                      <Calendar className="w-4 h-4" />
                      Book Private Salon Viewing
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};


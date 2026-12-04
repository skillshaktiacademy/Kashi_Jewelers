import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Heart, Store, ArrowRight } from 'lucide-react';
import { useJewellery } from '../../context/JewelleryContext';

export const WishlistDrawer = () => {
  const { 
    isWishlistOpen, 
    setIsWishlistOpen, 
    wishlist, 
    toggleWishlist, 
    products, 
    setSelectedProduct,
    setIsShowroomModalOpen 
  } = useJewellery();

  if (!isWishlistOpen) return null;

  const wishlistedItems = products.filter(p => wishlist.includes(p.id));
  const totalValue = wishlistedItems.reduce((acc, curr) => acc + curr.price, 0);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex justify-end">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsWishlistOpen(false)}
          className="fixed inset-0 bg-black/75 backdrop-blur-sm"
        />

        {/* Drawer Panel */}
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="relative w-full max-w-md bg-[#141419] border-l border-luxury-gold-muted/30 h-full shadow-2xl flex flex-col z-10 text-luxury-ivory"
        >
          {/* Header */}
          <div className="p-6 border-b border-luxury-gold-muted/20 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-red-500/15 border border-red-500/30 flex items-center justify-center text-red-400">
                <Heart className="w-4 h-4 fill-current" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold">Curated Wishlist</h3>
                <span className="text-xs text-luxury-ivory-muted">{wishlistedItems.length} Saved Heirlooms</span>
              </div>
            </div>

            <button
              onClick={() => setIsWishlistOpen(false)}
              className="w-8 h-8 rounded-full bg-luxury-black/60 border border-luxury-gold-muted/30 flex items-center justify-center hover:text-luxury-gold-champagne transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Items list */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {wishlistedItems.length > 0 ? (
              wishlistedItems.map(item => (
                <div
                  key={item.id}
                  onClick={() => {
                    setSelectedProduct(item);
                    setIsWishlistOpen(false);
                  }}
                  className="p-3.5 rounded-2xl bg-luxury-black/70 border border-luxury-gold-muted/20 hover:border-luxury-gold-champagne/50 transition-all flex gap-3.5 cursor-pointer group"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-xl border border-luxury-gold-muted/20 shrink-0 group-hover:scale-105 transition-transform"
                  />

                  <div className="flex-1 flex flex-col justify-between overflow-hidden">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-luxury-gold-champagne font-mono block">
                        {item.purity}
                      </span>
                      <h4 className="text-xs font-semibold text-luxury-ivory truncate group-hover:text-luxury-gold-champagne transition-colors">
                        {item.name}
                      </h4>
                      <p className="text-[11px] text-luxury-ivory-muted truncate mt-0.5">
                        {item.gemstones}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="font-serif text-sm font-bold text-luxury-gold-champagne">
                        ₹{item.price.toLocaleString('en-IN')}
                      </span>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleWishlist(item.id);
                        }}
                        className="text-luxury-ivory-muted hover:text-red-400 transition-colors p-1"
                        title="Remove"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-16 space-y-3">
                <Heart className="w-12 h-12 text-luxury-gold-muted/30 mx-auto" />
                <p className="text-sm text-luxury-ivory-muted">Your curated list is currently empty.</p>
                <p className="text-xs text-luxury-ivory-muted/70">Click the heart icon on any jewellery piece to save it for your boutique visit.</p>
              </div>
            )}
          </div>

          {/* Footer */}
          {wishlistedItems.length > 0 && (
            <div className="p-6 border-t border-luxury-gold-muted/20 bg-luxury-black/90 space-y-3">
              <div className="flex items-baseline justify-between text-xs">
                <span className="text-luxury-ivory-muted uppercase tracking-wider">Estimated Total Value:</span>
                <span className="font-serif text-2xl font-bold text-luxury-gold-champagne">
                  ₹{totalValue.toLocaleString('en-IN')}
                </span>
              </div>

              <button
                onClick={() => {
                  setIsWishlistOpen(false);
                  setIsShowroomModalOpen(true);
                }}
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-luxury-gold-antique to-luxury-gold-champagne text-luxury-black text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-2 hover:opacity-95 shadow-luxury-glow transition-all"
              >
                <Store className="w-4 h-4" />
                Request Viewing of Wishlist in Boutique
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};


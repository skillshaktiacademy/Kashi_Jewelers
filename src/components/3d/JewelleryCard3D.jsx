import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Eye, Heart, Sparkles, Store, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { useJewellery } from '../../context/JewelleryContext';

export const JewelleryCard3D = ({ product, onQuickView }) => {
  const { wishlist, toggleWishlist, setSelectedProduct, createShowroomRequest } = useJewellery();
  const cardRef = useRef(null);

  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glarePosition, setGlarePosition] = useState({ x: 50, y: 50, opacity: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [requestSent, setRequestSent] = useState(false);

  const isWishlisted = wishlist.includes(product.id);

  // Handle 3D Tilt calculation
  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotX = -((y - centerY) / centerY) * 12; // max 12 deg
    const rotY = ((x - centerX) / centerX) * 12;

    setRotateX(rotX);
    setRotateY(rotY);

    // Glare position
    setGlarePosition({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.35
    });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
    setGlarePosition(prev => ({ ...prev, opacity: 0 }));
  };

  const handleQuickRequest = (e) => {
    e.stopPropagation();
    createShowroomRequest({
      product,
      customerName: 'Showroom Guest',
      counter: 'Display Suite 1',
      notes: 'Instant request from 3D catalogue card'
    });
    setRequestSent(true);
    setTimeout(() => setRequestSent(false), 3000);
  };

  return (
    <div 
      className="perspective-1000 w-full"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        ref={cardRef}
        className="relative rounded-2xl overflow-hidden preserve-3d transition-transform duration-200 ease-out cursor-pointer group bg-gradient-to-b from-[#18181D] to-[#121215] border border-luxury-gold-muted/30 hover:border-luxury-gold-champagne/70 shadow-luxury-card hover:shadow-luxury-glow"
        style={{
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(${isHovered ? 12 : 0}px)`,
        }}
        onClick={() => onQuickView ? onQuickView(product) : setSelectedProduct(product)}
      >
        {/* Dynamic Light/Metallic Glare Overlay */}
        <div 
          className="pointer-events-none absolute inset-0 z-20 rounded-2xl transition-opacity duration-300 mix-blend-screen"
          style={{
            background: `radial-gradient(circle 240px at ${glarePosition.x}% ${glarePosition.y}%, rgba(243, 229, 171, ${glarePosition.opacity}), transparent 70%)`
          }}
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 z-30 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            {product.isTrending && (
              <span className="px-2 py-0.5 rounded-full text-[9.5px] tracking-wider uppercase font-semibold bg-luxury-gold-base/20 text-luxury-gold-champagne border border-luxury-gold-base/30 backdrop-blur-md flex items-center gap-1 shadow-sm">
                <Sparkles className="w-2.5 h-2.5 text-luxury-gold-champagne animate-pulse" />
                Haute Joaillerie
              </span>
            )}
            {product.isNew && (
              <span className="px-2 py-0.5 rounded-full text-[9.5px] tracking-wider uppercase font-semibold bg-amber-500/20 text-amber-200 border border-amber-500/30 backdrop-blur-md">
                New Arrival
              </span>
            )}
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            aria-label="Save to Wishlist"
            className="w-8 h-8 rounded-full bg-luxury-black/70 hover:bg-luxury-black border border-luxury-gold-champagne/30 hover:border-luxury-gold-champagne flex items-center justify-center text-luxury-ivory transition-all backdrop-blur-md group-hover:scale-105"
          >
            <Heart 
              className={`w-3.5 h-3.5 transition-colors ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-luxury-ivory-soft hover:text-red-400'}`} 
            />
          </button>
        </div>

        {/* Product Image Stage (Floating luxury showcase - Refined Compact Proportions) */}
        <div className="relative h-48 sm:h-56 w-full overflow-hidden bg-gradient-to-b from-[#1f1f26] via-[#141418] to-[#0e0e11] flex items-center justify-center p-4">
          {/* Subtle radial floor spotlight */}
          <div className="absolute bottom-1 w-36 h-10 bg-luxury-gold-champagne/10 rounded-full blur-xl pointer-events-none" />

          <motion.img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain filter drop-shadow-[0_12px_20px_rgba(0,0,0,0.8)] transition-transform duration-700 ease-out group-hover:scale-108"
            loading="lazy"
          />

          {/* 3D Model Badge */}
          {product.showcase3dAvailable && (
            <div className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded-md bg-luxury-black/80 border border-luxury-gold-muted/40 text-[9px] tracking-wider uppercase text-luxury-gold-champagne flex items-center gap-1 backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              Interactive 3D
            </div>
          )}

          {/* Quick View Floating Action Overlay */}
          <div className="absolute inset-x-0 bottom-2.5 px-3 flex items-center justify-center gap-1.5 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-3 group-hover:translate-y-0 z-20">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setSelectedProduct(product);
              }}
              className="flex-1 py-2 px-2.5 rounded-lg bg-luxury-gold-champagne text-luxury-black text-[11px] font-semibold tracking-wide flex items-center justify-center gap-1 shadow-lg hover:bg-luxury-gold-light transition-colors"
            >
              <Eye className="w-3 h-3" />
              Quick View
            </button>
            <button
              onClick={handleQuickRequest}
              title="Request to view in physical showroom"
              className="py-2 px-2.5 rounded-lg bg-luxury-black/90 text-luxury-gold-champagne border border-luxury-gold-champagne/50 hover:bg-luxury-charcoal text-[11px] font-semibold flex items-center gap-1 transition-colors shadow-lg"
            >
              <Store className="w-3 h-3 text-luxury-gold-champagne" />
              {requestSent ? 'Requested!' : 'In-Store'}
            </button>
          </div>
        </div>

        {/* Product Information Card Body (Compact & Elegant) */}
        <div className="p-3.5 sm:p-4 border-t border-luxury-gold-muted/20 bg-[#141418] relative z-10">
          <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-luxury-gold-muted mb-1 font-sans">
            <span>{product.purity}</span>
            <span className="flex items-center gap-1 text-luxury-ivory-soft/80">
              <ShieldCheck className="w-3 h-3 text-luxury-gold-champagne" />
              {product.certification.split(' ')[0]}
            </span>
          </div>

          <h3 className="font-serif text-[15px] sm:text-base font-medium text-luxury-ivory tracking-wide leading-snug line-clamp-1 group-hover:text-luxury-gold-champagne transition-colors">
            {product.name}
          </h3>

          <p className="text-[11px] text-luxury-ivory-muted line-clamp-1 mt-0.5 font-sans">
            {product.gemstones}
          </p>

          {/* Specifications row */}
          <div className="grid grid-cols-2 gap-1.5 mt-2.5 pt-2 border-t border-luxury-gold-muted/15 text-[10.5px] text-luxury-ivory-soft/75">
            <div>
              <span className="text-luxury-ivory-muted block text-[9.5px]">Gross Wt:</span>
              <span className="font-medium text-luxury-ivory">{product.grossWeight}</span>
            </div>
            <div className="text-right">
              <span className="text-luxury-ivory-muted block text-[9.5px]">Net Gold:</span>
              <span className="font-medium text-luxury-ivory">{product.netGoldWeight}</span>
            </div>
          </div>

          {/* Pricing & CTA */}
          <div className="mt-2.5 pt-2.5 border-t border-luxury-gold-muted/20 flex items-center justify-between">
            <div>
              <span className="text-[9.5px] uppercase tracking-wider text-luxury-ivory-muted block">Estimated Price</span>
              <span className="font-serif text-base sm:text-lg font-bold text-luxury-gold-champagne">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
            </div>

            <div className="w-7 h-7 rounded-full border border-luxury-gold-muted/40 group-hover:border-luxury-gold-champagne group-hover:bg-luxury-gold-champagne/10 flex items-center justify-center text-luxury-gold-champagne transition-all">
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};


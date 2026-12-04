import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, SlidersHorizontal, Search, RotateCcw } from 'lucide-react';
import { useJewellery } from '../../context/JewelleryContext';
import { JewelleryCard3D } from '../3d/JewelleryCard3D';

export const ProductCatalogue = () => {
  const { 
    products, 
    activeCategoryFilter, 
    setActiveCategoryFilter, 
    searchQuery, 
    setSearchQuery,
    setSelectedProduct 
  } = useJewellery();

  const [sortBy, setSortBy] = useState('featured'); // 'featured' | 'priceLow' | 'priceHigh' | 'weight'

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Category filter
        const matchCategory = activeCategoryFilter === 'all' || p.category === activeCategoryFilter;
        // Search query
        const query = searchQuery.trim().toLowerCase();
        const matchSearch = !query || 
          p.name.toLowerCase().includes(query) ||
          p.sku.toLowerCase().includes(query) ||
          p.metal.toLowerCase().includes(query) ||
          p.gemstones.toLowerCase().includes(query);

        return matchCategory && matchSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'priceLow') return a.price - b.price;
        if (sortBy === 'priceHigh') return b.price - a.price;
        if (sortBy === 'weight') {
          const wA = parseFloat(a.grossWeight) || 0;
          const wB = parseFloat(b.grossWeight) || 0;
          return wB - wA;
        }
        return 0; // featured order
      });
  }, [products, activeCategoryFilter, searchQuery, sortBy]);

  const CATEGORY_TABS = [
    { id: 'all', label: 'All Heirlooms' },
    { id: 'bridal', label: 'Bridal & Polki' },
    { id: 'necklaces', label: 'Gold Necklaces' },
    { id: 'solitaires', label: 'Solitaire Rings' },
    { id: 'bangles', label: 'Antique Bangles' },
    { id: 'earrings', label: 'Earrings & Jhumkas' },
    { id: 'silver', label: 'Sterling Silver' }
  ];

  return (
    <section id="catalogue" className="py-20 lg:py-28 bg-[#0C0C0E] border-t border-luxury-gold-muted/15 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-luxury-gold-champagne mb-3">
            <Sparkles className="w-3.5 h-3.5 text-luxury-gold-champagne" />
            <span>Interactive 3D Catalogue</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-luxury-ivory tracking-tight">
            The Haute Joaillerie Showcase
          </h2>
          <p className="text-xs sm:text-sm text-luxury-ivory-muted font-sans mt-3">
            Hover over any piece to experience dynamic 3D tilt, metallic illumination and real-time specifications.
          </p>
        </div>

        {/* Filter Tabs & Sort Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 mb-8 border-b border-luxury-gold-muted/20">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveCategoryFilter(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-medium uppercase tracking-wider whitespace-nowrap transition-all ${
                  activeCategoryFilter === tab.id
                    ? 'bg-gradient-to-r from-luxury-gold-antique to-luxury-gold-champagne text-luxury-black font-bold shadow-md'
                    : 'bg-luxury-black/60 border border-luxury-gold-muted/20 text-luxury-ivory-soft hover:border-luxury-gold-muted/50 hover:text-luxury-ivory'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Sort & Counter */}
          <div className="flex items-center justify-between sm:justify-end gap-4 text-xs">
            <span className="text-luxury-ivory-muted">
              Displaying <strong className="text-luxury-gold-champagne font-mono">{filteredProducts.length}</strong> creations
            </span>

            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-3.5 h-3.5 text-luxury-gold-champagne" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-luxury-charcoal border border-luxury-gold-muted/30 rounded-xl px-3 py-1.5 text-luxury-ivory text-xs focus:outline-none focus:border-luxury-gold-champagne cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="priceLow">Price: Low to High</option>
                <option value="priceHigh">Price: High to Low</option>
                <option value="weight">Gross Weight</option>
              </select>
            </div>
          </div>
        </div>

        {/* 3D Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
            {filteredProducts.map((product) => (
              <JewelleryCard3D
                key={product.id}
                product={product}
                onQuickView={setSelectedProduct}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 space-y-4">
            <Search className="w-12 h-12 text-luxury-gold-muted/30 mx-auto" />
            <h3 className="font-serif text-xl font-bold text-luxury-ivory">No matching jewellery pieces found</h3>
            <p className="text-xs text-luxury-ivory-muted max-w-sm mx-auto">
              We couldn't find items matching "{searchQuery}". Try searching for gold, polki, solitaire, or reset filters.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategoryFilter('all');
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-luxury-gold-champagne text-luxury-black font-bold text-xs uppercase tracking-wider"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset All Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
};


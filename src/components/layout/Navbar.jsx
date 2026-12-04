import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, 
  Heart, 
  Sun, 
  Moon, 
  Menu, 
  X, 
  Calculator, 
  QrCode, 
  Shield, 
  UserCheck, 
  Sparkles,
  ChevronDown,
  ShoppingBag,
  User,
  LogOut,
  Gem,
  Award,
  Calendar,
  Layers,
  Store,
  Compass
} from 'lucide-react';
import { useJewellery } from '../../context/JewelleryContext';

export const Navbar = () => {
  const { 
    theme, 
    toggleTheme, 
    currentRole, 
    setCurrentRole, 
    wishlist, 
    setIsWishlistOpen, 
    setIsCalculatorOpen, 
    setIsShowroomModalOpen,
    searchQuery,
    setSearchQuery,
    setActiveCategoryFilter
  } = useJewellery();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);

  const collectionsRef = useRef(null);
  const servicesRef = useRef(null);
  const profileRef = useRef(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (collectionsRef.current && !collectionsRef.current.contains(e.target)) {
        setCollectionsOpen(false);
      }
      if (servicesRef.current && !servicesRef.current.contains(e.target)) {
        setServicesOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleNavClick = (categoryId, anchorId) => {
    if (categoryId) {
      setActiveCategoryFilter(categoryId);
    }
    if (anchorId) {
      const el = document.getElementById(anchorId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
    setCollectionsOpen(false);
    setServicesOpen(false);
    setMobileMenuOpen(false);
  };

  const handleResetSession = () => {
    setCurrentRole('customer');
    setProfileDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-luxury-black/92 dark:bg-luxury-black/92 light:bg-luxury-cream-card/95 border-b border-luxury-gold-muted/20 transition-colors shadow-lg">
      <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 sm:h-24">
          
          {/* ================= 1. LEFT SIDE: BRAND LOGO & OLD ENGLISH TITLE (Nudged 10px Right) ================= */}
          <div className="flex items-center gap-3 pl-1 sm:pl-2.5">
            {/* Mobile Menu Hamburger */}
            <div className="flex items-center lg:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl text-luxury-ivory-soft hover:text-luxury-gold-champagne focus:outline-none"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

            {/* Clickable Brand Logo with the authentic KASHI Insignia */}
            <div 
              className="flex items-center gap-3 sm:gap-4 cursor-pointer group shrink-0 select-none"
              onClick={() => handleNavClick('all', 'hero')}
            >
              {/* Kashi Artwork Emblem Badge */}
              <div className="relative h-12 sm:h-14 md:h-16 w-auto flex items-center overflow-hidden rounded-xl border border-luxury-gold-champagne/50 shadow-luxury-glow p-0.5 bg-gradient-to-b from-[#241e17] to-[#12110e]">
                <img
                  src="/images/kashi-artwork.jpg"
                  alt="Kashi Haute Joaillerie Insignia"
                  className="h-full w-auto object-contain rounded-lg transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Brand Typography */}
              <div className="flex flex-col justify-center">
                <div className="flex items-baseline gap-2">
                  <span className="font-serif text-2xl sm:text-3xl md:text-[32px] font-bold tracking-[0.2em] uppercase gold-gradient-text leading-none drop-shadow-[0_2px_12px_rgba(229,196,131,0.45)]">
                    KASHI
                  </span>
                  <span className="text-[10px] sm:text-[11px] font-serif italic text-luxury-gold-muted font-normal tracking-wide">
                    Jewellers
                  </span>
                </div>
                <span className="text-[7.5px] sm:text-[8.5px] tracking-[0.34em] uppercase text-luxury-gold-muted font-sans font-medium mt-1">
                  By Gupta Jewellers • Estd 1974
                </span>
              </div>
            </div>
          </div>

          {/* ================= 2. CENTER: CLEAN & NEAT NAVIGATION LINKS ================= */}
          <nav className="hidden lg:flex items-center space-x-7 xl:space-x-9 text-xs font-medium uppercase tracking-[0.16em] text-luxury-ivory-soft">
            {/* Home */}
            <button
              onClick={() => handleNavClick('all', 'hero')}
              className="hover:text-luxury-gold-champagne transition-colors py-2"
            >
              Home
            </button>

            {/* Exhibition Pavilion */}
            <button
              onClick={() => handleNavClick(null, 'exhibition')}
              className="hover:text-luxury-gold-champagne transition-colors py-2 flex items-center gap-1.5"
            >
              <span>Exhibition</span>
              <span className="w-1.5 h-1.5 rounded-full bg-luxury-gold-champagne/80 animate-pulse-subtle" />
            </button>

            {/* Collections (Dropdown) */}
            <div 
              ref={collectionsRef} 
              className="relative"
              onMouseEnter={() => setCollectionsOpen(true)}
              onMouseLeave={() => setCollectionsOpen(false)}
            >
              <button
                onClick={() => setCollectionsOpen(!collectionsOpen)}
                className={`flex items-center gap-1.5 py-2 hover:text-luxury-gold-champagne transition-colors ${collectionsOpen ? 'text-luxury-gold-champagne' : ''}`}
              >
                <span>Collections</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${collectionsOpen ? 'rotate-180 text-luxury-gold-champagne' : 'text-luxury-ivory-muted'}`} />
              </button>

              {collectionsOpen && (
                <div className="absolute top-full left-0 w-64 rounded-2xl bg-[#141419]/95 border border-luxury-gold-muted/30 shadow-2xl p-2 z-50 backdrop-blur-xl animate-in fade-in duration-150">
                  <div className="px-3 py-1.5 text-[10px] font-mono uppercase text-luxury-gold-muted tracking-wider border-b border-luxury-gold-muted/15 mb-1">
                    Maison Jewellery
                  </div>
                  {[
                    { id: 'bridal', label: 'Bridal & Polki Sets', tag: 'Imperial' },
                    { id: 'necklaces', label: 'Royal Gold Necklaces', tag: '22K Temple' },
                    { id: 'solitaires', label: 'Certified Solitaires & Rings', tag: 'GIA/IGI' },
                    { id: 'bangles', label: 'Antique Bangles & Kadas', tag: 'Handmade' },
                    { id: 'earrings', label: 'Jhumkas & Chandbalis', tag: 'Heirloom' },
                    { id: 'silver', label: 'Pure Silver Art & Utensils', tag: '92.5 Sterling' },
                  ].map(item => (
                    <button
                      key={item.id}
                      onClick={() => handleNavClick(item.id, 'catalogue')}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between text-luxury-ivory hover:text-luxury-gold-champagne hover:bg-luxury-charcoal/70 transition-colors"
                    >
                      <span className="font-serif tracking-normal text-sm">{item.label}</span>
                      <span className="text-[10px] font-mono text-luxury-gold-muted font-normal">{item.tag}</span>
                    </button>
                  ))}
                  <div className="pt-1.5 mt-1 border-t border-luxury-gold-muted/15">
                    <button
                      onClick={() => handleNavClick('all', 'catalogue')}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-luxury-gold-champagne hover:bg-luxury-gold-champagne/10 transition-colors flex items-center justify-between"
                    >
                      <span>View Complete Catalogue</span>
                      <span>→</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Services (Dropdown) */}
            <div 
              ref={servicesRef} 
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                onClick={() => setServicesOpen(!servicesOpen)}
                className={`flex items-center gap-1.5 py-2 hover:text-luxury-gold-champagne transition-colors ${servicesOpen ? 'text-luxury-gold-champagne' : ''}`}
              >
                <span>Services</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${servicesOpen ? 'rotate-180 text-luxury-gold-champagne' : 'text-luxury-ivory-muted'}`} />
              </button>

              {servicesOpen && (
                <div className="absolute top-full left-0 w-72 rounded-2xl bg-[#141419]/95 border border-luxury-gold-muted/30 shadow-2xl p-2 z-50 backdrop-blur-xl animate-in fade-in duration-150">
                  <div className="px-3 py-1.5 text-[10px] font-mono uppercase text-luxury-gold-muted tracking-wider border-b border-luxury-gold-muted/15 mb-1">
                    Bespoke Salon Services
                  </div>
                  
                  <button
                    onClick={() => handleNavClick(null, 'three-showcase')}
                    className="w-full text-left px-3 py-2.5 rounded-xl text-xs flex items-center gap-3 text-luxury-ivory hover:text-luxury-gold-champagne hover:bg-luxury-charcoal/70 transition-colors"
                  >
                    <div className="w-7 h-7 rounded-lg bg-luxury-gold-champagne/15 border border-luxury-gold-champagne/30 flex items-center justify-center text-luxury-gold-champagne shrink-0">
                      <Sparkles className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="font-semibold text-luxury-ivory">3D Bespoke Simulator</div>
                      <div className="text-[10px] text-luxury-ivory-muted lowercase tracking-normal">Real-time diamond & metal customizer</div>
                    </div>
                  </button>

                  <button
                    onClick={() => { setIsCalculatorOpen(true); setServicesOpen(false); }}
                    className="w-full text-left px-3 py-2.5 rounded-xl text-xs flex items-center gap-3 text-luxury-ivory hover:text-luxury-gold-champagne hover:bg-luxury-charcoal/70 transition-colors"
                  >
                    <div className="w-7 h-7 rounded-lg bg-luxury-gold-champagne/15 border border-luxury-gold-champagne/30 flex items-center justify-center text-luxury-gold-champagne shrink-0">
                      <Calculator className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="font-semibold text-luxury-ivory">Gold & Silver Calculator</div>
                      <div className="text-[10px] text-luxury-ivory-muted lowercase tracking-normal">Live board rate & making charge breakdown</div>
                    </div>
                  </button>

                  <button
                    onClick={() => { setIsShowroomModalOpen(true); setServicesOpen(false); }}
                    className="w-full text-left px-3 py-2.5 rounded-xl text-xs flex items-center gap-3 text-luxury-ivory hover:text-luxury-gold-champagne hover:bg-luxury-charcoal/70 transition-colors"
                  >
                    <div className="w-7 h-7 rounded-lg bg-luxury-gold-champagne/15 border border-luxury-gold-champagne/30 flex items-center justify-center text-luxury-gold-champagne shrink-0">
                      <QrCode className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="font-semibold text-luxury-ivory">In-Store QR Digital Showroom</div>
                      <div className="text-[10px] text-luxury-ivory-muted lowercase tracking-normal">Table-side vault request simulation</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleNavClick(null, 'boutique')}
                    className="w-full text-left px-3 py-2.5 rounded-xl text-xs flex items-center gap-3 text-luxury-ivory hover:text-luxury-gold-champagne hover:bg-luxury-charcoal/70 transition-colors"
                  >
                    <div className="w-7 h-7 rounded-lg bg-luxury-gold-champagne/15 border border-luxury-gold-champagne/30 flex items-center justify-center text-luxury-gold-champagne shrink-0">
                      <Store className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="font-semibold text-luxury-ivory">Flagship Boutiques</div>
                      <div className="text-[10px] text-luxury-ivory-muted lowercase tracking-normal">Varanasi & New Delhi VIP salon viewings</div>
                    </div>
                  </button>
                </div>
              )}
            </div>
          </nav>

          {/* ================= 3. RIGHT SIDE: NEAT CONTROLS (Search, Theme, Wishlist, Bag, Profile) ================= */}
          <div className="flex items-center space-x-2 sm:space-x-3.5 pr-1">
            
            {/* Search Input Bar (Expandable & Elegant) */}
            <div className="relative">
              <div className={`hidden sm:flex items-center transition-all duration-300 ${isSearchExpanded ? 'w-56' : 'w-40 xl:w-48'}`}>
                <input
                  type="text"
                  placeholder="Search jewels, SKU..."
                  value={searchQuery}
                  onFocus={() => setIsSearchExpanded(true)}
                  onBlur={() => setIsSearchExpanded(false)}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-luxury-black/70 border border-luxury-gold-muted/30 focus:border-luxury-gold-champagne rounded-full pl-9 pr-3.5 py-1.5 text-xs text-luxury-ivory placeholder:text-luxury-ivory-muted/60 focus:outline-none transition-all shadow-inner"
                />
                <Search className="w-3.5 h-3.5 text-luxury-ivory-muted absolute left-3 top-2.5 pointer-events-none" />
              </div>
            </div>

            {/* Dark / Light Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-full hover:bg-luxury-charcoal text-luxury-ivory-soft hover:text-luxury-gold-champagne transition-colors"
              aria-label="Toggle theme"
              title="Toggle Dark / Light Mode"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Wishlist Icon */}
            <button
              onClick={() => setIsWishlistOpen(true)}
              className="relative p-2.5 rounded-full hover:bg-luxury-charcoal text-luxury-ivory-soft hover:text-luxury-ivory transition-colors"
              aria-label="Saved Wishlist"
              title="Curated Wishlist"
            >
              <Heart className="w-4 h-4 hover:text-red-400" />
              {wishlist.length > 0 && (
                <span className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-luxury-gold-champagne text-luxury-black text-[10px] font-bold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart / Showroom Bag Icon */}
            <button
              onClick={() => setIsWishlistOpen(true)}
              className="relative p-2.5 rounded-full hover:bg-luxury-charcoal text-luxury-ivory-soft hover:text-luxury-gold-champagne transition-colors"
              aria-label="Showroom Bag"
              title="Viewing Bag & Showroom Inquiries"
            >
              <ShoppingBag className="w-4 h-4" />
              {wishlist.length > 0 && (
                <span className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-luxury-gold-antique text-luxury-black text-[10px] font-bold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Profile Dropdown Icon (All-in-One Menu: Profile, Calculator, QR Code, Roles, Logout) */}
            <div ref={profileRef} className="relative">
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className={`p-2 rounded-full border transition-all flex items-center justify-center ${
                  profileDropdownOpen
                    ? 'border-luxury-gold-champagne bg-luxury-gold-champagne/15 text-luxury-gold-champagne shadow-luxury-glow'
                    : 'border-luxury-gold-muted/40 hover:border-luxury-gold-champagne bg-luxury-charcoal/80 text-luxury-ivory-soft hover:text-luxury-ivory'
                }`}
                aria-label="Patron Profile & Navigation"
                title="Profile & Workspace Navigator"
              >
                <User className="w-4 h-4" />
              </button>

              {/* Profile Dropdown Content */}
              {profileDropdownOpen && (
                <div className="absolute right-0 mt-3 w-64 rounded-2xl bg-[#141419]/98 border border-luxury-gold-muted/40 shadow-2xl py-2.5 z-50 text-xs backdrop-blur-2xl animate-in fade-in duration-150">
                  {/* Profile Header */}
                  <div className="px-4 py-2 border-b border-luxury-gold-muted/15 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-luxury-gold-antique to-luxury-gold-champagne text-luxury-black font-bold flex items-center justify-center font-serif text-sm">
                      GJ
                    </div>
                    <div>
                      <div className="font-serif font-bold text-luxury-ivory">VIP Royal Guest</div>
                      <div className="text-[10px] text-luxury-gold-champagne uppercase font-mono tracking-wider">
                        {currentRole === 'customer' ? 'Boutique Client' : currentRole === 'salesman' ? 'Floor Gemologist' : 'Enterprise Admin'}
                      </div>
                    </div>
                  </div>

                  {/* Section 1: Utilities */}
                  <div className="py-1">
                    <button
                      onClick={() => {
                        setIsCalculatorOpen(true);
                        setProfileDropdownOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 flex items-center gap-2.5 text-luxury-ivory hover:text-luxury-gold-champagne hover:bg-luxury-charcoal/60 transition-colors"
                    >
                      <Calculator className="w-3.5 h-3.5 text-luxury-gold-champagne" />
                      <span>Metal Price Calculator</span>
                    </button>

                    <button
                      onClick={() => {
                        setIsShowroomModalOpen(true);
                        setProfileDropdownOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 flex items-center gap-2.5 text-luxury-ivory hover:text-luxury-gold-champagne hover:bg-luxury-charcoal/60 transition-colors"
                    >
                      <QrCode className="w-3.5 h-3.5 text-luxury-gold-champagne" />
                      <span>QR Showroom Terminal</span>
                    </button>
                  </div>

                  {/* Section 2: Role Switcher */}
                  <div className="pt-1.5 mt-1 border-t border-luxury-gold-muted/15">
                    <div className="px-4 py-1 text-[9px] uppercase font-mono tracking-widest text-luxury-gold-muted">
                      Switch Role View
                    </div>

                    <button
                      onClick={() => {
                        setCurrentRole('customer');
                        setProfileDropdownOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 flex items-center justify-between hover:bg-luxury-charcoal/60 transition-colors ${
                        currentRole === 'customer' ? 'text-luxury-gold-champagne font-bold' : 'text-luxury-ivory'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-400" />
                        <span>Customer Storefront</span>
                      </div>
                      {currentRole === 'customer' && <span className="text-[10px] text-luxury-gold-champagne">Active</span>}
                    </button>

                    <button
                      onClick={() => {
                        setCurrentRole('salesman');
                        setProfileDropdownOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 flex items-center justify-between hover:bg-luxury-charcoal/60 transition-colors ${
                        currentRole === 'salesman' ? 'text-blue-400 font-bold' : 'text-luxury-ivory'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <UserCheck className="w-3.5 h-3.5 text-blue-400" />
                        <span>Salesman Tablet</span>
                      </div>
                      {currentRole === 'salesman' && <span className="text-[10px] text-blue-400">Active</span>}
                    </button>

                    <button
                      onClick={() => {
                        setCurrentRole('admin');
                        setProfileDropdownOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 flex items-center justify-between hover:bg-luxury-charcoal/60 transition-colors ${
                        currentRole === 'admin' ? 'text-purple-400 font-bold' : 'text-luxury-ivory'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Shield className="w-3.5 h-3.5 text-purple-400" />
                        <span>Admin Enterprise Suite</span>
                      </div>
                      {currentRole === 'admin' && <span className="text-[10px] text-purple-400">Active</span>}
                    </button>
                  </div>

                  {/* Section 3: Reset / Logout */}
                  <div className="pt-1.5 mt-1 border-t border-luxury-gold-muted/15">
                    <button
                      onClick={handleResetSession}
                      className="w-full text-left px-4 py-2 flex items-center gap-2 text-red-400 hover:bg-red-500/10 transition-colors text-[11px]"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Logout / Reset Session</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>

        {/* ================= 4. MOBILE DROPDOWN ACCORDION ================= */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-luxury-gold-muted/20 space-y-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search jewellery..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-luxury-black/80 border border-luxury-gold-muted/30 rounded-xl pl-9 pr-3 py-2 text-xs text-luxury-ivory"
              />
              <Search className="w-4 h-4 text-luxury-ivory-muted absolute left-3 top-2.5" />
            </div>

            <div className="flex flex-col space-y-2 text-xs font-semibold uppercase tracking-wider text-luxury-ivory">
              <button 
                onClick={() => handleNavClick('all', 'hero')}
                className="text-left py-2 px-2 hover:text-luxury-gold-champagne"
              >
                Home
              </button>

              <div className="text-[10px] text-luxury-gold-muted pt-2 px-2 uppercase font-mono">Collections</div>
              <button 
                onClick={() => handleNavClick('bridal', 'catalogue')}
                className="text-left py-1.5 px-3 text-luxury-ivory-soft hover:text-luxury-gold-champagne"
              >
                Bridal & Polki Sets
              </button>
              <button 
                onClick={() => handleNavClick('necklaces', 'catalogue')}
                className="text-left py-1.5 px-3 text-luxury-ivory-soft hover:text-luxury-gold-champagne"
              >
                Royal Gold Necklaces
              </button>
              <button 
                onClick={() => handleNavClick('solitaires', 'catalogue')}
                className="text-left py-1.5 px-3 text-luxury-ivory-soft hover:text-luxury-gold-champagne"
              >
                Certified Solitaires
              </button>
              <button 
                onClick={() => handleNavClick('bangles', 'catalogue')}
                className="text-left py-1.5 px-3 text-luxury-ivory-soft hover:text-luxury-gold-champagne"
              >
                Antique Bangles & Kadas
              </button>
              <button 
                onClick={() => handleNavClick('silver', 'catalogue')}
                className="text-left py-1.5 px-3 text-luxury-ivory-soft hover:text-luxury-gold-champagne"
              >
                Sterling Silver Heirlooms
              </button>

              <div className="text-[10px] text-luxury-gold-muted pt-2 px-2 uppercase font-mono">Services</div>
              <button 
                onClick={() => handleNavClick(null, 'three-showcase')}
                className="text-left py-1.5 px-3 text-luxury-gold-champagne flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                3D Bespoke Simulator
              </button>
              <button 
                onClick={() => { setIsCalculatorOpen(true); setMobileMenuOpen(false); }}
                className="text-left py-1.5 px-3 text-luxury-ivory-soft hover:text-luxury-gold-champagne flex items-center gap-1.5"
              >
                <Calculator className="w-3.5 h-3.5" />
                Price Calculator
              </button>
              <button 
                onClick={() => { setIsShowroomModalOpen(true); setMobileMenuOpen(false); }}
                className="text-left py-1.5 px-3 text-luxury-ivory-soft hover:text-luxury-gold-champagne flex items-center gap-1.5"
              >
                <QrCode className="w-3.5 h-3.5" />
                QR Showroom Code
              </button>
              <button 
                onClick={() => handleNavClick(null, 'boutique')}
                className="text-left py-1.5 px-3 text-luxury-ivory-soft hover:text-luxury-gold-champagne"
              >
                Boutique Locations
              </button>
            </div>
          </div>
        )}

      </div>
    </header>
  );
};

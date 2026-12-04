import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Maximize2,
  X,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Gem,
  Eye
} from 'lucide-react';
import { useJewellery } from '../../context/JewelleryContext';

const EXHIBITION_INSTALLATIONS = [
  {
    id: 'exhibit-1',
    hall: 'PAVILION I • SCULPTURAL NOIR',
    title: 'The Bas-Relief Emerald Empress',
    subtitle: 'Colombian Emeralds on Matte Noir Portrait Plinth',
    image: '/images/exhibition/exhibition-black-sculpture.jpg',
    fallback: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1400&auto=format&fit=crop',
    specs: {
      carats: '38.50 Carats Cushion Emeralds',
      diamonds: '14.20 Carats Marquise GIA F/VVS1',
      metal: '18K White Gold & Noir Sculpture Base'
    },
    jewelryTarget: { x: 50, y: 56 },
    lighting: {
      theme: 'emerald',
      beamCore: 'rgba(244, 251, 247, 0.90)',
      beamMid: 'rgba(52, 211, 153, 0.28)',
      beamEdge: 'rgba(16, 185, 129, 0.08)',
      ambientGlow: 'rgba(52, 211, 153, 0.22)',
      fixtureRim: '#A7F3D0'
    },
    curatorNote: 'An avant-garde installation inspired by neoclassical bas-relief sculpture. The emerald necklace and matching drops rest seamlessly carved into the silhouette of a black marble muse.'
  },
  {
    id: 'exhibit-2',
    hall: 'PAVILION II • ARCHITECTURAL PLINTHS',
    title: 'Cobalt Geometric Tiara Assemblage',
    subtitle: 'Diamond Crown Rings on Floating Ultramarine Cubes',
    image: '/images/exhibition/exhibition-cobalt-cubes.jpg',
    fallback: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=1400&auto=format&fit=crop',
    specs: {
      carats: 'Aqua-Blue Pear Tourmaline (4.80 cts)',
      diamonds: '8.40 Carats Round Brilliant Platinum Rings',
      metal: 'Platinum 950 & Natural Basra Pearls'
    },
    jewelryTarget: { x: 50, y: 45 },
    lighting: {
      theme: 'sapphire-diamond',
      beamCore: 'rgba(248, 250, 252, 0.92)',
      beamMid: 'rgba(96, 165, 250, 0.25)',
      beamEdge: 'rgba(59, 130, 246, 0.06)',
      ambientGlow: 'rgba(96, 165, 250, 0.20)',
      fixtureRim: '#93C5FD'
    },
    curatorNote: 'Defying gravity across Yves Klein cobalt-blue cubist plinths, three crown-like diamond rings ascend into space with hanging Basra pearls.'
  },
  {
    id: 'exhibit-3',
    hall: 'PAVILION II • ARCHITECTURAL PLINTHS',
    title: 'Nacres & Cylindres d’Émeraude',
    subtitle: 'Fan-Shaped Mother-of-Pearl on Forest Velvet Columns',
    image: '/images/exhibition/exhibition-emerald-cylinders.jpg',
    fallback: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1400&auto=format&fit=crop',
    specs: {
      carats: 'Natural Iridescent Mother-of-Pearl',
      diamonds: '0.85 Carats Brilliant Diamond Accents',
      metal: '18K Rose Gold (Au750)'
    },
    jewelryTarget: { x: 50, y: 55 },
    lighting: {
      theme: 'pearl-rosegold',
      beamCore: 'rgba(255, 253, 249, 0.90)',
      beamMid: 'rgba(251, 207, 232, 0.25)',
      beamEdge: 'rgba(244, 114, 182, 0.06)',
      ambientGlow: 'rgba(253, 230, 138, 0.20)',
      fixtureRim: '#FDE68A'
    },
    curatorNote: 'Geometric fan silhouettes crafted from lustrous nacre rest upon forest-green velvet pedestals, casting warm reflections in gallery lighting.'
  },
  {
    id: 'exhibit-4',
    hall: 'PAVILION I • SCULPTURAL NOIR',
    title: 'The Gilded Pantheon Mannequin',
    subtitle: 'Hammered 22K Gold Coin Suite on Forest Green Bust',
    image: '/images/exhibition/exhibition-emerald-bust.jpg',
    fallback: 'https://images.unsplash.com/photo-1611591475870-b184f475fdf9?q=80&w=1400&auto=format&fit=crop',
    specs: {
      carats: 'Solid 22K Yellow Gold (916 BIS)',
      weight: '82.40 Grams Total Net Gold Weight',
      metal: 'Fine Artisan Hand-Chased Coins'
    },
    jewelryTarget: { x: 50, y: 50 },
    lighting: {
      theme: 'museum-gold',
      beamCore: 'rgba(255, 251, 235, 0.90)',
      beamMid: 'rgba(245, 158, 11, 0.28)',
      beamEdge: 'rgba(217, 119, 6, 0.07)',
      ambientGlow: 'rgba(245, 158, 11, 0.24)',
      fixtureRim: '#FCD34D'
    },
    curatorNote: 'Echoing classical antiquity, hand-forged 22K gold coin discs drape with natural rhythm across an emerald matte bust on a Carrara roundel.'
  },
  {
    id: 'exhibit-5',
    hall: 'PAVILION III • ELEMENTAL EARTH',
    title: 'Obsidian Rock & Pure Water Drop',
    subtitle: 'Linear Diamond Pendant Suspended Over Volcanic Shards',
    image: '/images/exhibition/exhibition-obsidian-rock.jpg',
    fallback: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=1400&auto=format&fit=crop',
    specs: {
      carats: 'Graduated Triple Diamond Drop (2.10 cts)',
      diamonds: 'D-Color Internally Flawless Diamonds',
      metal: '18K Yellow Gold Tuning Fork Pendant'
    },
    jewelryTarget: { x: 50, y: 48 },
    lighting: {
      theme: 'flawless-diamond',
      beamCore: 'rgba(255, 255, 255, 0.94)',
      beamMid: 'rgba(226, 232, 240, 0.28)',
      beamEdge: 'rgba(148, 163, 184, 0.07)',
      ambientGlow: 'rgba(241, 245, 249, 0.22)',
      fixtureRim: '#E2E8F0'
    },
    curatorNote: 'A three-stone graduated diamond drop suspended against rugged volcanic obsidian rock and translucent azure tides.'
  },
  {
    id: 'exhibit-6',
    hall: 'PAVILION III • ELEMENTAL EARTH',
    title: 'Aquamarine & Driftwood Surge',
    subtitle: 'Raw Sea-Glass Aquamarines on Ocean Driftwood & Black Sand',
    image: '/images/exhibition/exhibition-ocean-aquamarine.jpg',
    fallback: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1400&auto=format&fit=crop',
    specs: {
      carats: 'Untreated Raw Aquamarine Crystals (28.0 cts)',
      metal: 'Solid 18K Yellow Gold Hand-Bent Torque Cuff',
      origin: 'Kashmir Alpine Beryl Veins'
    },
    jewelryTarget: { x: 50, y: 52 },
    lighting: {
      theme: 'alpine-aquamarine',
      beamCore: 'rgba(240, 253, 250, 0.90)',
      beamMid: 'rgba(45, 212, 191, 0.26)',
      beamEdge: 'rgba(13, 148, 136, 0.07)',
      ambientGlow: 'rgba(45, 212, 191, 0.22)',
      fixtureRim: '#99F6E4'
    },
    curatorNote: 'Twin uncut aquamarines in their untouched crystalline state, mounted upon a hand-burnished gold torque cuff resting on wave-sculpted driftwood.'
  },
  {
    id: 'exhibit-7',
    hall: 'PAVILION I • SCULPTURAL NOIR',
    title: 'Burmese Ruby Monolith',
    subtitle: 'Imperial Pigeon-Blood Choker on Charcoal Stone Plinth',
    image: '/images/exhibition/exhibition-ruby-pedestal.jpg',
    fallback: '/images/categories/cat-necklace.jpg',
    specs: {
      carats: 'Unheated Burmese Rubies (22.5 cts)',
      diamonds: '11.80 cts Syndicate Polki Diamonds',
      metal: '22K Antique Yellow Gold'
    },
    jewelryTarget: { x: 50, y: 54 },
    lighting: {
      theme: 'burmese-ruby',
      beamCore: 'rgba(255, 241, 242, 0.90)',
      beamMid: 'rgba(244, 63, 94, 0.26)',
      beamEdge: 'rgba(190, 18, 60, 0.07)',
      ambientGlow: 'rgba(244, 63, 94, 0.22)',
      fixtureRim: '#FDA4AF'
    },
    curatorNote: 'An imperial choker of unheated Burmese rubies exhibiting intense pigeon-blood fluorescence, displayed on a monolithic charcoal plinth.'
  },
  {
    id: 'exhibit-8',
    hall: 'PAVILION II • ARCHITECTURAL PLINTHS',
    title: 'Carrara Diamond Pavé Cylinder',
    subtitle: '18K White Gold Diamond Pavé Cuff on Sculptural Marble',
    image: '/images/exhibition/exhibition-diamond-marble.jpg',
    fallback: '/images/categories/cat-rings.jpg',
    specs: {
      carats: '16.40 Carats Round Brilliant Diamonds',
      clarity: 'VVS+ Clarity / E-F Color Grading',
      metal: '18K White Gold (Au750)'
    },
    jewelryTarget: { x: 50, y: 52 },
    lighting: {
      theme: 'carrara-diamond',
      beamCore: 'rgba(255, 255, 255, 0.94)',
      beamMid: 'rgba(219, 234, 254, 0.26)',
      beamEdge: 'rgba(147, 197, 253, 0.06)',
      ambientGlow: 'rgba(219, 234, 254, 0.20)',
      fixtureRim: '#E0E7FF'
    },
    curatorNote: 'Over seven hundred hand-set pavé diamonds form an unbroken ribbon of light across an articulated cuff, presented upon a honed Carrara marble cylinder.'
  }
];

export const ExhibitionSection = () => {
  const { setIsShowroomModalOpen } = useJewellery();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [lightboxExhibit, setLightboxExhibit] = useState(null);
  const cardContainerRef = useRef(null);
  const [cardDimensions, setCardDimensions] = useState({ width: 1200, height: 620 });

  // Dynamically measure the card dimensions on mount and resize
  useEffect(() => {
    if (!cardContainerRef.current) return;
    const updateDims = () => {
      if (cardContainerRef.current) {
        const rect = cardContainerRef.current.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          setCardDimensions({ width: rect.width, height: rect.height });
        }
      }
    };
    updateDims();
    const ro = new ResizeObserver(updateDims);
    ro.observe(cardContainerRef.current);
    return () => ro.disconnect();
  }, []);

  // Auto-scroll through exhibition installations every 5.5 seconds (pauses on hover)
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % EXHIBITION_INSTALLATIONS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const current = EXHIBITION_INSTALLATIONS[currentIndex];
  const lighting = current.lighting || EXHIBITION_INSTALLATIONS[0].lighting;

  // 1. Intelligent Jewelry Position Detection Priority:
  // Priority 1: Automatically detect visible jewelry object focal point via client-side luminance/saliency analysis
  // Priority 2: Use detected center/focal point (or curated ground-truth jewelry focal point)
  // Priority 3: Fallback target: horizontal center of card, 30px above bottom edge
  const [detectedFocalPoint, setDetectedFocalPoint] = useState(
    current.jewelryTarget || null
  );

  useEffect(() => {
    // If the installation metadata provides a verified jewelry focal point, prioritize it
    if (current.jewelryTarget?.x != null && current.jewelryTarget?.y != null) {
      setDetectedFocalPoint(current.jewelryTarget);
      return;
    }

    // Automatically analyze the image to detect the visible jewelry object's center of mass
    let isCancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = current.image;

    img.onload = () => {
      if (isCancelled) return;
      try {
        const sampleSize = 64;
        const canvas = document.createElement('canvas');
        canvas.width = sampleSize;
        canvas.height = sampleSize;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          setDetectedFocalPoint(null);
          return;
        }
        ctx.drawImage(img, 0, 0, sampleSize, sampleSize);
        const imgData = ctx.getImageData(0, 0, sampleSize, sampleSize).data;

        let totalWeight = 0;
        let weightedX = 0;
        let weightedY = 0;

        for (let y = 0; y < sampleSize; y++) {
          for (let x = 0; x < sampleSize; x++) {
            const idx = (y * sampleSize + x) * 4;
            const r = imgData[idx];
            const g = imgData[idx + 1];
            const b = imgData[idx + 2];
            const a = imgData[idx + 3];

            if (a > 50) {
              const lum = 0.299 * r + 0.587 * g + 0.114 * b;
              const chroma = Math.max(r, g, b) - Math.min(r, g, b);
              if (lum > 70 || chroma > 35) {
                const weight = Math.pow(lum / 255, 2) + (chroma / 255);
                totalWeight += weight;
                weightedX += x * weight;
                weightedY += y * weight;
              }
            }
          }
        }

        if (totalWeight > 12) {
          const fx = (weightedX / totalWeight / sampleSize) * 100;
          const fy = (weightedY / totalWeight / sampleSize) * 100;
          setDetectedFocalPoint({ x: Math.round(fx), y: Math.round(fy) });
        } else {
          setDetectedFocalPoint(null); // Fallback to Priority 3
        }
      } catch {
        setDetectedFocalPoint(null); // Fallback to Priority 3
      }
    };

    img.onerror = () => {
      if (!isCancelled) setDetectedFocalPoint(null);
    };

    return () => {
      isCancelled = true;
    };
  }, [current.id, current.image, current.jewelryTarget]);

  // Target coordinates resolution:
  // Detected jewelry focal point -> relative to card dimensions
  // Non-detected fallback -> horizontal center, 30px above bottom edge
  const hasJewelry = detectedFocalPoint?.x != null && detectedFocalPoint?.y != null;

  const targetX = hasJewelry
    ? (detectedFocalPoint.x / 100) * cardDimensions.width
    : cardDimensions.width / 2;

  const targetY = hasJewelry
    ? (detectedFocalPoint.y / 100) * cardDimensions.height
    : Math.max(0, cardDimensions.height - 30);

  // 2. Non-negotiable Light Source Origins: Extreme TOP-LEFT and TOP-RIGHT corners of the card
  const leftOrigin = { x: 10, y: 10 };
  const rightOrigin = { x: Math.max(leftOrigin.x + 60, cardDimensions.width - 10), y: 10 };

  // 3. Exact diagonal beam trajectories pointing inward and downward to shared convergence target
  const dxLeft = targetX - leftOrigin.x;
  const dyLeft = targetY - leftOrigin.y;
  const distLeft = Math.hypot(dxLeft, dyLeft);
  const angleLeft = distLeft > 0 ? (Math.atan2(dxLeft, dyLeft) * 180) / Math.PI : 45;

  const dxRight = targetX - rightOrigin.x;
  const dyRight = targetY - rightOrigin.y;
  const distRight = Math.hypot(dxRight, dyRight);
  const angleRight = distRight > 0 ? (Math.atan2(dxRight, dyRight) * 180) / Math.PI : -45;

  // Theatrical sweep parameters: smooth movement from upwards to downwards and downwards to upwards
  const sweepAngle = 3.8; // degrees
  const deltaY = Math.min(50, Math.max(25, distLeft * Math.tan((sweepAngle * Math.PI) / 180)));

  // Aperture and volumetric beam geometry calculations
  const wLens = 6;
  const dTargetLeft = distLeft + 20;
  const wCoreLeft = Math.min(52, Math.max(26, distLeft * 0.055));
  const wHazeLeft = Math.min(105, Math.max(52, distLeft * 0.11));

  const dTargetRight = distRight + 20;
  const wCoreRight = Math.min(52, Math.max(26, distRight * 0.055));
  const wHazeRight = Math.min(105, Math.max(52, distRight * 0.11));

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + EXHIBITION_INSTALLATIONS.length) % EXHIBITION_INSTALLATIONS.length);
  };

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % EXHIBITION_INSTALLATIONS.length);
  };

  return (
    <section
      id="exhibition"
      className="py-16 sm:py-24 bg-[#08080A] text-luxury-ivory relative overflow-hidden border-t border-luxury-gold-muted/20 select-none"
    >
      {/* Background ambient gallery glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[350px] bg-luxury-gold-champagne/4 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 relative z-10">

        {/* ================= Header ================= */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8 sm:mb-10 pb-5 border-b border-luxury-gold-muted/20">
          <div>
            <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.28em] text-luxury-gold-champagne mb-2">
              <Sparkles className="w-3.5 h-3.5 text-luxury-gold-champagne" />
              <span>Haute Joaillerie Exhibition • Salon 2026</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-luxury-ivory">
              The Curated <span className="text-luxury-gold-champagne font-serif italic font-normal">Exhibition</span> Pavilion
            </h2>
          </div>

          {/* Slide Counter & Prev/Next Arrows */}
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs text-luxury-ivory-muted tracking-widest">
              0{currentIndex + 1} <span className="text-luxury-gold-muted/50">/ 0{EXHIBITION_INSTALLATIONS.length}</span>
            </span>

            <div className="flex items-center gap-2">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full border border-luxury-gold-champagne/40 hover:border-luxury-gold-champagne text-luxury-ivory hover:text-luxury-gold-champagne flex items-center justify-center transition-all bg-luxury-black/70 hover:bg-luxury-gold-champagne/10 backdrop-blur-sm"
                aria-label="Previous exhibition installation"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={next}
                className="w-10 h-10 rounded-full border border-luxury-gold-champagne/40 hover:border-luxury-gold-champagne text-luxury-ivory hover:text-luxury-gold-champagne flex items-center justify-center transition-all bg-luxury-black/70 hover:bg-luxury-gold-champagne/10 backdrop-blur-sm"
                aria-label="Next exhibition installation"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* ================= FULL-LENGTH CAROUSEL WITH MINIMAL OVERLAID TEXT ================= */}
        <div
          ref={cardContainerRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative w-full h-[460px] sm:h-[540px] lg:h-[620px] xl:h-[660px] rounded-3xl overflow-hidden border border-luxury-gold-champagne/40 shadow-[0_20px_50px_rgba(0,0,0,0.85)] bg-black"
        >
          {/* Full-Length Artwork Image with Smooth Crossfade & Zoom */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 w-full h-full"
            >
              <motion.img
                src={current.image}
                alt={current.title}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = current.fallback;
                }}
                initial={{ scale: 1.0 }}
                animate={{ scale: 1.05 }}
                transition={{
                  duration: 6,
                  ease: [0.25, 0.1, 0.25, 1],
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
                className="w-full h-full object-cover filter brightness-[0.92] contrast-[1.05]"
              />

              {/* Seamless Dark Gradient Scrim (Protects minimal text readability without blocking the artwork) */}
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/35 to-transparent pointer-events-none" />
              <div className="absolute inset-y-0 left-0 w-full sm:w-[65%] lg:w-[50%] bg-gradient-to-r from-luxury-black/85 via-luxury-black/45 to-transparent pointer-events-none" />
            </motion.div>
          </AnimatePresence>

          {/* ================= THEATRICAL EXHIBITION SPOTLIGHTS (STRICT TOP CORNERS -> CONVERGING TARGET) ================= */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden z-15 mix-blend-screen">
            <svg
              viewBox={`0 0 ${cardDimensions.width} ${cardDimensions.height}`}
              className="absolute inset-0 w-full h-full"
            >
              <defs>
                {/* Left Spotlight Core Focused Beam Gradient */}
                <linearGradient
                  id="leftBeamCoreGrad"
                  x1="0"
                  y1="16"
                  x2="0"
                  y2={dTargetLeft}
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor={lighting.beamCore} stopOpacity="0.88" />
                  <stop offset="14%" stopColor={lighting.beamCore} stopOpacity="0.65" />
                  <stop offset="42%" stopColor={lighting.beamMid} stopOpacity="0.30" />
                  <stop offset="78%" stopColor={lighting.beamEdge} stopOpacity="0.08" />
                  <stop offset="100%" stopColor={lighting.beamEdge} stopOpacity="0" />
                </linearGradient>

                {/* Left Spotlight Soft Atmospheric Haze Gradient */}
                <linearGradient
                  id="leftBeamHazeGrad"
                  x1="0"
                  y1="16"
                  x2="0"
                  y2={dTargetLeft}
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor={lighting.beamMid} stopOpacity="0.45" />
                  <stop offset="28%" stopColor={lighting.beamMid} stopOpacity="0.22" />
                  <stop offset="76%" stopColor={lighting.beamEdge} stopOpacity="0.06" />
                  <stop offset="100%" stopColor={lighting.beamEdge} stopOpacity="0" />
                </linearGradient>

                {/* Right Spotlight Core Focused Beam Gradient */}
                <linearGradient
                  id="rightBeamCoreGrad"
                  x1="0"
                  y1="16"
                  x2="0"
                  y2={dTargetRight}
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor={lighting.beamCore} stopOpacity="0.88" />
                  <stop offset="14%" stopColor={lighting.beamCore} stopOpacity="0.65" />
                  <stop offset="42%" stopColor={lighting.beamMid} stopOpacity="0.30" />
                  <stop offset="78%" stopColor={lighting.beamEdge} stopOpacity="0.08" />
                  <stop offset="100%" stopColor={lighting.beamEdge} stopOpacity="0" />
                </linearGradient>

                {/* Right Spotlight Soft Atmospheric Haze Gradient */}
                <linearGradient
                  id="rightBeamHazeGrad"
                  x1="0"
                  y1="16"
                  x2="0"
                  y2={dTargetRight}
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor={lighting.beamMid} stopOpacity="0.45" />
                  <stop offset="28%" stopColor={lighting.beamMid} stopOpacity="0.22" />
                  <stop offset="76%" stopColor={lighting.beamEdge} stopOpacity="0.06" />
                  <stop offset="100%" stopColor={lighting.beamEdge} stopOpacity="0" />
                </linearGradient>

                {/* Target Convergence Illumination Glow */}
                <radialGradient
                  id="targetConvergenceGlow"
                  cx="50%"
                  cy="50%"
                  r="50%"
                >
                  <stop offset="0%" stopColor={lighting.beamCore} stopOpacity="0.75" />
                  <stop offset="35%" stopColor={lighting.ambientGlow} stopOpacity="0.42" />
                  <stop offset="75%" stopColor={lighting.beamEdge} stopOpacity="0.10" />
                  <stop offset="100%" stopColor={lighting.beamEdge} stopOpacity="0" />
                </radialGradient>

                {/* Soft Atmospheric Blur Filters */}
                <filter id="coreBeamBlur" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="5" />
                </filter>
                <filter id="wideAtmosphereBlur" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="14" />
                </filter>
                <filter id="pencilSpineBlur" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="1.5" />
                </filter>
              </defs>

              {/* ================= SPOTLIGHT 1: EXTREME TOP-LEFT CORNER ================= */}
              {/* Ceiling Corner Mount Bracket (Anchored directly to extreme top-left corner) */}
              <g className="pointer-events-none">
                <polygon
                  points="0,0 26,0 20,8 8,20 0,26"
                  fill="#16161D"
                  stroke="#363646"
                  strokeWidth="0.8"
                />
                <circle cx="7" cy="7" r="2.5" fill="#D4AF37" stroke="#997A15" strokeWidth="0.5" />
                <circle cx={leftOrigin.x} cy={leftOrigin.y} r="14" fill={lighting.beamCore} opacity="0.30" filter="url(#wideAtmosphereBlur)" />
              </g>

              {/* Swivel Assembly & Volumetric Beam (Anchored permanently at top-left corner, sweeps upwards <-> downwards) */}
              <g transform={`translate(${leftOrigin.x}, ${leftOrigin.y})`}>
                <g>
                  <animateTransform
                    attributeName="transform"
                    type="rotate"
                    values={`${angleLeft + sweepAngle} 0 0; ${angleLeft - sweepAngle} 0 0; ${angleLeft + sweepAngle} 0 0`}
                    dur="5.5s"
                    repeatCount="indefinite"
                    calcMode="spline"
                    keyTimes="0; 0.5; 1"
                    keySplines="0.45 0 0.55 1; 0.45 0 0.55 1"
                  />

                  {/* Atmospheric Wide Haze Cone */}
                  <polygon
                    points={`${-wLens},16 ${wLens},16 ${wHazeLeft},${dTargetLeft} ${-wHazeLeft},${dTargetLeft}`}
                    fill="url(#leftBeamHazeGrad)"
                    filter="url(#wideAtmosphereBlur)"
                    opacity="0.42"
                  />
                  {/* Core Shaft Beam */}
                  <polygon
                    points={`${-wLens},16 ${wLens},16 ${wCoreLeft},${dTargetLeft} ${-wCoreLeft},${dTargetLeft}`}
                    fill="url(#leftBeamCoreGrad)"
                    filter="url(#coreBeamBlur)"
                    opacity="0.68"
                  />
                  {/* Subtle Linear Axial Spine */}
                  <line
                    x1="0"
                    y1="16"
                    x2="0"
                    y2={dTargetLeft}
                    stroke={lighting.beamCore}
                    strokeWidth="1.2"
                    filter="url(#pencilSpineBlur)"
                    opacity="0.30"
                  />

                  {/* Physical Theatrical Canister Fixture */}
                  <rect x="-7" y="0" width="14" height="17" rx="2.5" fill="#14141A" stroke="#363646" strokeWidth="1" />
                  <line x1="-6" y1="4" x2="6" y2="4" stroke="#22222C" strokeWidth="0.8" />
                  <line x1="-6" y1="7" x2="6" y2="7" stroke="#22222C" strokeWidth="0.8" />
                  <line x1="-6" y1="10" x2="6" y2="10" stroke="#22222C" strokeWidth="0.8" />
                  <rect x="-7.5" y="11.5" width="15" height="1.8" fill="#D4AF37" opacity="0.9" rx="0.5" />
                  <path d="M -7 13.3 L -8.5 16 L 8.5 16 L 7 13.3 Z" fill="#1E1E28" stroke="#444456" strokeWidth="0.8" />
                  <ellipse cx="0" cy="16" rx="7" ry="2" fill={lighting.beamCore} />
                  <ellipse cx="0" cy="16" rx="7" ry="2" fill="none" stroke={lighting.fixtureRim} strokeWidth="1" opacity="0.95" />
                </g>
              </g>

              {/* ================= SPOTLIGHT 2: EXTREME TOP-RIGHT CORNER ================= */}
              {/* Ceiling Corner Mount Bracket (Anchored directly to extreme top-right corner) */}
              <g className="pointer-events-none">
                <polygon
                  points={`${cardDimensions.width},0 ${cardDimensions.width - 26},0 ${cardDimensions.width - 20},8 ${cardDimensions.width - 8},20 ${cardDimensions.width},26`}
                  fill="#16161D"
                  stroke="#363646"
                  strokeWidth="0.8"
                />
                <circle cx={cardDimensions.width - 7} cy="7" r="2.5" fill="#D4AF37" stroke="#997A15" strokeWidth="0.5" />
                <circle cx={rightOrigin.x} cy={rightOrigin.y} r="14" fill={lighting.beamCore} opacity="0.30" filter="url(#wideAtmosphereBlur)" />
              </g>

              {/* Swivel Assembly & Volumetric Beam (Anchored permanently at top-right corner, sweeps upwards <-> downwards) */}
              <g transform={`translate(${rightOrigin.x}, ${rightOrigin.y})`}>
                <g>
                  <animateTransform
                    attributeName="transform"
                    type="rotate"
                    values={`${angleRight - sweepAngle} 0 0; ${angleRight + sweepAngle} 0 0; ${angleRight - sweepAngle} 0 0`}
                    dur="5.5s"
                    repeatCount="indefinite"
                    calcMode="spline"
                    keyTimes="0; 0.5; 1"
                    keySplines="0.45 0 0.55 1; 0.45 0 0.55 1"
                  />

                  {/* Atmospheric Wide Haze Cone */}
                  <polygon
                    points={`${-wLens},16 ${wLens},16 ${wHazeRight},${dTargetRight} ${-wHazeRight},${dTargetRight}`}
                    fill="url(#rightBeamHazeGrad)"
                    filter="url(#wideAtmosphereBlur)"
                    opacity="0.42"
                  />
                  {/* Core Shaft Beam */}
                  <polygon
                    points={`${-wLens},16 ${wLens},16 ${wCoreRight},${dTargetRight} ${-wCoreRight},${dTargetRight}`}
                    fill="url(#rightBeamCoreGrad)"
                    filter="url(#coreBeamBlur)"
                    opacity="0.68"
                  />
                  {/* Subtle Linear Axial Spine */}
                  <line
                    x1="0"
                    y1="16"
                    x2="0"
                    y2={dTargetRight}
                    stroke={lighting.beamCore}
                    strokeWidth="1.2"
                    filter="url(#pencilSpineBlur)"
                    opacity="0.30"
                  />

                  {/* Physical Theatrical Canister Fixture */}
                  <rect x="-7" y="0" width="14" height="17" rx="2.5" fill="#14141A" stroke="#363646" strokeWidth="1" />
                  <line x1="-6" y1="4" x2="6" y2="4" stroke="#22222C" strokeWidth="0.8" />
                  <line x1="-6" y1="7" x2="6" y2="7" stroke="#22222C" strokeWidth="0.8" />
                  <line x1="-6" y1="10" x2="6" y2="10" stroke="#22222C" strokeWidth="0.8" />
                  <rect x="-7.5" y="11.5" width="15" height="1.8" fill="#D4AF37" opacity="0.9" rx="0.5" />
                  <path d="M -7 13.3 L -8.5 16 L 8.5 16 L 7 13.3 Z" fill="#1E1E28" stroke="#444456" strokeWidth="0.8" />
                  <ellipse cx="0" cy="16" rx="7" ry="2" fill={lighting.beamCore} />
                  <ellipse cx="0" cy="16" rx="7" ry="2" fill="none" stroke={lighting.fixtureRim} strokeWidth="1" opacity="0.95" />
                </g>
              </g>

              {/* ================= COMMON CONVERGENCE TARGET POOL ================= */}
              {/* Illuminates the detected jewelry focal point, sweeping upwards and downwards in synchrony */}
              <motion.ellipse
                cx={targetX}
                rx={Math.min(130, cardDimensions.width * 0.14)}
                ry={Math.min(35, cardDimensions.height * 0.06)}
                fill="url(#targetConvergenceGlow)"
                filter="url(#wideAtmosphereBlur)"
                animate={{
                  cy: [targetY - deltaY, targetY + deltaY, targetY - deltaY],
                  rx: [
                    Math.min(120, cardDimensions.width * 0.13),
                    Math.min(140, cardDimensions.width * 0.15),
                    Math.min(120, cardDimensions.width * 0.13)
                  ],
                  ry: [
                    Math.min(28, cardDimensions.height * 0.05),
                    Math.min(36, cardDimensions.height * 0.07),
                    Math.min(28, cardDimensions.height * 0.05)
                  ],
                  opacity: [0.38, 0.54, 0.38]
                }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </svg>
          </div>

          {/* Top-Right Gallery Expand Button */}
          <button
            onClick={() => setLightboxExhibit(current)}
            className="absolute top-5 right-5 sm:top-6 sm:right-6 z-20 w-11 h-11 rounded-full bg-luxury-black/75 hover:bg-luxury-gold-champagne text-luxury-gold-champagne hover:text-luxury-black border border-luxury-gold-champagne/45 flex items-center justify-center transition-all duration-300 backdrop-blur-md shadow-xl"
            title="Inspect Full Exhibition Plaque"
            aria-label="Inspect Full Exhibition Plaque"
          >
            <Maximize2 className="w-4 h-4" />
          </button>

          {/* ================= MINIMUM TEXT OVERLAID DIRECTLY ON IMAGE ================= */}
          <div className="absolute bottom-6 sm:bottom-10 lg:bottom-12 left-6 sm:left-10 lg:left-14 z-20 max-w-xl lg:max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.5 }}
                className="space-y-3 sm:space-y-4"
              >
                {/* Grand Headline (Minimum text, maximum impact) */}
                <h3 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold text-luxury-ivory tracking-tight drop-shadow-[0_4px_20px_rgba(0,0,0,0.95)] leading-[1.1]">
                  {current.title}
                </h3>

                {/* One-Line Subtitle */}
                <p className="font-serif italic text-sm sm:text-base md:text-lg text-luxury-gold-champagne drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] max-w-lg font-normal">
                  {current.subtitle}
                </p>

                {/* Minimal Action Pill Buttons */}
                <div className="flex items-center gap-3.5 pt-2">
                  <button
                    onClick={() => setIsShowroomModalOpen(true)}
                    className="group px-7 py-3.5 rounded-full bg-gradient-to-r from-luxury-gold-antique via-luxury-gold-champagne to-luxury-gold-base text-luxury-black font-bold text-xs uppercase tracking-[0.2em] shadow-luxury-glow hover:opacity-95 transition-all flex items-center gap-2.5 transform hover:-translate-y-0.5"
                  >
                    <span>Reserve Salon Viewing</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </button>

                  <button
                    onClick={() => setLightboxExhibit(current)}
                    className="px-5 py-3.5 rounded-full border border-luxury-gold-champagne/45 hover:border-luxury-gold-champagne text-luxury-ivory hover:text-luxury-gold-champagne text-xs uppercase tracking-[0.16em] font-semibold transition-all bg-luxury-black/60 backdrop-blur-md flex items-center gap-2"
                  >
                    <Eye className="w-3.5 h-3.5 text-luxury-gold-champagne" />
                    <span className="hidden sm:inline">View Details</span>
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Minimal Bottom-Right Dots Navigation Indicator */}
          <div className="absolute bottom-6 right-6 sm:bottom-10 sm:right-10 z-20 flex items-center gap-2">
            {EXHIBITION_INSTALLATIONS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-400 ${currentIndex === idx
                  ? 'w-8 bg-luxury-gold-champagne shadow-[0_0_10px_rgba(229,196,131,0.6)]'
                  : 'w-2 bg-white/25 hover:bg-white/50'
                  }`}
                aria-label={`Jump to exhibit ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* ================= THUMBNAIL QUICK-SELECTOR RIBBON ================= */}
        <div className="mt-6 flex items-center gap-3.5 overflow-x-auto py-2 px-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {EXHIBITION_INSTALLATIONS.map((item, idx) => {
            const isActive = currentIndex === idx;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentIndex(idx)}
                className={`flex-shrink-0 flex items-center gap-3 p-2 pr-4 rounded-xl border transition-all duration-300 text-left bg-[#121116] ${isActive
                  ? 'border-luxury-gold-champagne shadow-[0_0_18px_rgba(229,196,131,0.3)] ring-1 ring-luxury-gold-champagne/50'
                  : 'border-luxury-gold-champagne/25 hover:border-luxury-gold-champagne/60 opacity-60 hover:opacity-100'
                  }`}
              >
                <div className="w-12 h-10 rounded-lg overflow-hidden bg-black shrink-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = item.fallback;
                    }}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <span className="text-[9.5px] font-mono text-luxury-gold-champagne block uppercase tracking-wider">
                    0{idx + 1}
                  </span>
                  <span className="font-serif text-xs font-semibold text-luxury-ivory truncate block max-w-[130px]">
                    {item.title}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

      </div>

      {/* ================= FULL-SCREEN MUSEUM EXHIBIT LIGHTBOX MODAL ================= */}
      <AnimatePresence>
        {lightboxExhibit && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10 bg-luxury-black/95 backdrop-blur-2xl"
            onClick={() => setLightboxExhibit(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-3xl bg-gradient-to-br from-[#17161C] to-[#0D0D11] border border-luxury-gold-champagne/50 shadow-2xl p-6 sm:p-10"
            >
              {/* Close Button */}
              <button
                onClick={() => setLightboxExhibit(null)}
                className="absolute top-6 right-6 w-11 h-11 rounded-full bg-luxury-black/80 hover:bg-luxury-gold-champagne text-luxury-ivory hover:text-luxury-black border border-luxury-gold-champagne/40 flex items-center justify-center transition-all z-20"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Visual */}
                <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-luxury-gold-champagne/30 bg-black aspect-[4/3] sm:aspect-square">
                  <img
                    src={lightboxExhibit.image}
                    alt={lightboxExhibit.title}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = lightboxExhibit.fallback;
                    }}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Details */}
                <div className="lg:col-span-5 space-y-5">
                  <div>
                    <span className="text-xs uppercase font-mono tracking-widest text-luxury-gold-champagne block mb-2">
                      {lightboxExhibit.hall}
                    </span>
                    <h3 className="font-serif text-3xl sm:text-4xl font-bold text-luxury-ivory leading-tight">
                      {lightboxExhibit.title}
                    </h3>
                    <p className="font-serif italic text-base text-luxury-gold-champagne mt-1">
                      {lightboxExhibit.subtitle}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-luxury-ivory-soft font-sans leading-relaxed">
                    {lightboxExhibit.curatorNote}
                  </p>

                  <div className="space-y-2.5 pt-2 border-t border-luxury-gold-muted/20 text-xs font-sans">
                    <div className="flex justify-between py-1 border-b border-luxury-gold-muted/15">
                      <span className="text-luxury-ivory-muted">Main Gemstones:</span>
                      <span className="text-luxury-ivory font-medium">{lightboxExhibit.specs.carats}</span>
                    </div>
                    {lightboxExhibit.specs.diamonds && (
                      <div className="flex justify-between py-1 border-b border-luxury-gold-muted/15">
                        <span className="text-luxury-ivory-muted">Diamond Grading:</span>
                        <span className="text-luxury-ivory font-medium">{lightboxExhibit.specs.diamonds}</span>
                      </div>
                    )}
                    <div className="flex justify-between py-1 border-b border-luxury-gold-muted/15">
                      <span className="text-luxury-ivory-muted">Setting & Plinth:</span>
                      <span className="text-luxury-ivory font-medium">{lightboxExhibit.specs.metal}</span>
                    </div>
                  </div>

                  <div className="pt-4">
                    <button
                      onClick={() => {
                        setLightboxExhibit(null);
                        setIsShowroomModalOpen(true);
                      }}
                      className="w-full py-4 rounded-full bg-gradient-to-r from-luxury-gold-antique via-luxury-gold-champagne to-luxury-gold-base text-luxury-black font-bold text-xs uppercase tracking-[0.2em] shadow-luxury-glow hover:opacity-95 transition-all text-center"
                    >
                      Request Exhibition Concierge Salon
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

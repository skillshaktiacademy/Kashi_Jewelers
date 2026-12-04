import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Sparkles, X, Zap, CheckCircle2, Award, QrCode } from 'lucide-react';
import { useJewellery } from '../../context/JewelleryContext';
import { luxuryAudio } from '../../utils/audio';

export const KaratmeterSimulator = ({ isOpen, onClose }) => {
  const { products } = useJewellery();
  const [selectedProduct, setSelectedProduct] = useState(products[0]?.id || 'GJ-1001');
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null);

  if (!isOpen) return null;

  const product = products.find(p => p.id === selectedProduct) || products[0];

  const handleRunScan = () => {
    setIsScanning(true);
    setScanResult(null);
    luxuryAudio.playChime(640, 0.6);

    setTimeout(() => {
      luxuryAudio.playChime(1040, 0.8);
      setIsScanning(false);
      setScanResult({
        goldPercentage: 91.68,
        karat: '22.01 K',
        standard: 'BIS 916 Compliant',
        silverContent: 4.12,
        copperContent: 4.20,
        toxicSolders: '0.00% (Lead & Cadmium Free)',
        huidCode: `GJ-${Math.floor(100000 + Math.random() * 899999)}`,
        timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        karatmeterSerial: 'XRF-MET-88942-VARANASI'
      });
    }, 2400);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          className="relative w-full max-w-xl bg-[#141419] border border-luxury-gold-muted/40 rounded-3xl shadow-2xl p-6 sm:p-8 z-10 overflow-hidden text-luxury-ivory my-8"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-luxury-gold-muted/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-luxury-gold-champagne/15 border border-luxury-gold-champagne/30 flex items-center justify-center text-luxury-gold-champagne">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif text-2xl font-bold text-luxury-ivory">
                  In-House Karatmeter XRF Scanner
                </h2>
                <p className="text-xs text-luxury-ivory-muted font-sans flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Government of India BIS Hallmarking Purity Verification
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-luxury-black/60 border border-luxury-gold-muted/30 hover:border-luxury-gold-champagne flex items-center justify-center text-luxury-ivory-soft hover:text-luxury-ivory transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-5 space-y-5">
            {/* Ornament Selection */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-luxury-gold-muted block mb-1.5">
                Select Ornament for XRF Spectrometry Analysis
              </label>
              <select
                value={selectedProduct}
                onChange={(e) => {
                  setSelectedProduct(e.target.value);
                  setScanResult(null);
                }}
                className="w-full bg-luxury-black/80 border border-luxury-gold-muted/40 rounded-xl px-3.5 py-2.5 text-luxury-ivory text-xs focus:outline-none focus:border-luxury-gold-champagne"
              >
                {products.map(p => (
                  <option key={p.id} value={p.id}>{p.name} ({p.sku})</option>
                ))}
              </select>
            </div>

            {/* Scanner Chamber Stage */}
            <div className="relative h-48 rounded-2xl bg-gradient-to-b from-[#1b1b22] to-[#0f0f13] border border-luxury-gold-muted/30 overflow-hidden flex flex-col items-center justify-center p-4">
              <img
                src={product.image}
                alt={product.name}
                className="w-24 h-24 object-contain filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)] z-10"
              />

              {/* Scanning Laser Beam Effect */}
              {isScanning && (
                <motion.div
                  initial={{ top: '10%' }}
                  animate={{ top: ['10%', '85%', '10%'] }}
                  transition={{ repeat: Infinity, duration: 1.2, ease: 'easeInOut' }}
                  className="absolute inset-x-8 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_15px_#22d3ee] z-20 pointer-events-none"
                />
              )}

              {isScanning ? (
                <div className="absolute bottom-3 text-center z-20">
                  <span className="text-xs text-cyan-300 font-mono font-bold tracking-widest uppercase animate-pulse flex items-center gap-1.5 justify-center">
                    <Zap className="w-3.5 h-3.5 text-cyan-400" />
                    XRF Fluorescence Laser Analyzing Alloys...
                  </span>
                </div>
              ) : (
                <div className="absolute bottom-3 text-center">
                  <span className="text-[11px] text-luxury-ivory-muted font-sans">
                    Ornament placed on sample sensor pad
                  </span>
                </div>
              )}
            </div>

            {/* Scan Action Button */}
            {!scanResult && (
              <button
                onClick={handleRunScan}
                disabled={isScanning}
                className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-luxury-gold-antique via-luxury-gold-champagne to-luxury-gold-base text-luxury-black font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-luxury-glow hover:opacity-95 transition-all disabled:opacity-50"
              >
                <Zap className="w-4 h-4" />
                {isScanning ? 'Conducting Live XRF Spectroscopy...' : 'Run Instant Purity Test'}
              </button>
            )}

            {/* Live Scan Certificate Result */}
            {scanResult && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-5 rounded-2xl bg-luxury-black/90 border border-luxury-gold-champagne/40 shadow-xl space-y-4"
              >
                <div className="flex items-center justify-between pb-3 border-b border-luxury-gold-muted/20">
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-luxury-gold-champagne" />
                    <div>
                      <span className="font-serif text-sm font-bold text-luxury-ivory">XRF Purity Verification Certificate</span>
                      <span className="text-[10px] text-luxury-ivory-muted block font-mono">Scan Time: {scanResult.timestamp}</span>
                    </div>
                  </div>

                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    PASSED 916
                  </span>
                </div>

                {/* Quantitative Grid */}
                <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                  <div className="p-2.5 rounded-xl bg-luxury-charcoal/60 border border-luxury-gold-muted/20">
                    <span className="text-luxury-ivory-muted text-[10px] block">Fine Gold Concentration:</span>
                    <strong className="text-luxury-gold-champagne text-base">{scanResult.goldPercentage}%</strong>
                    <span className="text-[10px] text-luxury-ivory-soft block">({scanResult.karat})</span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-luxury-charcoal/60 border border-luxury-gold-muted/20">
                    <span className="text-luxury-ivory-muted text-[10px] block">BIS Unique HUID:</span>
                    <strong className="text-luxury-ivory text-sm">{scanResult.huidCode}</strong>
                    <span className="text-[10px] text-emerald-400 block">Authenticated</span>
                  </div>
                </div>

                <div className="space-y-1.5 text-[11px] font-sans text-luxury-ivory-soft/80 pt-1">
                  <div className="flex justify-between">
                    <span>Silver Alloy Proportion:</span>
                    <span className="font-mono">{scanResult.silverContent}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Copper Alloy Proportion:</span>
                    <span className="font-mono">{scanResult.copperContent}%</span>
                  </div>
                  <div className="flex justify-between text-emerald-400 font-semibold">
                    <span>Toxic Solder Safety:</span>
                    <span className="font-mono">{scanResult.toxicSolders}</span>
                  </div>
                </div>

                <button
                  onClick={handleRunScan}
                  className="w-full py-2 rounded-xl bg-luxury-charcoal hover:bg-luxury-card border border-luxury-gold-muted/30 text-luxury-gold-champagne text-xs font-medium transition-colors"
                >
                  Test Another Piece
                </button>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};


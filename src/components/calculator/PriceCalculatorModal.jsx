import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calculator, Sparkles, Info, RefreshCw, Check, ArrowRight, ShieldCheck } from 'lucide-react';
import { useJewellery } from '../../context/JewelleryContext';

export const PriceCalculatorModal = () => {
  const { isCalculatorOpen, setIsCalculatorOpen, rates } = useJewellery();

  const [metal, setMetal] = useState('gold'); // 'gold' | 'silver'
  const [purity, setPurity] = useState('22k'); // '24k', '22k', '18k', '14k', '999', '925'
  const [weight, setWeight] = useState(15.5); // grams
  const [makingType, setMakingType] = useState('percent'); // 'percent' | 'perGram'
  const [makingValue, setMakingValue] = useState(12); // 12% or ₹650/g
  const [wastagePercent, setWastagePercent] = useState(1.5); // %
  const [copied, setCopied] = useState(false);

  // Sync purity default when metal switches
  useEffect(() => {
    if (metal === 'gold' && !['24k', '22k', '18k', '14k'].includes(purity)) {
      setPurity('22k');
      setWeight(15);
    } else if (metal === 'silver' && !['999', '925'].includes(purity)) {
      setPurity('925');
      setWeight(150);
    }
  }, [metal]);

  if (!isCalculatorOpen) return null;

  // Compute metal rate per gram from sample rates
  const getRatePerGram = () => {
    if (metal === 'gold') {
      if (purity === '24k') return rates.gold24k / 10;
      if (purity === '22k') return rates.gold22k / 10;
      if (purity === '18k') return rates.gold18k / 10;
      if (purity === '14k') return rates.gold14k / 10;
    } else {
      if (purity === '999') return rates.silver999 / 1000;
      if (purity === '925') return rates.silver925 / 1000;
    }
    return 7320;
  };

  const ratePerGram = getRatePerGram();
  const baseMetalValue = weight * ratePerGram;
  const wastageValue = baseMetalValue * (wastagePercent / 100);
  const makingCharge = makingType === 'percent'
    ? (baseMetalValue * (makingValue / 100))
    : (weight * makingValue);

  const subTotal = baseMetalValue + wastageValue + makingCharge;
  const gstValue = subTotal * 0.03; // 3% GST
  const grandTotal = Math.round(subTotal + gstValue);

  const handleCopyBreakdown = () => {
    const text = `Gupta Jewellers Metal Estimate:
Metal: ${metal.toUpperCase()} (${purity.toUpperCase()})
Weight: ${weight}g @ ₹${ratePerGram.toFixed(0)}/g
Base Metal: ₹${baseMetalValue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
Making Charge: ₹${makingCharge.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
Wastage (${wastagePercent}%): ₹${wastageValue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
GST (3%): ₹${gstValue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
---------------------------------
Total Estimated Amount: ₹${grandTotal.toLocaleString('en-IN')}`;

    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsCalculatorOpen(false)}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          className="relative w-full max-w-2xl bg-[#141419] border border-luxury-gold-muted/40 rounded-3xl shadow-2xl p-6 sm:p-8 z-10 overflow-hidden text-luxury-ivory my-8"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-5 border-b border-luxury-gold-muted/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-luxury-gold-champagne/15 border border-luxury-gold-champagne/30 flex items-center justify-center text-luxury-gold-champagne">
                <Calculator className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif text-2xl font-bold text-luxury-ivory">
                  Gold & Silver Value Estimator
                </h2>
                <p className="text-xs text-luxury-ivory-muted font-sans flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Synced with Daily Showroom Board Rates ({rates.lastUpdated})
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsCalculatorOpen(false)}
              className="w-9 h-9 rounded-full bg-luxury-black/60 border border-luxury-gold-muted/30 hover:border-luxury-gold-champagne flex items-center justify-center text-luxury-ivory-soft hover:text-luxury-ivory transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Form Body */}
          <div className="mt-6 space-y-5">
            {/* Metal Toggle */}
            <div className="grid grid-cols-2 gap-3 p-1 rounded-2xl bg-luxury-black/70 border border-luxury-gold-muted/20">
              <button
                onClick={() => setMetal('gold')}
                className={`py-2.5 rounded-xl font-medium text-sm transition-all flex items-center justify-center gap-2 ${
                  metal === 'gold'
                    ? 'bg-gradient-to-r from-luxury-gold-antique to-luxury-gold-champagne text-luxury-black font-semibold shadow-md'
                    : 'text-luxury-ivory-muted hover:text-luxury-ivory'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                Gold Jewellery
              </button>
              <button
                onClick={() => setMetal('silver')}
                className={`py-2.5 rounded-xl font-medium text-sm transition-all flex items-center justify-center gap-2 ${
                  metal === 'silver'
                    ? 'bg-gradient-to-r from-slate-200 to-slate-400 text-luxury-black font-semibold shadow-md'
                    : 'text-luxury-ivory-muted hover:text-luxury-ivory'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                Silver Heirlooms
              </button>
            </div>

            {/* Purity Selector */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-luxury-gold-muted block mb-2">
                Purity Standard
              </label>
              {metal === 'gold' ? (
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { id: '24k', label: '24K Pure', sub: '999 Fine', rate: (rates.gold24k / 10).toFixed(0) },
                    { id: '22k', label: '22K Hallmark', sub: '916 BIS', rate: (rates.gold22k / 10).toFixed(0) },
                    { id: '18k', label: '18K Diamond', sub: '750 BIS', rate: (rates.gold18k / 10).toFixed(0) },
                    { id: '14k', label: '14K Modern', sub: '585 BIS', rate: (rates.gold14k / 10).toFixed(0) }
                  ].map(p => (
                    <button
                      key={p.id}
                      onClick={() => setPurity(p.id)}
                      className={`p-2.5 rounded-xl border text-center transition-all ${
                        purity === p.id
                          ? 'bg-luxury-gold-champagne/20 border-luxury-gold-champagne text-luxury-ivory shadow-sm'
                          : 'bg-luxury-black/40 border-luxury-gold-muted/20 text-luxury-ivory-muted hover:border-luxury-gold-muted/50'
                      }`}
                    >
                      <div className="text-xs font-bold text-luxury-ivory">{p.label}</div>
                      <div className="text-[10px] text-luxury-gold-champagne">₹{p.rate}/g</div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: '999', label: '999 Fine Silver', sub: 'Bullion / Utensils', rate: (rates.silver999 / 1000).toFixed(1) },
                    { id: '925', label: '92.5 Sterling Silver', sub: 'Jewellery & Payals', rate: (rates.silver925 / 1000).toFixed(1) }
                  ].map(p => (
                    <button
                      key={p.id}
                      onClick={() => setPurity(p.id)}
                      className={`p-3 rounded-xl border text-center transition-all ${
                        purity === p.id
                          ? 'bg-slate-200/20 border-slate-300 text-luxury-ivory'
                          : 'bg-luxury-black/40 border-luxury-gold-muted/20 text-luxury-ivory-muted hover:border-luxury-gold-muted/50'
                      }`}
                    >
                      <div className="text-xs font-bold text-luxury-ivory">{p.label}</div>
                      <div className="text-[11px] text-slate-300">₹{p.rate} per gram</div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Weight Input */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-luxury-gold-muted block mb-1.5">
                  Gross Weight (Grams)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    step="0.01"
                    min="0.1"
                    value={weight}
                    onChange={(e) => setWeight(Math.max(0, parseFloat(e.target.value) || 0))}
                    className="w-full bg-luxury-black/80 border border-luxury-gold-muted/40 rounded-xl px-3.5 py-2.5 text-luxury-ivory text-sm focus:outline-none focus:border-luxury-gold-champagne font-mono"
                  />
                  <span className="absolute right-3.5 top-2.5 text-xs text-luxury-ivory-muted">g</span>
                </div>
                {/* Weight chips */}
                <div className="flex gap-1.5 mt-2">
                  {(metal === 'gold' ? [5, 10, 20, 50] : [50, 100, 250, 500]).map(w => (
                    <button
                      key={w}
                      onClick={() => setWeight(w)}
                      className="px-2 py-0.5 rounded-md text-[10px] bg-luxury-black/60 border border-luxury-gold-muted/20 text-luxury-ivory-muted hover:text-luxury-gold-champagne"
                    >
                      {w}g
                    </button>
                  ))}
                </div>
              </div>

              {/* Making Charges */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-luxury-gold-muted">
                    Making Charge
                  </label>
                  <div className="flex text-[10px] rounded-lg bg-luxury-black border border-luxury-gold-muted/30 p-0.5">
                    <button
                      onClick={() => { setMakingType('percent'); setMakingValue(12); }}
                      className={`px-2 py-0.5 rounded ${makingType === 'percent' ? 'bg-luxury-gold-champagne text-luxury-black font-bold' : 'text-luxury-ivory-muted'}`}
                    >
                      %
                    </button>
                    <button
                      onClick={() => { setMakingType('perGram'); setMakingValue(650); }}
                      className={`px-2 py-0.5 rounded ${makingType === 'perGram' ? 'bg-luxury-gold-champagne text-luxury-black font-bold' : 'text-luxury-ivory-muted'}`}
                    >
                      ₹/g
                    </button>
                  </div>
                </div>

                <div className="relative">
                  <input
                    type="number"
                    step="1"
                    min="0"
                    value={makingValue}
                    onChange={(e) => setMakingValue(Math.max(0, parseFloat(e.target.value) || 0))}
                    className="w-full bg-luxury-black/80 border border-luxury-gold-muted/40 rounded-xl px-3.5 py-2.5 text-luxury-ivory text-sm focus:outline-none focus:border-luxury-gold-champagne font-mono"
                  />
                  <span className="absolute right-3.5 top-2.5 text-xs text-luxury-ivory-muted">
                    {makingType === 'percent' ? '%' : '₹/g'}
                  </span>
                </div>
              </div>
            </div>

            {/* Wastage */}
            <div>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="font-semibold uppercase tracking-wider text-luxury-gold-muted">
                  Wastage Allowance
                </span>
                <span className="text-luxury-gold-champagne font-mono font-medium">{wastagePercent}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="5"
                step="0.5"
                value={wastagePercent}
                onChange={(e) => setWastagePercent(parseFloat(e.target.value))}
                className="w-full accent-luxury-gold-champagne h-1.5 bg-luxury-charcoal rounded-lg cursor-pointer"
              />
            </div>

            {/* Itemized Calculation Summary Box */}
            <div className="p-4 rounded-2xl bg-luxury-black/80 border border-luxury-gold-muted/30 space-y-2 text-xs">
              <div className="flex justify-between text-luxury-ivory-muted">
                <span>Base Metal Price ({weight}g × ₹{ratePerGram.toFixed(0)}/g):</span>
                <span className="font-mono text-luxury-ivory font-medium">₹{baseMetalValue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
              </div>
              <div className="flex justify-between text-luxury-ivory-muted">
                <span>Making Charges ({makingType === 'percent' ? `${makingValue}%` : `₹${makingValue}/g`}):</span>
                <span className="font-mono text-luxury-ivory font-medium">₹{makingCharge.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
              </div>
              {wastagePercent > 0 && (
                <div className="flex justify-between text-luxury-ivory-muted">
                  <span>Wastage ({wastagePercent}%):</span>
                  <span className="font-mono text-luxury-ivory font-medium">₹{wastageValue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
                </div>
              )}
              <div className="flex justify-between text-luxury-ivory-muted pt-1 border-t border-luxury-gold-muted/15">
                <span>GST (3% Indian Jewellery Tax):</span>
                <span className="font-mono text-luxury-ivory font-medium">₹{gstValue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
              </div>

              {/* Total Row */}
              <div className="flex items-baseline justify-between pt-3 border-t border-luxury-gold-muted/30">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-luxury-gold-champagne font-semibold block">
                    Estimated Net Amount
                  </span>
                  <span className="text-[10px] text-luxury-ivory-muted/70">
                    Includes BIS hallmarking & 3% GST
                  </span>
                </div>
                <span className="font-serif text-3xl font-bold text-luxury-gold-champagne">
                  ₹{grandTotal.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={handleCopyBreakdown}
                className="flex-1 py-3 px-4 rounded-xl border border-luxury-gold-champagne/40 bg-luxury-black/60 hover:bg-luxury-charcoal text-luxury-gold-champagne text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <RefreshCw className="w-4 h-4" />}
                {copied ? 'Estimate Copied to Clipboard!' : 'Copy Itemised Breakdown'}
              </button>

              <button
                onClick={() => setIsCalculatorOpen(false)}
                className="py-3 px-5 rounded-xl bg-gradient-to-r from-luxury-gold-antique to-luxury-gold-champagne text-luxury-black text-xs font-bold hover:opacity-95 transition-opacity"
              >
                Done
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};


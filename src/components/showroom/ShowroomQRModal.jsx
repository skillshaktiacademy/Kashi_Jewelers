import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, QrCode, Store, Sparkles, CheckCircle2, Clock, UserCheck, Shield, Smartphone, ArrowRight } from 'lucide-react';
import { useJewellery } from '../../context/JewelleryContext';

export const ShowroomQRModal = () => {
  const { 
    isShowroomModalOpen, 
    setIsShowroomModalOpen, 
    activeCustomerRequest, 
    products, 
    createShowroomRequest, 
    setCurrentRole 
  } = useJewellery();

  const [selectedCounter, setSelectedCounter] = useState('Counter 02 - Royal Bridal Suite');
  const [selectedProductForRequest, setSelectedProductForRequest] = useState(products[0]?.id || 'GJ-1001');
  const [guestName, setGuestName] = useState('Mrs. Singhania');
  const [step, setStep] = useState(activeCustomerRequest ? 'tracking' : 'scan'); // 'scan' | 'request' | 'tracking'

  if (!isShowroomModalOpen) return null;

  const currentProduct = products.find(p => p.id === selectedProductForRequest) || products[0];

  const handleSendRequest = (e) => {
    e.preventDefault();
    createShowroomRequest({
      product: currentProduct,
      customerName: guestName,
      customerPhone: '+91 98765 12345',
      counter: selectedCounter,
      notes: 'Customer requested table-side presentation from QR mobile screen.'
    });
    setStep('tracking');
  };

  // Status mapping
  const STATUS_STEPS = [
    { key: 'pending', title: 'Request Transmitted', desc: 'Received at Floor Manager Terminal', icon: Clock },
    { key: 'assigned', title: 'Specialist Assigned', desc: 'Assigned to In-Store Gemologist', icon: UserCheck },
    { key: 'in-presentation', title: 'Vault Retrieval & In-Transit', desc: 'Brought safely to your display table', icon: Store },
    { key: 'completed', title: 'Arrived at Your Table', desc: 'Currently presenting for trial', icon: CheckCircle2 }
  ];

  const getStepIndex = (status) => {
    switch(status) {
      case 'pending': return 0;
      case 'assigned': return 1;
      case 'in-presentation': return 2;
      case 'completed': return 3;
      default: return 0;
    }
  };

  const activeIndex = activeCustomerRequest ? getStepIndex(activeCustomerRequest.status) : 0;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsShowroomModalOpen(false)}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Window */}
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
                <QrCode className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif text-2xl font-bold text-luxury-ivory">
                  QR Digital Showroom Demo
                </h2>
                <p className="text-xs text-luxury-ivory-muted font-sans flex items-center gap-1.5">
                  <Smartphone className="w-3.5 h-3.5 text-luxury-gold-champagne" />
                  Simulated In-Store Tablet & Mobile Guest Experience
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsShowroomModalOpen(false)}
              className="w-9 h-9 rounded-full bg-luxury-black/60 border border-luxury-gold-muted/30 hover:border-luxury-gold-champagne flex items-center justify-center text-luxury-ivory-soft hover:text-luxury-ivory transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="flex gap-2 mt-4 p-1 rounded-xl bg-luxury-black/60 border border-luxury-gold-muted/20 text-xs">
            <button
              onClick={() => setStep('scan')}
              className={`flex-1 py-2 rounded-lg font-medium transition-all ${
                step === 'scan' ? 'bg-luxury-gold-champagne text-luxury-black font-semibold' : 'text-luxury-ivory-muted'
              }`}
            >
              1. Showroom Table QR
            </button>
            <button
              onClick={() => setStep('request')}
              className={`flex-1 py-2 rounded-lg font-medium transition-all ${
                step === 'request' ? 'bg-luxury-gold-champagne text-luxury-black font-semibold' : 'text-luxury-ivory-muted'
              }`}
            >
              2. Make Table Request
            </button>
            <button
              onClick={() => setStep('tracking')}
              className={`flex-1 py-2 rounded-lg font-medium transition-all ${
                step === 'tracking' ? 'bg-luxury-gold-champagne text-luxury-black font-semibold' : 'text-luxury-ivory-muted'
              }`}
            >
              3. Live Status Tracker {activeCustomerRequest ? '●' : ''}
            </button>
          </div>

          {/* TAB 1: SHOWROOM QR SCANNER PREVIEW */}
          {step === 'scan' && (
            <div className="mt-6 flex flex-col items-center text-center space-y-4">
              <div className="p-4 rounded-2xl bg-white border-4 border-luxury-gold-antique/60 shadow-luxury-glow inline-block">
                {/* Clean luxury SVG QR code pattern */}
                <svg className="w-44 h-44" viewBox="0 0 100 100">
                  <rect width="100" height="100" fill="#FFFFFF" />
                  {/* Position squares */}
                  <rect x="5" y="5" width="28" height="28" fill="#141419" rx="3" />
                  <rect x="9" y="9" width="20" height="20" fill="#FFFFFF" rx="2" />
                  <rect x="13" y="13" width="12" height="12" fill="#D4AF37" rx="1" />

                  <rect x="67" y="5" width="28" height="28" fill="#141419" rx="3" />
                  <rect x="71" y="9" width="20" height="20" fill="#FFFFFF" rx="2" />
                  <rect x="75" y="13" width="12" height="12" fill="#D4AF37" rx="1" />

                  <rect x="5" y="67" width="28" height="28" fill="#141419" rx="3" />
                  <rect x="9" y="71" width="20" height="20" fill="#FFFFFF" rx="2" />
                  <rect x="13" y="75" width="12" height="12" fill="#D4AF37" rx="1" />

                  {/* Interior data matrix modules */}
                  <rect x="40" y="8" width="6" height="6" fill="#141419" />
                  <rect x="52" y="8" width="6" height="6" fill="#141419" />
                  <rect x="46" y="20" width="6" height="6" fill="#C5A059" />
                  <rect x="8" y="42" width="6" height="6" fill="#141419" />
                  <rect x="20" y="48" width="6" height="6" fill="#141419" />
                  <rect x="40" y="40" width="20" height="20" fill="#141419" rx="3" />
                  <circle cx="50" cy="50" r="5" fill="#E5C483" />
                  <rect x="68" y="42" width="6" height="6" fill="#141419" />
                  <rect x="82" y="48" width="6" height="6" fill="#141419" />
                  <rect x="42" y="72" width="6" height="6" fill="#141419" />
                  <rect x="54" y="68" width="6" height="6" fill="#C5A059" />
                  <rect x="68" y="76" width="6" height="6" fill="#141419" />
                  <rect x="80" y="72" width="6" height="6" fill="#141419" />
                  <rect x="74" y="84" width="6" height="6" fill="#141419" />
                </svg>
              </div>

              <div className="space-y-1">
                <span className="text-xs uppercase tracking-widest text-luxury-gold-champagne font-semibold">
                  Scan at Boutique Counter
                </span>
                <p className="text-xs text-luxury-ivory-muted max-w-sm font-sans">
                  In the Gupta Jewellers showroom, each salon table has a dedicated NFC/QR card allowing guests to request high-value vault jewellery instantly.
                </p>
              </div>

              <button
                onClick={() => setStep('request')}
                className="w-full py-3 px-5 rounded-xl bg-gradient-to-r from-luxury-gold-antique to-luxury-gold-champagne text-luxury-black font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 hover:opacity-95 transition-opacity"
              >
                <span>Simulate Scanning QR Code</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* TAB 2: REQUEST FORM */}
          {step === 'request' && (
            <form onSubmit={handleSendRequest} className="mt-6 space-y-4">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-luxury-gold-muted block mb-1.5">
                  Guest Table / Salon Suite
                </label>
                <select
                  value={selectedCounter}
                  onChange={(e) => setSelectedCounter(e.target.value)}
                  className="w-full bg-luxury-black/80 border border-luxury-gold-muted/40 rounded-xl px-3.5 py-2.5 text-luxury-ivory text-sm focus:outline-none focus:border-luxury-gold-champagne"
                >
                  <option value="Counter 01 - Solitaire Lounge">Counter 01 - Solitaire Lounge</option>
                  <option value="Counter 02 - Royal Bridal Suite">Counter 02 - Royal Bridal Suite</option>
                  <option value="Counter 03 - Polki Gallery">Counter 03 - Polki Gallery</option>
                  <option value="Counter 04 - Heritage Silver">Counter 04 - Heritage Silver</option>
                  <option value="VIP Private Diamond Salon">VIP Private Diamond Salon</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-luxury-gold-muted block mb-1.5">
                  Select Jewellery Piece to View
                </label>
                <select
                  value={selectedProductForRequest}
                  onChange={(e) => setSelectedProductForRequest(e.target.value)}
                  className="w-full bg-luxury-black/80 border border-luxury-gold-muted/40 rounded-xl px-3.5 py-2.5 text-luxury-ivory text-sm focus:outline-none focus:border-luxury-gold-champagne"
                >
                  {products.map(p => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.purity} - ₹{p.price.toLocaleString('en-IN')})
                    </option>
                  ))}
                </select>
              </div>

              {/* Product preview chip */}
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-luxury-black/60 border border-luxury-gold-muted/20">
                <img
                  src={currentProduct.image}
                  alt={currentProduct.name}
                  className="w-14 h-14 object-cover rounded-xl border border-luxury-gold-muted/30"
                />
                <div className="overflow-hidden">
                  <div className="text-xs font-semibold text-luxury-ivory truncate">{currentProduct.name}</div>
                  <div className="text-[11px] text-luxury-gold-champagne font-mono font-medium">₹{currentProduct.price.toLocaleString('en-IN')}</div>
                  <div className="text-[10px] text-luxury-ivory-muted">SKU: {currentProduct.sku}</div>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-luxury-gold-muted block mb-1.5">
                  Guest Name
                </label>
                <input
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  className="w-full bg-luxury-black/80 border border-luxury-gold-muted/40 rounded-xl px-3.5 py-2.5 text-luxury-ivory text-sm focus:outline-none focus:border-luxury-gold-champagne"
                  placeholder="Enter guest or party name"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-luxury-gold-antique via-luxury-gold-champagne to-luxury-gold-base text-luxury-black font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 hover:opacity-95 shadow-luxury-glow transition-all"
              >
                <Sparkles className="w-4 h-4" />
                Submit "Request to View" Call
              </button>
            </form>
          )}

          {/* TAB 3: LIVE STATUS TRACKER */}
          {step === 'tracking' && (
            <div className="mt-6 space-y-5">
              {activeCustomerRequest ? (
                <>
                  {/* Status Banner */}
                  <div className="p-4 rounded-2xl bg-gradient-to-r from-luxury-gold-base/15 via-luxury-gold-champagne/10 to-transparent border border-luxury-gold-champagne/30 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-luxury-gold-champagne font-semibold block">
                        Live Token: {activeCustomerRequest.id}
                      </span>
                      <h4 className="font-serif text-lg font-bold text-luxury-ivory">
                        {activeCustomerRequest.counter}
                      </h4>
                      <p className="text-xs text-luxury-ivory-muted">
                        Guest: <span className="text-luxury-ivory">{activeCustomerRequest.customerName}</span>
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 animate-pulse">
                      Live Showroom Sync
                    </span>
                  </div>

                  {/* Stepper */}
                  <div className="space-y-4 relative pl-3">
                    <div className="absolute left-6 top-3 bottom-3 w-0.5 bg-luxury-gold-muted/30" />

                    {STATUS_STEPS.map((s, idx) => {
                      const Icon = s.icon;
                      const isPast = idx < activeIndex;
                      const isCurrent = idx === activeIndex;

                      return (
                        <div key={s.key} className="relative flex items-start gap-4">
                          <div 
                            className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 z-10 transition-colors ${
                              isPast
                                ? 'bg-emerald-500 text-black'
                                : isCurrent
                                ? 'bg-luxury-gold-champagne text-luxury-black ring-4 ring-luxury-gold-champagne/30 animate-bounce'
                                : 'bg-luxury-black border border-luxury-gold-muted/40 text-luxury-ivory-muted'
                            }`}
                          >
                            <Icon className="w-3.5 h-3.5" />
                          </div>

                          <div className="flex-1 pb-2">
                            <div className="flex items-center justify-between">
                              <span className={`text-xs font-bold ${isCurrent ? 'text-luxury-gold-champagne' : isPast ? 'text-emerald-400' : 'text-luxury-ivory-muted'}`}>
                                {s.title}
                              </span>
                              {isCurrent && (
                                <span className="text-[10px] text-luxury-gold-champagne uppercase font-mono tracking-wider">
                                  Current Status
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-luxury-ivory-muted mt-0.5">
                              {s.key === 'assigned' && activeCustomerRequest.assignedTo !== 'Unassigned'
                                ? `Assigned to: ${activeCustomerRequest.assignedTo}`
                                : s.desc}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Simulated Roles Quick-Test Bar */}
                  <div className="p-3.5 rounded-2xl bg-luxury-black/80 border border-luxury-gold-muted/20 space-y-2 text-xs">
                    <span className="text-[10px] uppercase tracking-wider text-luxury-gold-muted font-semibold block">
                      Demo Flow Test Action
                    </span>
                    <p className="text-[11px] text-luxury-ivory-muted">
                      Switch to the <strong>Salesman</strong> or <strong>Admin</strong> dashboard to advance this request from your counter screen:
                    </p>
                    <div className="flex gap-2 pt-1">
                      <button
                        onClick={() => {
                          setCurrentRole('salesman');
                          setIsShowroomModalOpen(false);
                        }}
                        className="flex-1 py-2 px-3 rounded-xl bg-luxury-charcoal hover:bg-luxury-card border border-luxury-gold-muted/40 text-luxury-gold-champagne text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
                      >
                        <UserCheck className="w-3.5 h-3.5" />
                        Open Salesman Tablet View
                      </button>
                      <button
                        onClick={() => {
                          setCurrentRole('admin');
                          setIsShowroomModalOpen(false);
                        }}
                        className="flex-1 py-2 px-3 rounded-xl bg-luxury-charcoal hover:bg-luxury-card border border-luxury-gold-muted/40 text-luxury-ivory text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
                      >
                        <Shield className="w-3.5 h-3.5" />
                        Open Admin Manager
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="text-center py-8 space-y-3">
                  <p className="text-xs text-luxury-ivory-muted">
                    No active table request has been placed yet.
                  </p>
                  <button
                    onClick={() => setStep('request')}
                    className="py-2.5 px-4 rounded-xl bg-luxury-gold-champagne text-luxury-black font-semibold text-xs"
                  >
                    Create a Sample Request
                  </button>
                </div>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};


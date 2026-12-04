import React, { useState } from 'react';
import { 
  UserCheck, 
  Store, 
  Clock, 
  CheckCircle2, 
  Calculator, 
  ArrowLeft, 
  Sparkles, 
  ShieldCheck, 
  AlertCircle,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { useJewellery } from '../../context/JewelleryContext';

export const SalesmanDashboard = () => {
  const { 
    currentRole, 
    setCurrentRole, 
    showroomRequests, 
    updateRequestStatus, 
    setIsCalculatorOpen,
    salesmen 
  } = useJewellery();

  const [activeSpecialist, setActiveSpecialist] = useState(salesmen[0]?.name || 'Vikram Mehta');

  // Filter requests
  const myAssignedRequests = showroomRequests.filter(
    r => r.assignedTo === activeSpecialist && r.status !== 'completed'
  );
  const unassignedRequests = showroomRequests.filter(
    r => r.status === 'pending' || r.assignedTo === 'Unassigned'
  );
  const completedToday = showroomRequests.filter(
    r => r.status === 'completed'
  );

  return (
    <div className="min-h-screen bg-[#0C0C0E] text-luxury-ivory p-4 sm:p-6 lg:p-8">
      {/* Top Tablet Navigation Bar */}
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-luxury-gold-muted/20">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-400">
            <UserCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-serif text-2xl font-bold text-luxury-ivory">Floor Gemologist Terminal</h1>
              <span className="px-2 py-0.5 rounded-full text-[10px] uppercase font-mono font-bold bg-blue-500/20 text-blue-300">
                Tablet View
              </span>
            </div>
            <p className="text-xs text-luxury-ivory-muted font-sans">
              Active Showroom Attendant: <strong className="text-luxury-gold-champagne">{activeSpecialist}</strong>
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setIsCalculatorOpen(true)}
            className="px-3.5 py-2 rounded-xl bg-luxury-charcoal hover:bg-luxury-card border border-luxury-gold-muted/30 text-luxury-gold-champagne text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <Calculator className="w-4 h-4" />
            <span>Counter Calculator</span>
          </button>

          <button
            onClick={() => setCurrentRole('customer')}
            className="px-3.5 py-2 rounded-xl bg-luxury-gold-champagne text-luxury-black text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 hover:opacity-95 transition-opacity"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Customer View</span>
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto space-y-8">
        {/* Floor KPI Metric Badges */}
        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-[#141419] border border-amber-500/30 text-center">
            <span className="text-[10px] uppercase font-mono tracking-wider text-amber-300 block">Pending Table Calls</span>
            <span className="font-serif text-2xl font-bold text-amber-400 mt-1 block">{unassignedRequests.length}</span>
          </div>

          <div className="p-4 rounded-2xl bg-[#141419] border border-blue-500/30 text-center">
            <span className="text-[10px] uppercase font-mono tracking-wider text-blue-300 block">My Active Trials</span>
            <span className="font-serif text-2xl font-bold text-blue-400 mt-1 block">{myAssignedRequests.length}</span>
          </div>

          <div className="p-4 rounded-2xl bg-[#141419] border border-emerald-500/30 text-center">
            <span className="text-[10px] uppercase font-mono tracking-wider text-emerald-300 block">Completed Today</span>
            <span className="font-serif text-2xl font-bold text-emerald-400 mt-1 block">{completedToday.length}</span>
          </div>
        </div>

        {/* Section 1: Urgent Unassigned Incoming Table Calls */}
        {unassignedRequests.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
              <h2 className="font-serif text-xl font-bold text-amber-300">
                Incoming Table Calls Awaiting Presentation ({unassignedRequests.length})
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {unassignedRequests.map(req => (
                <div
                  key={req.id}
                  className="p-5 rounded-2xl bg-gradient-to-br from-[#1c1812] to-[#141419] border-2 border-amber-500/40 shadow-xl space-y-4"
                >
                  <div className="flex items-start gap-4">
                    <img
                      src={req.productImage}
                      alt={req.productName}
                      className="w-16 h-16 rounded-xl object-cover border border-amber-500/30 shrink-0"
                    />

                    <div className="flex-1 overflow-hidden">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold text-amber-300">{req.counter}</span>
                        <span className="text-[10px] text-luxury-ivory-muted">{req.timestamp}</span>
                      </div>
                      <h4 className="font-serif text-base font-bold text-luxury-ivory truncate mt-0.5">
                        {req.productName}
                      </h4>
                      <div className="text-xs text-luxury-ivory-soft mt-1">
                        Guest: <strong className="text-luxury-ivory">{req.customerName}</strong>
                      </div>
                      <span className="text-[11px] font-mono text-luxury-gold-champagne font-bold">
                        ₹{req.price.toLocaleString('en-IN')} (SKU: {req.productSku})
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => updateRequestStatus(req.id, 'assigned', activeSpecialist)}
                    className="w-full py-2.5 px-4 rounded-xl bg-amber-400 text-black font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-amber-300 transition-colors shadow-md"
                  >
                    <UserCheck className="w-4 h-4" />
                    Accept Call & Retrieve from Safe Vault
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Section 2: My Active In-Progress Trials */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl font-bold text-luxury-ivory">
              My Active Table Presentations ({myAssignedRequests.length})
            </h2>
            <span className="text-xs text-luxury-ivory-muted font-sans">
              Update status as piece moves from vault to guest
            </span>
          </div>

          {myAssignedRequests.length > 0 ? (
            <div className="space-y-3">
              {myAssignedRequests.map(req => (
                <div
                  key={req.id}
                  className="p-5 rounded-2xl bg-[#141419] border border-luxury-gold-muted/30 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={req.productImage}
                      alt={req.productName}
                      className="w-16 h-16 rounded-xl object-cover border border-luxury-gold-muted/30 shrink-0"
                    />

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-luxury-gold-champagne">{req.id}</span>
                        <span className="text-xs text-luxury-ivory font-semibold">• {req.counter}</span>
                      </div>
                      <h4 className="font-serif text-base font-bold text-luxury-ivory">{req.productName}</h4>
                      <p className="text-xs text-luxury-ivory-soft">
                        Guest: <span className="text-luxury-gold-champagne font-semibold">{req.customerName}</span> ({req.customerPhone})
                      </p>
                    </div>
                  </div>

                  {/* Progressive Pipeline Button */}
                  <div className="flex items-center gap-2 self-end md:self-center">
                    {req.status === 'assigned' && (
                      <button
                        onClick={() => updateRequestStatus(req.id, 'in-presentation', activeSpecialist)}
                        className="py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-colors shadow-md"
                      >
                        <Store className="w-4 h-4" />
                        Retrieved from Vault → In Presentation
                      </button>
                    )}

                    {req.status === 'in-presentation' && (
                      <button
                        onClick={() => updateRequestStatus(req.id, 'completed', activeSpecialist)}
                        className="py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-colors shadow-md"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        Mark Viewing Completed
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 rounded-2xl bg-[#141419] border border-luxury-gold-muted/20 text-center space-y-2">
              <CheckCircle2 className="w-10 h-10 text-emerald-400/50 mx-auto" />
              <p className="text-xs text-luxury-ivory-muted font-sans">
                You have no active pending table assignments. New guest calls will appear above immediately.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};


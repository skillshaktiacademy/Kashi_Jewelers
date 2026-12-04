import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Package, 
  TrendingUp, 
  Store, 
  Users, 
  MessageSquare, 
  Settings, 
  Plus, 
  Trash2, 
  Edit3, 
  Check, 
  X, 
  Shield, 
  Sparkles, 
  ArrowUpRight, 
  DollarSign, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  Database,
  ArrowLeft,
  Search,
  ExternalLink
} from 'lucide-react';
import { useJewellery } from '../../context/JewelleryContext';

export const AdminDashboard = () => {
  const { 
    currentRole, 
    setCurrentRole, 
    products, 
    addProduct, 
    updateProduct, 
    deleteProduct, 
    rates, 
    updateRates, 
    showroomRequests, 
    updateRequestStatus, 
    salesmen, 
    reviews, 
    toggleReviewApproval 
  } = useJewellery();

  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'products' | 'rates' | 'requests' | 'reviews' | 'salesmen' | 'architecture'
  
  // Rate Edit State
  const [editingRates, setEditingRates] = useState({
    gold24k: rates.gold24k,
    gold22k: rates.gold22k,
    gold18k: rates.gold18k,
    gold14k: rates.gold14k,
    silver999: rates.silver999,
    silver925: rates.silver925,
  });
  const [ratesSaved, setRatesSaved] = useState(false);

  // New Product Modal State
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [newProductForm, setNewProductForm] = useState({
    name: '',
    category: 'bridal',
    collection: 'Royal Heritage',
    price: 250000,
    metal: '22K Yellow Gold',
    grossWeight: '45.00 g',
    netGoldWeight: '42.50 g',
    gemstones: 'Syndicate Polki & Pearls',
    purity: '22K (916 BIS Hallmarked)',
    certification: 'BIS Hallmark with HUID',
    sku: `GJ-AUT-${Math.floor(100 + Math.random() * 899)}`,
    description: 'Bespoke fine jewellery piece handcrafted by master artisans.',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1000&auto=format&fit=crop',
    inStock: true,
    isTrending: true,
    isNew: true,
  });

  const handleSaveRates = (e) => {
    e.preventDefault();
    updateRates(editingRates);
    setRatesSaved(true);
    setTimeout(() => setRatesSaved(false), 3000);
  };

  const handleCreateProduct = (e) => {
    e.preventDefault();
    addProduct(newProductForm);
    setIsAddProductOpen(false);
    // Reset form
    setNewProductForm({
      name: '',
      category: 'bridal',
      collection: 'Royal Heritage',
      price: 250000,
      metal: '22K Yellow Gold',
      grossWeight: '45.00 g',
      netGoldWeight: '42.50 g',
      gemstones: 'Syndicate Polki & Pearls',
      purity: '22K (916 BIS Hallmarked)',
      certification: 'BIS Hallmark with HUID',
      sku: `GJ-AUT-${Math.floor(100 + Math.random() * 899)}`,
      description: 'Bespoke fine jewellery piece handcrafted by master artisans.',
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1000&auto=format&fit=crop',
      inStock: true,
      isTrending: true,
      isNew: true,
    });
  };

  // KPI calculations
  const totalInventoryValue = products.reduce((acc, curr) => acc + curr.price, 0);
  const pendingRequestsCount = showroomRequests.filter(r => r.status === 'pending').length;
  const activeRequestsCount = showroomRequests.filter(r => r.status !== 'completed').length;

  return (
    <div className="min-h-screen bg-[#0C0C0E] text-luxury-ivory flex flex-col lg:flex-row">
      {/* 1. SIDEBAR */}
      <aside className="w-full lg:w-72 bg-[#121217] border-r border-luxury-gold-muted/20 flex flex-col justify-between shrink-0">
        <div>
          {/* Brand Crest */}
          <div className="p-5 border-b border-luxury-gold-muted/20 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-auto overflow-hidden rounded-lg border border-luxury-gold-champagne/40 p-0.5 bg-gradient-to-b from-[#241e17] to-[#12110e]">
                <img
                  src="/images/kashi-artwork.jpg"
                  alt="Kashi Logo"
                  className="h-full w-auto object-contain rounded"
                />
              </div>
              <div>
                <h1 className="font-serif text-base font-bold text-luxury-ivory leading-tight">KASHI</h1>
                <span className="text-[10px] uppercase font-mono tracking-wider text-purple-400">By Gupta Jewellers</span>
              </div>
            </div>

            <button
              onClick={() => setCurrentRole('customer')}
              className="p-1.5 rounded-lg bg-luxury-black/60 hover:bg-luxury-charcoal text-luxury-ivory-muted hover:text-luxury-ivory text-xs flex items-center gap-1"
              title="Return to Customer Store"
            >
              <ExternalLink className="w-4 h-4 text-luxury-gold-champagne" />
            </button>
          </div>

          {/* Navigation Items */}
          <nav className="p-4 space-y-1 text-xs">
            {[
              { id: 'overview', label: 'Executive Overview', icon: LayoutDashboard },
              { id: 'products', label: 'Product Inventory', icon: Package, badge: products.length },
              { id: 'rates', label: 'Daily Board Rates', icon: TrendingUp },
              { id: 'requests', label: 'QR Showroom Queue', icon: Store, badge: pendingRequestsCount > 0 ? `${pendingRequestsCount} New` : null, badgeColor: 'bg-amber-500/20 text-amber-300' },
              { id: 'salesmen', label: 'Sales Specialists', icon: Users, badge: salesmen.length },
              { id: 'reviews', label: 'Patron Reviews', icon: MessageSquare, badge: reviews.length },
              { id: 'architecture', label: 'MERN API Architecture', icon: Database, badge: 'MongoDB' }
            ].map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl font-medium transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-luxury-gold-antique/20 to-luxury-gold-champagne/15 text-luxury-gold-champagne border border-luxury-gold-champagne/40 font-semibold'
                      : 'text-luxury-ivory-muted hover:bg-luxury-charcoal/50 hover:text-luxury-ivory'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </div>

                  {item.badge && (
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${item.badgeColor || 'bg-luxury-black text-luxury-ivory-soft border border-luxury-gold-muted/20'}`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer: Mode switcher */}
        <div className="p-4 border-t border-luxury-gold-muted/20 bg-luxury-black/60">
          <div className="text-[11px] text-luxury-ivory-muted mb-2 font-mono">
            Active Session: Admin Terminal
          </div>
          <button
            onClick={() => setCurrentRole('customer')}
            className="w-full py-2.5 px-3 rounded-xl bg-luxury-gold-champagne text-luxury-black font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-luxury-glow hover:opacity-95 transition-opacity"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Switch to Customer View
          </button>
        </div>
      </aside>

      {/* 2. MAIN CONTENT AREA */}
      <main className="flex-1 p-6 lg:p-10 overflow-y-auto">
        {/* TAB 1: EXECUTIVE OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-8 max-w-6xl">
            {/* Header */}
            <div>
              <span className="text-xs uppercase tracking-widest text-luxury-gold-champagne font-semibold font-mono">
                Executive Command Center
              </span>
              <h2 className="font-serif text-3xl font-bold text-luxury-ivory mt-1">
                Gupta Jewellers Boutique Analytics
              </h2>
            </div>

            {/* KPI Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="p-5 rounded-2xl bg-[#141419] border border-luxury-gold-muted/30 shadow-lg">
                <span className="text-xs uppercase text-luxury-ivory-muted font-sans font-medium block">
                  Total Vault Inventory Value
                </span>
                <div className="font-serif text-2xl sm:text-3xl font-bold text-luxury-gold-champagne mt-2">
                  ₹{(totalInventoryValue / 100000).toFixed(2)} Lakhs
                </div>
                <div className="text-[11px] text-emerald-400 mt-2 flex items-center gap-1 font-mono">
                  <span>● {products.length} Active SKUs in Showroom</span>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#141419] border border-luxury-gold-muted/30 shadow-lg">
                <span className="text-xs uppercase text-luxury-ivory-muted font-sans font-medium block">
                  Active Table Requests
                </span>
                <div className="font-serif text-2xl sm:text-3xl font-bold text-amber-300 mt-2">
                  {activeRequestsCount}
                </div>
                <div className="text-[11px] text-amber-400 mt-2 flex items-center gap-1 font-mono">
                  <span>● {pendingRequestsCount} Pending Staff Assignment</span>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#141419] border border-luxury-gold-muted/30 shadow-lg">
                <span className="text-xs uppercase text-luxury-ivory-muted font-sans font-medium block">
                  24K Gold Benchmark (10g)
                </span>
                <div className="font-serif text-2xl sm:text-3xl font-bold text-luxury-ivory mt-2">
                  ₹{rates.gold24k.toLocaleString('en-IN')}
                </div>
                <div className="text-[11px] text-luxury-gold-champagne mt-2 flex items-center gap-1 font-mono">
                  <span>● 22K (916): ₹{rates.gold22k.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#141419] border border-luxury-gold-muted/30 shadow-lg">
                <span className="text-xs uppercase text-luxury-ivory-muted font-sans font-medium block">
                  Showroom Floor Gemologists
                </span>
                <div className="font-serif text-2xl sm:text-3xl font-bold text-blue-300 mt-2">
                  {salesmen.length} Active
                </div>
                <div className="text-[11px] text-blue-400 mt-2 flex items-center gap-1 font-mono">
                  <span>● 100% Floor Attendance</span>
                </div>
              </div>
            </div>

            {/* Recent Showroom Requests Quick View */}
            <div className="p-6 rounded-3xl bg-[#141419] border border-luxury-gold-muted/30 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-xl font-bold text-luxury-ivory">
                    Live Showroom Counter Calls
                  </h3>
                  <p className="text-xs text-luxury-ivory-muted font-sans">
                    Real-time requests triggered by guests scanning QR codes at display tables.
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('requests')}
                  className="text-xs text-luxury-gold-champagne hover:underline font-semibold flex items-center gap-1"
                >
                  <span>View All Queue</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="space-y-3">
                {showroomRequests.slice(0, 3).map((req) => (
                  <div
                    key={req.id}
                    className="p-4 rounded-2xl bg-luxury-black/70 border border-luxury-gold-muted/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3.5">
                      <img
                        src={req.productImage}
                        alt={req.productName}
                        className="w-12 h-12 rounded-xl object-cover border border-luxury-gold-muted/30 shrink-0"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-luxury-gold-champagne">{req.id}</span>
                          <span className="text-[10px] text-luxury-ivory-muted">• {req.counter}</span>
                        </div>
                        <h4 className="text-xs font-semibold text-luxury-ivory">{req.productName}</h4>
                        <span className="text-[11px] text-luxury-ivory-muted">Guest: {req.customerName}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 self-end sm:self-center">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        req.status === 'completed'
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : req.status === 'in-presentation'
                          ? 'bg-blue-500/20 text-blue-300'
                          : req.status === 'assigned'
                          ? 'bg-purple-500/20 text-purple-300'
                          : 'bg-amber-500/20 text-amber-300 animate-pulse'
                      }`}>
                        {req.status}
                      </span>

                      <button
                        onClick={() => setActiveTab('requests')}
                        className="px-3 py-1.5 rounded-lg bg-luxury-charcoal hover:bg-luxury-card text-xs text-luxury-ivory border border-luxury-gold-muted/30"
                      >
                        Manage
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PRODUCT MANAGEMENT */}
        {activeTab === 'products' && (
          <div className="space-y-6 max-w-6xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase tracking-widest text-luxury-gold-champagne font-semibold font-mono">
                  Inventory Catalog
                </span>
                <h2 className="font-serif text-3xl font-bold text-luxury-ivory mt-1">
                  Fine Jewellery Products ({products.length})
                </h2>
              </div>

              <button
                onClick={() => setIsAddProductOpen(true)}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-luxury-gold-antique to-luxury-gold-champagne text-luxury-black font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-luxury-glow hover:opacity-95"
              >
                <Plus className="w-4 h-4" />
                Add New Masterpiece
              </button>
            </div>

            {/* Products Table */}
            <div className="rounded-3xl bg-[#141419] border border-luxury-gold-muted/30 overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-luxury-ivory">
                  <thead className="bg-luxury-black/70 text-luxury-gold-muted uppercase text-[10px] tracking-wider border-b border-luxury-gold-muted/20">
                    <tr>
                      <th className="py-3.5 px-4">Jewellery Piece</th>
                      <th className="py-3.5 px-4">Category & SKU</th>
                      <th className="py-3.5 px-4">Purity & Metal</th>
                      <th className="py-3.5 px-4">Gross Wt</th>
                      <th className="py-3.5 px-4">Price (₹)</th>
                      <th className="py-3.5 px-4">Vault Status</th>
                      <th className="py-3.5 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-luxury-gold-muted/15 font-sans">
                    {products.map((p) => (
                      <tr key={p.id} className="hover:bg-luxury-charcoal/30 transition-colors">
                        <td className="py-3.5 px-4 flex items-center gap-3">
                          <img
                            src={p.image}
                            alt={p.name}
                            className="w-12 h-12 rounded-xl object-cover border border-luxury-gold-muted/30 shrink-0"
                          />
                          <div>
                            <span className="font-semibold text-luxury-ivory block line-clamp-1">{p.name}</span>
                            <span className="text-[10px] text-luxury-ivory-muted">{p.gemstones?.slice(0, 30)}...</span>
                          </div>
                        </td>

                        <td className="py-3.5 px-4">
                          <span className="capitalize text-luxury-gold-champagne font-medium">{p.category}</span>
                          <span className="block font-mono text-[10px] text-luxury-ivory-muted">{p.sku}</span>
                        </td>

                        <td className="py-3.5 px-4">
                          <span>{p.purity}</span>
                          <span className="block text-[10px] text-luxury-ivory-muted">{p.metal}</span>
                        </td>

                        <td className="py-3.5 px-4 font-mono font-medium">
                          {p.grossWeight}
                        </td>

                        <td className="py-3.5 px-4 font-serif font-bold text-luxury-gold-champagne text-sm">
                          ₹{p.price.toLocaleString('en-IN')}
                        </td>

                        <td className="py-3.5 px-4">
                          <button
                            onClick={() => updateProduct(p.id, { inStock: !p.inStock })}
                            className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                              p.inStock
                                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                                : 'bg-red-500/20 text-red-300 border border-red-500/30'
                            }`}
                          >
                            {p.inStock ? 'Available' : 'In Vault'}
                          </button>
                        </td>

                        <td className="py-3.5 px-4 text-right">
                          <button
                            onClick={() => deleteProduct(p.id)}
                            className="p-1.5 rounded-lg text-luxury-ivory-muted hover:text-red-400 hover:bg-red-500/10 transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: DAILY BOARD RATES MANAGEMENT */}
        {activeTab === 'rates' && (
          <div className="space-y-6 max-w-4xl">
            <div>
              <span className="text-xs uppercase tracking-widest text-luxury-gold-champagne font-semibold font-mono">
                Metal Rate Governance
              </span>
              <h2 className="font-serif text-3xl font-bold text-luxury-ivory mt-1">
                Update Daily Showroom Board Rates
              </h2>
              <p className="text-xs text-luxury-ivory-muted font-sans mt-1">
                Updating these values instantly recalculates the customer metal estimator, ticker banner, and sample item totals across the site.
              </p>
            </div>

            <form onSubmit={handleSaveRates} className="p-8 rounded-3xl bg-[#141419] border border-luxury-gold-muted/30 shadow-xl space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-luxury-gold-muted block mb-1.5">
                    Gold 24K Pure (₹ per 10g)
                  </label>
                  <input
                    type="number"
                    value={editingRates.gold24k}
                    onChange={(e) => setEditingRates({ ...editingRates, gold24k: parseInt(e.target.value) || 0 })}
                    className="w-full bg-luxury-black border border-luxury-gold-muted/40 rounded-xl px-3.5 py-2.5 text-luxury-ivory font-mono text-sm focus:outline-none focus:border-luxury-gold-champagne"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-luxury-gold-muted block mb-1.5">
                    Gold 22K 916 Hallmark (₹ per 10g)
                  </label>
                  <input
                    type="number"
                    value={editingRates.gold22k}
                    onChange={(e) => setEditingRates({ ...editingRates, gold22k: parseInt(e.target.value) || 0 })}
                    className="w-full bg-luxury-black border border-luxury-gold-muted/40 rounded-xl px-3.5 py-2.5 text-luxury-ivory font-mono text-sm focus:outline-none focus:border-luxury-gold-champagne"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-luxury-gold-muted block mb-1.5">
                    Gold 18K 750 Diamond Mount (₹ per 10g)
                  </label>
                  <input
                    type="number"
                    value={editingRates.gold18k}
                    onChange={(e) => setEditingRates({ ...editingRates, gold18k: parseInt(e.target.value) || 0 })}
                    className="w-full bg-luxury-black border border-luxury-gold-muted/40 rounded-xl px-3.5 py-2.5 text-luxury-ivory font-mono text-sm focus:outline-none focus:border-luxury-gold-champagne"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-luxury-gold-muted block mb-1.5">
                    Gold 14K 585 Modern (₹ per 10g)
                  </label>
                  <input
                    type="number"
                    value={editingRates.gold14k}
                    onChange={(e) => setEditingRates({ ...editingRates, gold14k: parseInt(e.target.value) || 0 })}
                    className="w-full bg-luxury-black border border-luxury-gold-muted/40 rounded-xl px-3.5 py-2.5 text-luxury-ivory font-mono text-sm focus:outline-none focus:border-luxury-gold-champagne"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-luxury-gold-muted block mb-1.5">
                    Silver 999 Fine Bullion (₹ per 1kg)
                  </label>
                  <input
                    type="number"
                    value={editingRates.silver999}
                    onChange={(e) => setEditingRates({ ...editingRates, silver999: parseInt(e.target.value) || 0 })}
                    className="w-full bg-luxury-black border border-luxury-gold-muted/40 rounded-xl px-3.5 py-2.5 text-luxury-ivory font-mono text-sm focus:outline-none focus:border-luxury-gold-champagne"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-luxury-gold-muted block mb-1.5">
                    Silver 925 Sterling (₹ per 1kg)
                  </label>
                  <input
                    type="number"
                    value={editingRates.silver925}
                    onChange={(e) => setEditingRates({ ...editingRates, silver925: parseInt(e.target.value) || 0 })}
                    className="w-full bg-luxury-black border border-luxury-gold-muted/40 rounded-xl px-3.5 py-2.5 text-luxury-ivory font-mono text-sm focus:outline-none focus:border-luxury-gold-champagne"
                    required
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-luxury-gold-muted/20 flex items-center justify-between">
                <span className="text-xs text-luxury-ivory-muted">
                  Current Timestamp: {rates.lastUpdated}
                </span>

                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-luxury-gold-antique to-luxury-gold-champagne text-luxury-black font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-luxury-glow hover:opacity-95"
                >
                  {ratesSaved ? <Check className="w-4 h-4" /> : <TrendingUp className="w-4 h-4" />}
                  {ratesSaved ? 'Rates Dispatched to Storefront!' : 'Save & Publish Rates'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* TAB 4: QR SHOWROOM QUEUE */}
        {activeTab === 'requests' && (
          <div className="space-y-6 max-w-6xl">
            <div>
              <span className="text-xs uppercase tracking-widest text-luxury-gold-champagne font-semibold font-mono">
                Floor Orchestration
              </span>
              <h2 className="font-serif text-3xl font-bold text-luxury-ivory mt-1">
                In-Store QR Showroom Requests ({showroomRequests.length})
              </h2>
              <p className="text-xs text-luxury-ivory-muted font-sans mt-1">
                Assign requests to sales specialists and advance them through the safe vault dispatch pipeline.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {showroomRequests.map((req) => (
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
                        <span className="text-xs text-luxury-ivory-muted">• {req.counter}</span>
                        <span className="text-[10px] text-luxury-ivory-muted">({req.timestamp})</span>
                      </div>
                      <h4 className="font-serif text-base font-bold text-luxury-ivory mt-0.5">{req.productName}</h4>
                      <p className="text-xs text-luxury-ivory-soft">
                        Guest: <span className="font-semibold text-luxury-gold-champagne">{req.customerName}</span> ({req.customerPhone})
                      </p>
                      <p className="text-[11px] text-luxury-ivory-muted italic mt-0.5">"{req.notes}"</p>
                    </div>
                  </div>

                  {/* Actions & Status Controls */}
                  <div className="flex flex-wrap items-center gap-3 self-end md:self-center">
                    {/* Assign Salesman Dropdown */}
                    <div className="flex flex-col text-left">
                      <span className="text-[10px] uppercase text-luxury-gold-muted font-mono mb-1">Assigned Specialist:</span>
                      <select
                        value={req.assignedTo}
                        onChange={(e) => updateRequestStatus(req.id, req.status, e.target.value)}
                        className="bg-luxury-black border border-luxury-gold-muted/40 rounded-lg px-2.5 py-1.5 text-xs text-luxury-ivory focus:outline-none focus:border-luxury-gold-champagne"
                      >
                        <option value="Unassigned">Unassigned</option>
                        {salesmen.map(s => (
                          <option key={s.id} value={s.name}>{s.name}</option>
                        ))}
                      </select>
                    </div>

                    {/* Status Dropdown */}
                    <div className="flex flex-col text-left">
                      <span className="text-[10px] uppercase text-luxury-gold-muted font-mono mb-1">Vault Status:</span>
                      <select
                        value={req.status}
                        onChange={(e) => updateRequestStatus(req.id, e.target.value)}
                        className={`rounded-lg px-2.5 py-1.5 text-xs font-bold uppercase tracking-wider border focus:outline-none ${
                          req.status === 'completed'
                            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                            : req.status === 'in-presentation'
                            ? 'bg-blue-500/20 text-blue-300 border-blue-500/40'
                            : req.status === 'assigned'
                            ? 'bg-purple-500/20 text-purple-300 border-purple-500/40'
                            : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                        }`}
                      >
                        <option value="pending" className="bg-luxury-black text-amber-300">Pending</option>
                        <option value="assigned" className="bg-luxury-black text-purple-300">Assigned</option>
                        <option value="in-presentation" className="bg-luxury-black text-blue-300">In Presentation</option>
                        <option value="completed" className="bg-luxury-black text-emerald-300">Completed</option>
                      </select>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: PATRON REVIEWS */}
        {activeTab === 'reviews' && (
          <div className="space-y-6 max-w-5xl">
            <div>
              <span className="text-xs uppercase tracking-widest text-luxury-gold-champagne font-semibold font-mono">
                Reputation Management
              </span>
              <h2 className="font-serif text-3xl font-bold text-luxury-ivory mt-1">
                Customer Reviews & Testimonials ({reviews.length})
              </h2>
            </div>

            <div className="space-y-4">
              {reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="p-5 rounded-2xl bg-[#141419] border border-luxury-gold-muted/30 shadow-lg flex items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-luxury-ivory text-sm">{rev.author}</span>
                      <span className="text-xs text-luxury-ivory-muted">({rev.city})</span>
                      <span className="text-xs text-luxury-gold-champagne font-bold">★ {rev.rating}.0</span>
                    </div>
                    <h4 className="text-xs font-serif font-bold text-luxury-gold-champagne">"{rev.title}"</h4>
                    <p className="text-xs text-luxury-ivory-soft/80 font-sans">{rev.comment}</p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      rev.approved !== false
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        : 'bg-red-500/20 text-red-300 border border-red-500/30'
                    }`}>
                      {rev.approved !== false ? 'Published' : 'Hidden'}
                    </span>

                    <button
                      onClick={() => toggleReviewApproval(rev.id)}
                      className="px-3 py-1.5 rounded-lg bg-luxury-charcoal hover:bg-luxury-card text-xs text-luxury-ivory border border-luxury-gold-muted/30"
                    >
                      {rev.approved !== false ? 'Hide Review' : 'Approve & Publish'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: SALESMEN */}
        {activeTab === 'salesmen' && (
          <div className="space-y-6 max-w-5xl">
            <div>
              <span className="text-xs uppercase tracking-widest text-luxury-gold-champagne font-semibold font-mono">
                Staff Directory
              </span>
              <h2 className="font-serif text-3xl font-bold text-luxury-ivory mt-1">
                Showroom Floor Gemologists ({salesmen.length})
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {salesmen.map(s => (
                <div
                  key={s.id}
                  className="p-6 rounded-3xl bg-[#141419] border border-luxury-gold-muted/30 shadow-xl flex flex-col items-center text-center space-y-4"
                >
                  <img
                    src={s.avatar}
                    alt={s.name}
                    className="w-20 h-20 rounded-full object-cover border-2 border-luxury-gold-champagne/40"
                  />
                  <div>
                    <h3 className="font-serif text-lg font-bold text-luxury-ivory">{s.name}</h3>
                    <p className="text-xs text-luxury-gold-champagne font-sans mt-0.5">{s.role}</p>
                    <span className="text-[11px] font-mono text-luxury-ivory-muted block mt-1">{s.phone}</span>
                  </div>

                  <div className="w-full pt-4 border-t border-luxury-gold-muted/20 flex justify-around text-xs">
                    <div>
                      <span className="text-luxury-ivory-muted block text-[10px]">Client Rating</span>
                      <strong className="text-luxury-gold-champagne">★ {s.rating}</strong>
                    </div>
                    <div>
                      <span className="text-luxury-ivory-muted block text-[10px]">Active Tables</span>
                      <strong className="text-luxury-ivory">{s.activeRequests}</strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 7: MERN ARCHITECTURE BLUEPRINT */}
        {activeTab === 'architecture' && (
          <div className="space-y-6 max-w-5xl">
            <div>
              <span className="text-xs uppercase tracking-widest text-purple-400 font-semibold font-mono">
                Technology Roadmap & API Specification
              </span>
              <h2 className="font-serif text-3xl font-bold text-luxury-ivory mt-1">
                Gupta Jewellers MERN Stack Plan
              </h2>
              <p className="text-xs text-luxury-ivory-muted font-sans mt-1">
                Ready-to-deploy MongoDB Schema models, Express controllers, and Cloudinary media integration.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Product Schema Card */}
              <div className="p-6 rounded-3xl bg-[#141419] border border-luxury-gold-muted/30 space-y-3">
                <div className="flex items-center gap-2 text-luxury-gold-champagne font-mono text-xs font-bold">
                  <Database className="w-4 h-4" />
                  <span>models/Product.js (Mongoose)</span>
                </div>
                <pre className="p-4 rounded-2xl bg-luxury-black font-mono text-[11px] text-luxury-ivory-soft overflow-x-auto border border-luxury-gold-muted/15">
{`const productSchema = new mongoose.Schema({
  sku: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  category: { type: String, enum: ['bridal', 'necklaces', 'solitaires', 'bangles', 'silver'] },
  grossWeightGrams: { type: Number, required: true },
  netGoldWeightGrams: { type: Number, required: true },
  purity: { type: String, enum: ['24K', '22K', '18K', '14K', '999', '925'] },
  huidCode: { type: String, required: true },
  diamondCertification: { lab: String, certNumber: String },
  cloudinaryImages: [{ url: String, publicId: String }],
  inStock: { type: Boolean, default: true }
}, { timestamps: true });`}
                </pre>
              </div>

              {/* Showroom Request Schema Card */}
              <div className="p-6 rounded-3xl bg-[#141419] border border-luxury-gold-muted/30 space-y-3">
                <div className="flex items-center gap-2 text-purple-400 font-mono text-xs font-bold">
                  <Database className="w-4 h-4" />
                  <span>models/ShowroomRequest.js</span>
                </div>
                <pre className="p-4 rounded-2xl bg-luxury-black font-mono text-[11px] text-luxury-ivory-soft overflow-x-auto border border-luxury-gold-muted/15">
{`const showroomRequestSchema = new mongoose.Schema({
  token: { type: String, default: () => 'REQ-' + nanoid(6) },
  tableCounter: { type: String, required: true },
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  customerName: String,
  customerPhone: String,
  assignedSalesmanId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  status: { 
    type: String, 
    enum: ['pending', 'assigned', 'in-presentation', 'completed'], 
    default: 'pending' 
  }
}, { timestamps: true });`}
                </pre>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ADD PRODUCT MODAL */}
      {isAddProductOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-xl bg-[#141419] border border-luxury-gold-muted/40 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5 my-8">
            <div className="flex items-center justify-between pb-4 border-b border-luxury-gold-muted/20">
              <h3 className="font-serif text-xl font-bold text-luxury-ivory">Add New Jewellery Masterpiece</h3>
              <button
                onClick={() => setIsAddProductOpen(false)}
                className="w-8 h-8 rounded-full bg-luxury-black border border-luxury-gold-muted/30 flex items-center justify-center text-luxury-ivory"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateProduct} className="space-y-4 text-xs">
              <div>
                <label className="font-semibold text-luxury-gold-muted block mb-1">Piece Title</label>
                <input
                  type="text"
                  value={newProductForm.name}
                  onChange={(e) => setNewProductForm({ ...newProductForm, name: e.target.value })}
                  placeholder="e.g. Royal Nizam Emerald & Polki Choker"
                  className="w-full bg-luxury-black border border-luxury-gold-muted/40 rounded-xl px-3.5 py-2 text-luxury-ivory"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-luxury-gold-muted block mb-1">Category</label>
                  <select
                    value={newProductForm.category}
                    onChange={(e) => setNewProductForm({ ...newProductForm, category: e.target.value })}
                    className="w-full bg-luxury-black border border-luxury-gold-muted/40 rounded-xl px-3 py-2 text-luxury-ivory"
                  >
                    <option value="bridal">Bridal & Polki Sets</option>
                    <option value="necklaces">Royal Gold Necklaces</option>
                    <option value="solitaires">Solitaires & Rings</option>
                    <option value="bangles">Antique Bangles</option>
                    <option value="earrings">Heritage Earrings</option>
                    <option value="silver">Sterling Silver</option>
                  </select>
                </div>

                <div>
                  <label className="font-semibold text-luxury-gold-muted block mb-1">Price (₹)</label>
                  <input
                    type="number"
                    value={newProductForm.price}
                    onChange={(e) => setNewProductForm({ ...newProductForm, price: parseInt(e.target.value) || 0 })}
                    className="w-full bg-luxury-black border border-luxury-gold-muted/40 rounded-xl px-3 py-2 text-luxury-ivory font-mono"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-luxury-gold-muted block mb-1">Gross Weight</label>
                  <input
                    type="text"
                    value={newProductForm.grossWeight}
                    onChange={(e) => setNewProductForm({ ...newProductForm, grossWeight: e.target.value })}
                    placeholder="e.g. 52.40 g"
                    className="w-full bg-luxury-black border border-luxury-gold-muted/40 rounded-xl px-3 py-2 text-luxury-ivory"
                  />
                </div>

                <div>
                  <label className="font-semibold text-luxury-gold-muted block mb-1">Purity</label>
                  <input
                    type="text"
                    value={newProductForm.purity}
                    onChange={(e) => setNewProductForm({ ...newProductForm, purity: e.target.value })}
                    placeholder="e.g. 22K (916 BIS Hallmarked)"
                    className="w-full bg-luxury-black border border-luxury-gold-muted/40 rounded-xl px-3 py-2 text-luxury-ivory"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-luxury-gold-muted block mb-1">Product Photograph URL</label>
                <input
                  type="url"
                  value={newProductForm.image}
                  onChange={(e) => setNewProductForm({ ...newProductForm, image: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-luxury-black border border-luxury-gold-muted/40 rounded-xl px-3.5 py-2 text-luxury-ivory"
                  required
                />
              </div>

              <div className="pt-3 border-t border-luxury-gold-muted/20 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddProductOpen(false)}
                  className="px-4 py-2 rounded-xl border border-luxury-gold-muted/30 text-luxury-ivory"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-luxury-gold-champagne text-luxury-black font-bold uppercase tracking-wider text-xs"
                >
                  Publish to Catalogue
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};


import React from 'react';
import { useJewellery } from './context/JewelleryContext';

// Layout
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';

// Customer Sections
import { HeroSection } from './components/customer/HeroSection';
import { CircularCategoriesSection } from './components/customer/CircularCategoriesSection';
import { BoardRatesSection } from './components/customer/BoardRatesSection';
import { CategorySection } from './components/customer/CategorySection';
import { ProductCatalogue } from './components/customer/ProductCatalogue';
import { ExhibitionSection } from './components/customer/ExhibitionSection';
import { Three3DExperienceSection } from './components/customer/Three3DExperienceSection';
import { HeritageStorySection } from './components/customer/HeritageStorySection';
import { EditorialBanner } from './components/customer/EditorialBanner';
import { ModelShowcase } from './components/customer/ModelShowcase';
import { ReviewsSection } from './components/customer/ReviewsSection';
import { TrustCertifications } from './components/customer/TrustCertifications';
import { BoutiqueLocator } from './components/customer/BoutiqueLocator';

// Global Modals & Drawers
import { ProductModal } from './components/customer/ProductModal';
import { PriceCalculatorModal } from './components/calculator/PriceCalculatorModal';
import { ShowroomQRModal } from './components/showroom/ShowroomQRModal';
import { WishlistDrawer } from './components/customer/WishlistDrawer';

// Role Dashboards
import { AdminDashboard } from './components/admin/AdminDashboard';
import { SalesmanDashboard } from './components/salesman/SalesmanDashboard';

export default function App() {
  const { currentRole, setCurrentRole, activeCustomerRequest, setIsShowroomModalOpen } = useJewellery();

  return (
    <div className="min-h-screen bg-luxury-black font-sans selection:bg-luxury-gold-base/30 selection:text-luxury-gold-light">
      {/* Role-based Router View */}
      {currentRole === 'admin' ? (
        <AdminDashboard />
      ) : currentRole === 'salesman' ? (
        <SalesmanDashboard />
      ) : (
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-1">
            <HeroSection />
            <CircularCategoriesSection />
            <BoardRatesSection />
            <CategorySection />
            <ProductCatalogue />
            <ExhibitionSection />
            <Three3DExperienceSection />
            <HeritageStorySection />
            <EditorialBanner />
            <ModelShowcase />
            <ReviewsSection />
            <TrustCertifications />
            <BoutiqueLocator />
          </main>
          <Footer />
        </div>
      )}

      {/* Global Modals & Drawers */}
      <ProductModal />
      <PriceCalculatorModal />
      <ShowroomQRModal />
      <WishlistDrawer />

      {/* Floating Active Request Tracker Badge (if customer placed a request) */}
      {activeCustomerRequest && currentRole === 'customer' && (
        <button
          onClick={() => setIsShowroomModalOpen(true)}
          className="fixed bottom-5 right-5 z-40 px-4 py-3 rounded-2xl bg-gradient-to-r from-luxury-gold-antique to-luxury-gold-champagne text-luxury-black font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-luxury-glow hover:opacity-95 transition-all animate-bounce"
        >
          <Smartphone className="w-4 h-4" />
          <span>Track Table Call: {activeCustomerRequest.id} ({activeCustomerRequest.status})</span>
        </button>
      )}
    </div>
  );
}


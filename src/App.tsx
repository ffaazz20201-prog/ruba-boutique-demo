import React from 'react';
import { MessageCircle } from 'lucide-react';
import { StoreProvider, useStore } from './context/StoreContext';
import { STORE_INFO, getProductById } from './data/store';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Header } from './components/Header';
import { Search } from './components/Search';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { QuickViewModal } from './components/QuickViewModal';
import { MobileBottomNav } from './components/MobileBottomNav';
import { AtelierLoader } from './components/AtelierLoader';
import { ProductDetails } from './components/ProductDetails';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { BrandsPage } from './pages/BrandsPage';
import { OffersPage } from './pages/OffersPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PolicyPage } from './pages/PolicyPage';

const StoreShell: React.FC = () => {
  const { route, navigate, toast } = useStore();

  const renderPage = () => {
    switch (route.page) {
      case 'home':
        return <HomePage />;
      case 'products':
        return (
          <ProductsPage
            initialCategoryId={route.categoryId}
            initialBrandId={route.brandId}
            initialQuery={route.query}
          />
        );
      case 'category':
        return <ProductsPage initialCategoryId={route.categoryId} lockCategory />;
      case 'brands':
        return <BrandsPage selectedBrandId={route.brandId} />;
      case 'offers':
        return <OffersPage />;
      case 'product': {
        const prod = getProductById(route.productId);
        if (!prod) {
          return (
            <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
              <h1 className="text-2xl font-extrabold text-[#2A1F18]">المنتج غير موجود</h1>
              <p className="text-sm text-[#726356]">
                تعذر العثور على المنتج المطلوب في الكتالوج الحالي.
              </p>
              <button
                type="button"
                onClick={() => navigate({ page: 'products' })}
                className="px-5 py-2.5 rounded-full bg-[#3B2E26] text-white text-sm font-bold cursor-pointer"
              >
                العودة لجميع المنتجات
              </button>
            </div>
          );
        }
        return <ProductDetails product={prod} />;
      }
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'policy':
        return <PolicyPage policyKey={route.policyKey} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F3EB] text-[#2A1F18] pb-20 lg:pb-0">
      <AtelierLoader />
      <AnnouncementBar />
      <Header />
      <main className="flex-1">{renderPage()}</main>
      <Footer />

      {/* Overlays & Drawers */}
      <Search />
      <CartDrawer />
      <WishlistDrawer />
      <QuickViewModal />
      <MobileBottomNav />

      {/* Floating WhatsApp Concierge Button */}
      <a
        href={STORE_INFO.contact.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-20 lg:bottom-5 left-4 lg:left-5 z-30 flex items-center gap-2 px-3.5 lg:px-4 py-3 rounded-full bg-[#3B2E26] text-[#FBF8F3] border border-[#D8BC8A]/45 shadow-xl hover:bg-[#1F7A4C] hover:border-[#1F7A4C] transition-all group"
        aria-label="تواصل عبر واتساب بوتيك ربى"
      >
        <MessageCircle className="w-5 h-5 text-[#25D366] group-hover:text-white transition-colors" />
        <span className="hidden sm:inline text-xs font-bold">تواصل معنا</span>
      </a>

      {/* Subtle Toast */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-20 lg:bottom-5 right-4 lg:right-5 z-50 px-4 py-3 rounded-2xl bg-[#3B2E26] text-[#FBF8F3] border border-[#D8BC8A]/40 shadow-2xl text-xs sm:text-sm font-semibold animate-fade-up max-w-xs"
        >
          {toast.text}
        </div>
      )}
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <StoreProvider>
      <StoreShell />
    </StoreProvider>
  );
};

export default App;

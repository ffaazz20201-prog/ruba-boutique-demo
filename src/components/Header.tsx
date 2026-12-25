import React, { useState } from 'react';
import {
  Search as SearchIcon,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  MessageCircle,
  ExternalLink,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { BRAND_CATEGORIES, MAIN_CATEGORIES, STORE_INFO } from '../data/store';
import { useStore } from '../context/StoreContext';

export const Header: React.FC = () => {
  const {
    route,
    navigate,
    cartCount,
    wishlist,
    setCartOpen,
    setWishlistOpen,
    setSearchOpen,
    isMobileMenuOpen,
    setMobileMenuOpen,
    isAudioPlaying,
    toggleAudio,
  } = useStore();

  const [openDropdown, setOpenDropdown] = useState<'categories' | 'brands' | null>(null);

  const navItemClass = (active: boolean) =>
    `px-3 py-2 text-[13.5px] font-medium transition-colors rounded-lg cursor-pointer ${
      active
        ? 'text-[#8C6A37] bg-[#EDE4D6]/70 font-semibold'
        : 'text-[#2A1F18] hover:text-[#8C6A37] hover:bg-[#EFE7DA]/60'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-[#FBF8F3]/95 backdrop-blur-md border-b border-[#E7DEC9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[72px] flex items-center justify-between gap-3">
        {/* Right: Mobile menu + Minimal Atelier Logo */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            id="mobile-menu-toggle"
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-2 rounded-xl text-[#2A1F18] hover:bg-[#EFE7DA] transition-colors cursor-pointer"
            aria-label="فتح القائمة"
          >
            <Menu className="w-5 h-5 stroke-[1.75]" />
          </button>

          <button
            id="header-logo"
            type="button"
            onClick={() => navigate({ page: 'home' })}
            className="flex items-center gap-2.5 sm:gap-3 text-right group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-full overflow-hidden bg-[#2A1F18] border border-[#B08D57]/50 shrink-0 group-hover:border-[#B08D57] transition-colors">
              <img
                src={STORE_INFO.logo}
                alt={STORE_INFO.fullTitle}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="leading-tight whitespace-nowrap">
              <div className="font-en-serif text-base sm:text-xl font-semibold tracking-[0.18em] uppercase text-[#2A1F18]">
                RUBA
              </div>
              <div className="text-[10px] sm:text-[11px] text-[#8C6A37] font-medium tracking-wide">
                بوتيك ربى • عطور وعناية
              </div>
            </div>
          </button>
        </div>

        {/* Center: Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="التنقل الرئيسي">
          <button
            type="button"
            onClick={() => navigate({ page: 'home' })}
            className={navItemClass(route.page === 'home')}
          >
            الرئيسية
          </button>

          <button
            type="button"
            onClick={() => navigate({ page: 'products' })}
            className={navItemClass(route.page === 'products' && !route.categoryId && !route.brandId)}
          >
            جميع المنتجات
          </button>

          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('categories')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() =>
                setOpenDropdown((prev) => (prev === 'categories' ? null : 'categories'))
              }
              className={`${navItemClass(route.page === 'category')} inline-flex items-center gap-1`}
            >
              <span>الأقسام</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-65" />
            </button>
            {openDropdown === 'categories' && (
              <div className="absolute right-0 top-full pt-2 w-60 z-50">
                <div className="bg-[#FBF8F3] rounded-2xl shadow-xl border border-[#E6DCCB] p-2 space-y-1">
                  {MAIN_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setOpenDropdown(null);
                        navigate({ page: 'category', categoryId: cat.id });
                      }}
                      className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm text-[#2A1F18] hover:bg-white hover:text-[#8C6A37] transition-colors cursor-pointer"
                    >
                      <span className="font-medium">{cat.displayName}</span>
                      <span className="text-xs text-[#726356] bg-[#EFE7DA] px-2 py-0.5 rounded-full tabular-nums">
                        {cat.productCount}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('brands')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() => navigate({ page: 'brands' })}
              className={`${navItemClass(route.page === 'brands')} inline-flex items-center gap-1`}
            >
              <span>الماركات</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-65" />
            </button>
            {openDropdown === 'brands' && (
              <div className="absolute right-0 top-full pt-2 w-64 z-50">
                <div className="bg-[#FBF8F3] rounded-2xl shadow-xl border border-[#E6DCCB] p-2 space-y-1">
                  {BRAND_CATEGORIES.map((brand) => (
                    <button
                      key={brand.id}
                      type="button"
                      onClick={() => {
                        setOpenDropdown(null);
                        navigate({ page: 'brands', brandId: brand.id });
                      }}
                      className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm text-[#2A1F18] hover:bg-white hover:text-[#8C6A37] transition-colors cursor-pointer"
                    >
                      <span className="font-medium">{brand.displayName}</span>
                      <span className="text-xs text-[#726356] bg-[#EFE7DA] px-2 py-0.5 rounded-full tabular-nums">
                        {brand.productCount}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => navigate({ page: 'offers' })}
            className={navItemClass(route.page === 'offers')}
          >
            العروض والبكجات
          </button>

          <button
            type="button"
            onClick={() => navigate({ page: 'about' })}
            className={navItemClass(route.page === 'about')}
          >
            من نحن
          </button>

          <button
            type="button"
            onClick={() => navigate({ page: 'contact' })}
            className={navItemClass(route.page === 'contact')}
          >
            تواصل معنا
          </button>
        </nav>

        {/* Left: Refined Minimal Action Icons */}
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            id="header-audio-btn"
            type="button"
            onClick={toggleAudio}
            className={`p-2 sm:p-2.5 rounded-full border transition-all cursor-pointer ${
              isAudioPlaying
                ? 'bg-[#3B2E26] text-[#D8BC8A] border-[#3B2E26]'
                : 'bg-white/80 text-[#5C4E42] border-[#E6DCCB] hover:border-[#B08D57]'
            }`}
            aria-label={isAudioPlaying ? 'إيقاف موسيقى البوتيك' : 'تشغيل موسيقى البوتيك'}
            title={isAudioPlaying ? 'إيقاف صوت البوتيك' : 'تشغيل صوت البوتيك'}
          >
            {isAudioPlaying ? (
              <Volume2 className="w-4 h-4 stroke-[1.8]" />
            ) : (
              <VolumeX className="w-4 h-4 stroke-[1.75]" />
            )}
          </button>

          <button
            id="header-search-btn"
            type="button"
            onClick={() => setSearchOpen(true)}
            className="flex items-center gap-2 p-2.5 md:px-3.5 md:py-2 rounded-full md:rounded-xl bg-white/80 border border-[#E6DCCB] text-[#5C4E42] hover:border-[#B08D57] hover:text-[#2A1F18] transition-all text-sm cursor-pointer"
            aria-label="البحث عن المنتجات"
          >
            <SearchIcon className="w-4 h-4 stroke-[1.75] text-[#8C6A37]" />
            <span className="hidden md:inline text-xs text-[#726356]">ابحث عن عطر أو منتج...</span>
          </button>

          <button
            id="header-wishlist-btn"
            type="button"
            onClick={() => setWishlistOpen(true)}
            className="relative p-2.5 rounded-full hover:bg-[#EFE7DA] text-[#2A1F18] transition-colors cursor-pointer"
            aria-label="المفضلة"
          >
            <Heart className="w-5 h-5 stroke-[1.6]" />
            {wishlist.length > 0 && (
              <span className="absolute top-0.5 left-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#A66E7A] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                {wishlist.length}
              </span>
            )}
          </button>

          <button
            id="header-cart-btn"
            type="button"
            onClick={() => setCartOpen(true)}
            className="relative flex items-center gap-2 p-2.5 sm:px-3.5 sm:py-2 rounded-full sm:rounded-xl bg-[#3B2E26] text-[#FBF8F3] hover:bg-[#2A1F18] transition-colors cursor-pointer"
            aria-label="السلة التجريبية"
          >
            <ShoppingBag className="w-4 h-4 stroke-[1.75] text-[#D8BC8A]" />
            <span className="hidden sm:inline text-xs font-medium">السلة</span>
            <span className="min-w-[19px] h-[19px] px-1 rounded-full bg-[#B08D57] text-[#FBF8F3] text-[10px] font-bold flex items-center justify-center tabular-nums">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#2A1F18]/45 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-[84%] max-w-sm bg-[#FBF8F3] h-full shadow-2xl flex flex-col overflow-y-auto z-10">
            <div className="p-4 border-b border-[#E6DCCB] flex items-center justify-between bg-[#3B2E26] text-[#FBF8F3]">
              <div className="flex items-center gap-2.5">
                <img
                  src={STORE_INFO.logo}
                  alt={STORE_INFO.fullTitle}
                  className="w-9 h-9 rounded-full object-cover border border-[#B08D57]/60"
                />
                <div>
                  <div className="font-en-serif text-base tracking-[0.18em] uppercase">RUBA</div>
                  <div className="text-[10px] text-[#D8BC8A]">بوتيك ربى للعطور والعناية</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="إغلاق القائمة"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 space-y-5 flex-1">
              <div className="space-y-1">
                {[
                  { label: 'الرئيسية', action: () => navigate({ page: 'home' }) },
                  { label: 'جميع المنتجات', action: () => navigate({ page: 'products' }) },
                  { label: 'العروض والبكجات', action: () => navigate({ page: 'offers' }) },
                  { label: 'الماركات التجارية', action: () => navigate({ page: 'brands' }) },
                  { label: 'من نحن', action: () => navigate({ page: 'about' }) },
                  { label: 'تواصل معنا', action: () => navigate({ page: 'contact' }) },
                ].map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={item.action}
                    className="w-full text-right px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#2A1F18] hover:bg-[#EFE7DA] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div>
                <div className="px-3.5 mb-2 text-xs font-bold text-[#8C6A37]">الأقسام الرئيسية</div>
                <div className="space-y-1">
                  {MAIN_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => navigate({ page: 'category', categoryId: cat.id })}
                      className="w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-sm text-[#493C32] hover:bg-[#EFE7DA] cursor-pointer"
                    >
                      <span>{cat.displayName}</span>
                      <span className="text-xs text-[#726356] tabular-nums">{cat.productCount}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="px-3.5 mb-2 text-xs font-bold text-[#8C6A37]">الماركات المختارة</div>
                <div className="space-y-1">
                  {BRAND_CATEGORIES.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => navigate({ page: 'brands', brandId: b.id })}
                      className="w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-sm text-[#493C32] hover:bg-[#EFE7DA] cursor-pointer"
                    >
                      <span>{b.displayName}</span>
                      <span className="text-xs text-[#726356] tabular-nums">{b.productCount}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="px-3.5 mb-2 text-xs font-bold text-[#8C6A37]">السياسات</div>
                <div className="space-y-1 text-sm">
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'policy', policyKey: 'returns' })}
                    className="w-full text-right px-3.5 py-2 rounded-xl text-[#493C32] hover:bg-[#EFE7DA] cursor-pointer"
                  >
                    سياسة الاسترجاع والاستبدال
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'policy', policyKey: 'shipping' })}
                    className="w-full text-right px-3.5 py-2 rounded-xl text-[#493C32] hover:bg-[#EFE7DA] cursor-pointer"
                  >
                    سياسة الشحن والتوصيل
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'policy', policyKey: 'storePolicy' })}
                    className="w-full text-right px-3.5 py-2 rounded-xl text-[#493C32] hover:bg-[#EFE7DA] cursor-pointer"
                  >
                    سياسة البوتيك
                  </button>
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-[#E6DCCB] bg-white space-y-2">
              <a
                href={STORE_INFO.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#1F7A4C] text-white text-sm font-semibold hover:bg-[#19653F] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>تواصل عبر واتساب</span>
              </a>
              <a
                href={STORE_INFO.sallaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-[#DFD4C4] text-[#2A1F18] text-xs font-semibold hover:bg-[#F8F3EB]"
              >
                <span>زيارة المتجر الرسمي في سلة</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
};

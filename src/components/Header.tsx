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
  } = useStore();

  const [openDropdown, setOpenDropdown] = useState<'categories' | 'brands' | null>(null);

  const navItemClass = (active: boolean) =>
    `px-3 py-2 text-sm font-medium transition-colors rounded-lg cursor-pointer ${
      active
        ? 'text-[#8F6D3B] bg-[#B8925A]/10'
        : 'text-[#1F1B18] hover:text-[#8F6D3B] hover:bg-[#F2ECE2]/70'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E5DDD0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[74px] flex items-center justify-between gap-3">
        {/* Right: Mobile menu toggle + Brand Logo */}
        <div className="flex items-center gap-3">
          <button
            id="mobile-menu-toggle"
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-2 rounded-xl text-[#1F1B18] hover:bg-[#EFE7DB] transition-colors cursor-pointer"
            aria-label="فتح القائمة"
          >
            <Menu className="w-6 h-6" />
          </button>

          <button
            id="header-logo"
            type="button"
            onClick={() => navigate({ page: 'home' })}
            className="flex items-center gap-3 text-right group cursor-pointer"
          >
            <div className="w-11 h-11 rounded-full overflow-hidden bg-[#141312] border border-[#B8925A]/40 shrink-0 shadow-sm group-hover:border-[#B8925A] transition-colors">
              <img
                src={STORE_INFO.logo}
                alt={STORE_INFO.fullTitle}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="leading-tight whitespace-nowrap">
              <div className="text-sm sm:text-lg font-extrabold tracking-tight text-[#141312]">
                {STORE_INFO.arabicName}
              </div>
              <div className="text-[10px] sm:text-[11px] tracking-[0.16em] uppercase text-[#8F6D3B] font-medium">
                {STORE_INFO.name}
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

          {/* Categories Dropdown */}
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
              <ChevronDown className="w-4 h-4 opacity-70" />
            </button>
            {openDropdown === 'categories' && (
              <div className="absolute right-0 top-full pt-2 w-60 z-50">
                <div className="bg-white rounded-2xl shadow-xl border border-[#E7DFD3] p-2 space-y-1">
                  {MAIN_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setOpenDropdown(null);
                        navigate({ page: 'category', categoryId: cat.id });
                      }}
                      className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm text-[#1F1B18] hover:bg-[#FAF7F2] hover:text-[#8F6D3B] transition-colors cursor-pointer"
                    >
                      <span className="font-medium">{cat.displayName}</span>
                      <span className="text-xs text-[#6E655D] bg-[#F2ECE2] px-2 py-0.5 rounded-full tabular-nums">
                        {cat.productCount}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Brands Dropdown */}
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
              <ChevronDown className="w-4 h-4 opacity-70" />
            </button>
            {openDropdown === 'brands' && (
              <div className="absolute right-0 top-full pt-2 w-64 z-50">
                <div className="bg-white rounded-2xl shadow-xl border border-[#E7DFD3] p-2 space-y-1">
                  {BRAND_CATEGORIES.map((brand) => (
                    <button
                      key={brand.id}
                      type="button"
                      onClick={() => {
                        setOpenDropdown(null);
                        navigate({ page: 'brands', brandId: brand.id });
                      }}
                      className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm text-[#1F1B18] hover:bg-[#FAF7F2] hover:text-[#8F6D3B] transition-colors cursor-pointer"
                    >
                      <span className="font-medium">{brand.displayName}</span>
                      <span className="text-xs text-[#6E655D] bg-[#F2ECE2] px-2 py-0.5 rounded-full tabular-nums">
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

        {/* Left: Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            id="header-search-btn"
            type="button"
            onClick={() => setSearchOpen(true)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-[#E5DDD0] text-[#5B524A] hover:border-[#B8925A] hover:text-[#141312] transition-all text-sm cursor-pointer"
            aria-label="البحث عن المنتجات"
          >
            <SearchIcon className="w-4 h-4 text-[#8F6D3B]" />
            <span className="hidden md:inline text-xs text-[#6E655D]">ابحث عن عطر أو منتج...</span>
          </button>

          <button
            id="header-wishlist-btn"
            type="button"
            onClick={() => setWishlistOpen(true)}
            className="relative p-2.5 rounded-xl hover:bg-[#EFE7DB] text-[#1F1B18] transition-colors cursor-pointer"
            aria-label="المفضلة"
          >
            <Heart className="w-5 h-5" />
            {wishlist.length > 0 && (
              <span className="absolute -top-0.5 -left-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#B8925A] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                {wishlist.length}
              </span>
            )}
          </button>

          <button
            id="header-cart-btn"
            type="button"
            onClick={() => setCartOpen(true)}
            className="relative flex items-center gap-2 px-3 py-2 rounded-xl bg-[#141312] text-[#FAF7F2] hover:bg-[#2A2623] transition-colors cursor-pointer"
            aria-label="السلة التجريبية"
          >
            <ShoppingBag className="w-4 h-4 text-[#D4B584]" />
            <span className="hidden sm:inline text-xs font-medium">السلة</span>
            <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-[#B8925A] text-[#141312] text-[11px] font-bold flex items-center justify-center tabular-nums">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-[84%] max-w-sm bg-[#FAF7F2] h-full shadow-2xl flex flex-col overflow-y-auto z-10">
            <div className="p-4 border-b border-[#E5DDD0] flex items-center justify-between bg-[#141312] text-[#FAF7F2]">
              <div className="flex items-center gap-2.5">
                <img
                  src={STORE_INFO.logo}
                  alt={STORE_INFO.fullTitle}
                  className="w-9 h-9 rounded-full object-cover border border-[#B8925A]/50"
                />
                <div>
                  <div className="text-sm font-bold">{STORE_INFO.arabicName}</div>
                  <div className="text-[10px] tracking-widest uppercase text-[#D4B584]">
                    {STORE_INFO.name}
                  </div>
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
                    className="w-full text-right px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#1F1B18] hover:bg-[#EFE7DB] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div>
                <div className="px-3.5 mb-2 text-xs font-bold text-[#8F6D3B]">الأقسام الرئيسية</div>
                <div className="space-y-1">
                  {MAIN_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => navigate({ page: 'category', categoryId: cat.id })}
                      className="w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-sm text-[#3A332D] hover:bg-[#EFE7DB] cursor-pointer"
                    >
                      <span>{cat.displayName}</span>
                      <span className="text-xs text-[#6E655D] tabular-nums">{cat.productCount}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="px-3.5 mb-2 text-xs font-bold text-[#8F6D3B]">الماركات المختارة</div>
                <div className="space-y-1">
                  {BRAND_CATEGORIES.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => navigate({ page: 'brands', brandId: b.id })}
                      className="w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-sm text-[#3A332D] hover:bg-[#EFE7DB] cursor-pointer"
                    >
                      <span>{b.displayName}</span>
                      <span className="text-xs text-[#6E655D] tabular-nums">{b.productCount}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="px-3.5 mb-2 text-xs font-bold text-[#8F6D3B]">السياسات</div>
                <div className="space-y-1 text-sm">
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'policy', policyKey: 'returns' })}
                    className="w-full text-right px-3.5 py-2 rounded-xl text-[#3A332D] hover:bg-[#EFE7DB] cursor-pointer"
                  >
                    سياسة الاسترجاع والاستبدال
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'policy', policyKey: 'shipping' })}
                    className="w-full text-right px-3.5 py-2 rounded-xl text-[#3A332D] hover:bg-[#EFE7DB] cursor-pointer"
                  >
                    سياسة الشحن والتوصيل
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'policy', policyKey: 'storePolicy' })}
                    className="w-full text-right px-3.5 py-2 rounded-xl text-[#3A332D] hover:bg-[#EFE7DB] cursor-pointer"
                  >
                    سياسة البوتيك
                  </button>
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-[#E5DDD0] bg-white space-y-2">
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
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-[#D8CEC0] text-[#141312] text-xs font-semibold hover:bg-[#FAF7F2]"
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

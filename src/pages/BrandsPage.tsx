import React from 'react';
import { ChevronLeft, Sparkles } from 'lucide-react';
import { ALL_PRODUCTS, BRAND_CATEGORIES, getCategoryById } from '../data/store';
import { useStore } from '../context/StoreContext';
import { ProductGrid } from '../components/ProductGrid';

interface BrandsPageProps {
  selectedBrandId?: string;
}

export const BrandsPage: React.FC<BrandsPageProps> = ({ selectedBrandId }) => {
  const { navigate } = useStore();
  const activeBrand = selectedBrandId ? getCategoryById(selectedBrandId) : undefined;

  const brandProducts = activeBrand
    ? ALL_PRODUCTS.filter(
        (p) => p.brandId === activeBrand.id || p.categoryIds.includes(activeBrand.id)
      )
    : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10">
      <div className="space-y-3">
        <nav className="flex items-center gap-1.5 text-xs sm:text-sm text-[#6E655D]">
          <button
            type="button"
            onClick={() => navigate({ page: 'home' })}
            className="hover:text-[#141312] cursor-pointer"
          >
            الرئيسية
          </button>
          <ChevronLeft className="w-3.5 h-3.5 opacity-60" />
          <button
            type="button"
            onClick={() => navigate({ page: 'brands' })}
            className="hover:text-[#141312] cursor-pointer"
          >
            العلامات التجارية
          </button>
          {activeBrand && (
            <>
              <ChevronLeft className="w-3.5 h-3.5 opacity-60" />
              <span className="text-[#141312] font-semibold">{activeBrand.displayName}</span>
            </>
          )}
        </nav>

        <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.14em] text-[#9A7440] uppercase">
          <Sparkles className="w-3.5 h-3.5" />
          <span>CURATED BRANDS</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-[#141312]">
          {activeBrand ? activeBrand.displayName : 'العلامات التجارية المختارة في بوتيك ربى'}
        </h1>
        <p className="text-sm text-[#6E655D] max-w-2xl">
          يضم بوتيك ربى أربع علامات تجارية ومجموعات مختارة في عالم العطور والعناية الطبيعية بالشعر والجسم.
        </p>
      </div>

      {/* Brand Selector Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {BRAND_CATEGORIES.map((brand) => {
          const isActive = activeBrand?.id === brand.id;
          return (
            <button
              key={brand.id}
              type="button"
              onClick={() => navigate({ page: 'brands', brandId: brand.id })}
              className={`group relative rounded-3xl overflow-hidden border-2 transition-all text-right cursor-pointer ${
                isActive
                  ? 'border-[#B8925A] shadow-xl'
                  : 'border-[#E6DED2] hover:border-[#B8925A]/60'
              }`}
            >
              <div className="aspect-[4/3] sm:aspect-square overflow-hidden bg-[#141312]">
                <img
                  src={brand.image}
                  alt={brand.displayName}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141312]/90 via-[#141312]/25 to-transparent" />
              </div>
              <div className="absolute bottom-0 inset-x-0 p-4">
                <div className="text-sm sm:text-base font-extrabold text-white">
                  {brand.displayName}
                </div>
                <div className="text-xs text-[#D4B584] tabular-nums">
                  {brand.productCount} منتج
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Brand Products or All Grouped */}
      {activeBrand ? (
        <section className="space-y-5 pt-4 border-t border-[#E6DED2]">
          <div className="flex items-center justify-between">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#141312]">
              منتجات {activeBrand.displayName} ({brandProducts.length})
            </h2>
            <button
              type="button"
              onClick={() => navigate({ page: 'brands' })}
              className="text-xs sm:text-sm font-bold text-[#8F6D3B] hover:underline cursor-pointer"
            >
              عرض كل العلامات
            </button>
          </div>
          <ProductGrid products={brandProducts} />
        </section>
      ) : (
        <div className="space-y-12 pt-4">
          {BRAND_CATEGORIES.map((brand) => {
            const items = ALL_PRODUCTS.filter(
              (p) => p.brandId === brand.id || p.categoryIds.includes(brand.id)
            ).slice(0, 4);
            return (
              <section key={brand.id} className="space-y-5 pt-6 border-t border-[#E6DED2]">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#141312]">
                    {brand.displayName}
                  </h2>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'brands', brandId: brand.id })}
                    className="text-xs sm:text-sm font-bold text-[#8F6D3B] hover:underline cursor-pointer"
                  >
                    عرض الكل ({brand.productCount})
                  </button>
                </div>
                <ProductGrid products={items} />
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
};

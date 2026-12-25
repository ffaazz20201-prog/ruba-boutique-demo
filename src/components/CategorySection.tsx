import React from 'react';
import { ArrowLeft } from 'lucide-react';
import type { Category } from '../types/store';
import { useStore } from '../context/StoreContext';

interface CategorySectionProps {
  title: string;
  subtitle?: string;
  items: Category[];
  mode: 'category' | 'brand';
  showAllLink?: boolean;
}

export const CategorySection: React.FC<CategorySectionProps> = ({
  title,
  subtitle,
  items,
  mode,
  showAllLink = false,
}) => {
  const { navigate } = useStore();

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
        <div>
          <div className="text-xs font-bold tracking-[0.14em] text-[#9A7440] uppercase mb-1">
            {mode === 'brand' ? 'CURATED BRANDS' : 'SHOP BY CATEGORY'}
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#141312]">{title}</h2>
          {subtitle && <p className="text-sm text-[#6E655D] mt-1">{subtitle}</p>}
        </div>

        {showAllLink && (
          <button
            type="button"
            onClick={() =>
              navigate(mode === 'brand' ? { page: 'brands' } : { page: 'products' })
            }
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#8F6D3B] hover:text-[#141312] transition-colors cursor-pointer"
          >
            <span>{mode === 'brand' ? 'كل الماركات' : 'عرض جميع المنتجات'}</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() =>
              mode === 'brand'
                ? navigate({ page: 'brands', brandId: item.id })
                : navigate({ page: 'category', categoryId: item.id })
            }
            className="group relative rounded-3xl overflow-hidden bg-white border border-[#E6DED2] hover:border-[#B8925A] shadow-xs hover:shadow-xl hover:shadow-black/5 transition-all duration-300 text-right cursor-pointer"
          >
            <div className="aspect-[4/3] sm:aspect-square overflow-hidden bg-[#F5EFE6]">
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.displayName}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#141312] text-[#D4B584] font-serif-ar text-2xl">
                  {item.displayName}
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#141312]/80 via-[#141312]/15 to-transparent" />
            </div>

            <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 flex items-end justify-between gap-2">
              <div>
                <h3 className="text-base sm:text-lg font-extrabold text-white leading-snug">
                  {item.displayName}
                </h3>
                <span className="text-xs text-[#E5D5BE] tabular-nums">
                  {item.productCount} منتج
                </span>
              </div>
              <span className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-xs text-white flex items-center justify-center group-hover:bg-[#B8925A] group-hover:text-[#141312] transition-colors shrink-0">
                <ArrowLeft className="w-4 h-4" />
              </span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};

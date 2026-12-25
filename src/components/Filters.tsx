import React from 'react';
import { SlidersHorizontal, ArrowUpDown, RotateCcw, Search as SearchIcon } from 'lucide-react';
import type { SortOption } from '../types/store';
import { BRAND_CATEGORIES, MAIN_CATEGORIES } from '../data/store';

interface FiltersProps {
  query: string;
  onQueryChange: (q: string) => void;
  selectedCategory: string;
  onCategoryChange: (catId: string) => void;
  selectedBrand: string;
  onBrandChange: (brandId: string) => void;
  onlyOffers: boolean;
  onOnlyOffersChange: (v: boolean) => void;
  onlyInStock: boolean;
  onOnlyInStockChange: (v: boolean) => void;
  sort: SortOption;
  onSortChange: (s: SortOption) => void;
  totalResults: number;
  onReset: () => void;
  hideCategorySelect?: boolean;
  hideBrandSelect?: boolean;
}

export const Filters: React.FC<FiltersProps> = ({
  query,
  onQueryChange,
  selectedCategory,
  onCategoryChange,
  selectedBrand,
  onBrandChange,
  onlyOffers,
  onOnlyOffersChange,
  onlyInStock,
  onOnlyInStockChange,
  sort,
  onSortChange,
  totalResults,
  onReset,
  hideCategorySelect = false,
  hideBrandSelect = false,
}) => {
  const hasActiveFilters =
    Boolean(query) ||
    (!hideCategorySelect && Boolean(selectedCategory)) ||
    (!hideBrandSelect && Boolean(selectedBrand)) ||
    onlyOffers ||
    onlyInStock;

  return (
    <div className="bg-white rounded-3xl border border-[#EAE2D6] p-4 sm:p-5 space-y-4 shadow-xs">
      <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
        {/* Inline Search */}
        <div className="relative flex-1 max-w-md">
          <SearchIcon className="w-4 h-4 text-[#9A7440] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="تصفية بالاسم أو الوصف..."
            className="w-full pr-10 pl-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E5DDD0] text-sm text-[#141312] placeholder:text-[#8E847A] focus:outline-none focus:border-[#B8925A]"
          />
        </div>

        {/* Select Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          {!hideCategorySelect && (
            <select
              aria-label="تصفية حسب القسم"
              value={selectedCategory}
              onChange={(e) => onCategoryChange(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E5DDD0] text-xs sm:text-sm text-[#141312] font-medium focus:outline-none focus:border-[#B8925A] cursor-pointer"
            >
              <option value="">كل الأقسام</option>
              {MAIN_CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.displayName} ({c.productCount})
                </option>
              ))}
            </select>
          )}

          {!hideBrandSelect && (
            <select
              aria-label="تصفية حسب الماركة"
              value={selectedBrand}
              onChange={(e) => onBrandChange(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E5DDD0] text-xs sm:text-sm text-[#141312] font-medium focus:outline-none focus:border-[#B8925A] cursor-pointer"
            >
              <option value="">كل الماركات</option>
              {BRAND_CATEGORIES.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.displayName} ({b.productCount})
                </option>
              ))}
            </select>
          )}

          <div className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#E5DDD0]">
            <ArrowUpDown className="w-3.5 h-3.5 text-[#8F6D3B] shrink-0" />
            <select
              aria-label="ترتيب المنتجات"
              value={sort}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="bg-transparent text-xs sm:text-sm text-[#141312] font-medium focus:outline-none cursor-pointer"
            >
              <option value="featured">ترتيب: مقترحات البوتيك</option>
              <option value="price-asc">السعر: من الأقل للأعلى</option>
              <option value="price-desc">السعر: من الأعلى للأقل</option>
              <option value="discount">الأعلى خصماً</option>
              <option value="name">الاسم: أ - ي</option>
            </select>
          </div>
        </div>
      </div>

      {/* Quick Toggles & Count */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#F0E9DF]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs text-[#6E655D] ml-1">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#9A7440]" />
            <span>خيارات سريعة:</span>
          </span>

          <button
            type="button"
            onClick={() => onOnlyOffersChange(!onlyOffers)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
              onlyOffers
                ? 'bg-[#141312] text-[#D4B584] border-[#141312]'
                : 'bg-[#FAF7F2] text-[#3F3832] border-[#E5DDD0] hover:border-[#B8925A]'
            }`}
          >
            العروض والخصومات فقط
          </button>

          <button
            type="button"
            onClick={() => onOnlyInStockChange(!onlyInStock)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
              onlyInStock
                ? 'bg-[#141312] text-[#D4B584] border-[#141312]'
                : 'bg-[#FAF7F2] text-[#3F3832] border-[#E5DDD0] hover:border-[#B8925A]'
            }`}
          >
            المتوفر حالياً فقط
          </button>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold text-[#8F6D3B] hover:bg-[#FAF7F2] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>مسح الكل</span>
            </button>
          )}
        </div>

        <div className="text-xs font-semibold text-[#6E655D] tabular-nums">
          عرض <strong className="text-[#141312]">{totalResults}</strong> منتج
        </div>
      </div>
    </div>
  );
};
